<script setup lang="ts">
import type { Failure } from "@/lib/api";

/** Under a form that stays open: what went wrong, or that it worked. */
const { failure, saved } = defineProps<{ failure: Failure | null; saved: boolean }>();
</script>

<template>
  <p role="status" :class="failure ? 'text-bad' : 'text-good'">
    <template v-if="failure">{{ failure.message }}</template>
    <slot v-else-if="saved">Saved</slot>
  </p>
</template>
