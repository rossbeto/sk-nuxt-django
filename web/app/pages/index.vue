<script setup lang="ts">
import {z} from "zod";

const api = useApi();
const {data: notes, refresh} = await useAsyncData("notes", () => api.notes());
const title = ref("");
const error = ref("");
const NoteForm = z.object({title: z.string().trim().min(1, "title is required").max(200)});

async function add() {
  const parsed = NoteForm.safeParse({title: title.value});
  if (!parsed.success) {
    error.value = parsed.error.issues[0]?.message ?? "invalid";
    return;
  }
  error.value = "";
  await api.addNote({title: parsed.data.title});
  title.value = "";
  await refresh();
}
</script>

<template>
  <section>
    <h1>{{ $config.public.appName }}</h1>
    <form data-testid="new-note" @submit.prevent="add">
      <input v-model="title" data-testid="title" placeholder="Title" />
      <button type="submit" data-testid="add">Add note</button>
    </form>
    <p v-if="error" role="alert" data-testid="error">{{ error }}</p>
    <ul data-testid="notes">
      <li v-for="note in notes ?? []" :key="note.id" data-testid="note">{{ note.title }}</li>
    </ul>
  </section>
</template>
