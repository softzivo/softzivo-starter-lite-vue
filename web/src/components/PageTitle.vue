<script setup lang="ts">
const { title, intro } = defineProps<{ title: string; intro?: string }>();
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
    <div class="min-w-0">
      <h1 class="text-4xl leading-tight font-bold tracking-tight wrap-break-word sm:text-5xl">{{ title }}</h1>
      <p v-if="intro || $slots.intro" class="mt-2 text-lg text-muted">
        <slot name="intro">{{ intro }}</slot>
      </p>
    </div>
    <slot />
  </div>
</template>
