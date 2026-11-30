// Django sets a `csrftoken` cookie; unsafe requests must echo it in the X-CSRFToken header.
const UNSAFE = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export function csrfToken(cookieHeader: string): string | undefined {
  for (const part of cookieHeader.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === "csrftoken") return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

export function csrfHeaders(method: string, cookieHeader: string): Record<string, string> {
  const token = csrfToken(cookieHeader);
  return UNSAFE.has(method.toUpperCase()) && token ? {"X-CSRFToken": token} : {};
}

export function progressLabel(job: {progress: number; status: string}): string {
  return `${job.status} ${Math.max(0, Math.min(100, Math.round(job.progress)))}%`;
}
