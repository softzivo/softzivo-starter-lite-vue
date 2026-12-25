<script setup lang="ts">
import { theme, type Theme } from "@/lib/theme";

const themes: { value: Theme; label: string }[] = [
  { value: "system", label: "Same as my device" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];
</script>

<template>
  <fieldset>
    <legend class="sr-only">Colors</legend>
    <label v-for="t in themes" :key="t.value" class="flex min-h-11 cursor-pointer items-center gap-3">
      <input v-model="theme" type="radio" name="theme" :value="t.value" class="h-5 w-5 accent-brand" />
      {{ t.label }}
    </label>
  </fieldset>
</template>
