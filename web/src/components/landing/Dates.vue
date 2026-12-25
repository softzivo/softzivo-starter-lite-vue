<script setup lang="ts">
import { sample } from "./sample";
</script>

<template>
  <div class="divide-y divide-line rounded-2xl bg-canvas px-5">
    <div v-for="p in sample.slice(0, 3)" :key="p.name" class="flex items-center justify-between gap-4 py-4">
      <span class="font-semibold">{{ p.name }}</span>
      <span class="text-sm whitespace-nowrap" :class="p.late ? 'font-semibold text-bad' : 'text-muted'">
        {{ p.due }}
      </span>
    </div>
  </div>
</template>
