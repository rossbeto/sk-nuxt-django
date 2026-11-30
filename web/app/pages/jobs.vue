<script setup lang="ts">
import type {JobOut} from "~/client/types.gen";
import {progressLabel} from "~/composables/csrf";

const api = useApi();
const job = ref<JobOut | null>(null);

async function start() {
  job.value = await api.archiveOld(30);
  while (job.value && ["pending", "running"].includes(job.value.status)) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    job.value = await api.job(job.value.id);
  }
}
</script>

<template>
  <section>
    <h1>Jobs</h1>
    <button data-testid="archive-old" @click="start">Archive notes older than 30 days</button>
    <p v-if="job" data-testid="job-status">{{ progressLabel(job) }}</p>
  </section>
</template>
