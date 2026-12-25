<script setup lang="ts">
import { Check } from "@lucide/vue";
import Progress from "@/components/Progress.vue";

const steps = ["Choose the products", "Take the photos", "Write the texts", "Check the prices", "Send to the printer"];
</script>

<template>
  <div class="rounded-2xl bg-canvas p-5">
    <span class="text-xl font-bold tracking-tight">Spring catalogue</span>
    <div class="mt-3 mb-4"><Progress :done="4" :total="5" /></div>
    <div v-for="(s, i) in steps" :key="s" class="flex items-center gap-3 py-1.5">
      <span
        class="inline-flex h-5 w-5 items-center justify-center rounded border"
        :class="i < 4 ? 'border-brand bg-brand text-on-brand' : 'border-muted'"
      >
        <Check v-if="i < 4" class="h-4 w-4" />
      </span>
      <span :class="i < 4 ? 'text-muted line-through' : ''">{{ s }}</span>
    </div>
  </div>
</template>
