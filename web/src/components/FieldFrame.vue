<script setup lang="ts">
import type { FieldProps } from "@/lib/ui";

/** The label above a field and the note under it. */
const { name, label, hint, error } = defineProps<FieldProps>();
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="name" class="font-semibold">{{ label }}</label>
    <slot />
    <p v-if="error || hint" :id="`${name}-note`" :class="error ? 'text-bad' : 'text-muted'">{{ error || hint }}</p>
  </div>
</template>
