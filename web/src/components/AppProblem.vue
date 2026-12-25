<script setup lang="ts">
import { RouterLink } from "vue-router";
import Button from "@/components/Button.vue";
import PageTitle from "@/components/PageTitle.vue";
import { buttonClass } from "@/lib/ui";

/** Takes the place of a page that can't be shown. */
const { problem } = defineProps<{ problem: "missing" | "down" }>();

function reload() {
  location.reload();
}
</script>

<template>
  <template v-if="problem === 'missing'">
    <PageTitle title="Nothing here" intro="It was deleted, or it belongs to another team." />
    <RouterLink to="/app/projects" class="mt-6" :class="buttonClass()">See all projects</RouterLink>
  </template>
  <div v-else role="alert">
    <h1 class="text-3xl font-bold tracking-tight">This page couldn’t load</h1>
    <p class="mt-3 mb-6 text-muted">The API didn’t answer. Check that it is running, then reload.</p>
    <Button @click="reload">Reload</Button>
  </div>
</template>
