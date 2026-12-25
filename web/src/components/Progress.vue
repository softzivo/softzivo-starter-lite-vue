<script setup lang="ts">
const { done, total } = defineProps<{ done: number; total: number }>();
</script>

<template>
  <span class="flex items-center gap-3">
    <span aria-hidden="true" class="h-2 min-w-16 flex-1 overflow-hidden rounded-full bg-line">
      <span class="block h-full rounded-full bg-brand" :style="{ width: `${total ? (done / total) * 100 : 0}%` }" />
    </span>
    <span class="text-sm whitespace-nowrap text-muted tabular-nums">
      {{ total ? `${done} of ${total}` : "No tasks" }}
    </span>
  </span>
</template>
