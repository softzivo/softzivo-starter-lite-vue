<script setup lang="ts">
import Button from "@/components/Button.vue";
import type { Failure } from "@/lib/api";

/** What went wrong, and the button that sends the form. */
const { failure, busy } = defineProps<{ failure: Failure | null; busy: boolean }>();
</script>

<template>
  <div role="alert">
    <p v-if="failure" class="text-bad">{{ failure.message }}</p>
  </div>
  <Button type="submit" :disabled="busy"><slot /></Button>
</template>
