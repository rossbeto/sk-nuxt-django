import type {JobOut, NoteIn, NoteOut} from "~/client/types.gen";
import {csrfHeaders} from "./csrf";

// Typed calls to the Django API (same origin: /api). Errors are RFC 9457 problem details.
export function useApi() {
  const cookie = import.meta.client ? document.cookie : useRequestHeaders(["cookie"]).cookie ?? "";
  const call = <T>(path: string, method = "GET", body?: unknown) =>
    $fetch<T>(`/api/v1${path}`, {method: method as "GET", body: body as Record<string, unknown>, headers: csrfHeaders(method, cookie)});
  return {
    notes: () => call<NoteOut[]>("/notes"),
    addNote: (note: NoteIn) => call<NoteOut>("/notes", "POST", note),
    archive: (id: string) => call<NoteOut>(`/notes/${id}/archive`, "POST"),
    archiveOld: (days: number) => call<JobOut>("/jobs", "POST", {kind: "notes.archive_old", params: {days}}),
    job: (id: string) => call<JobOut>(`/jobs/${id}`),
  };
}
