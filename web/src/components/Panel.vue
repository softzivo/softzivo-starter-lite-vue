<script setup lang="ts">
const { title } = defineProps<{ title?: string }>();
</script>

<template>
  <section class="rounded-3xl bg-canvas p-5 sm:p-7">
    <div v-if="title" class="mb-4 flex items-baseline justify-between gap-4">
      <h2 class="text-xl font-bold tracking-tight">{{ title }}</h2>
      <slot name="action" />
    </div>
    <slot />
  </section>
</template>
