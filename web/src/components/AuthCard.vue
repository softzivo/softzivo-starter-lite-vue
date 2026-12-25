<script setup lang="ts">
import { RouterLink } from "vue-router";
import Logo from "@/components/Logo.vue";

/** The frame of every page you see without an account. */
const { title, intro } = defineProps<{ title: string; intro?: string }>();
</script>

<template>
  <div class="grid min-h-dvh grid-rows-[auto_1fr] bg-deep lg:grid-cols-[1fr_1fr] lg:grid-rows-1">
    <div class="relative overflow-hidden px-6 py-6 text-on-deep lg:p-10">
      <RouterLink to="/" class="inline-flex min-h-11 items-center"><Logo /></RouterLink>
      <p class="absolute bottom-10 left-10 hidden max-w-md text-5xl leading-[1.05] font-bold tracking-tight lg:block">
        One thread, straight down, from plan to finished.
      </p>
      <svg viewBox="0 0 80 600" aria-hidden="true" class="plumb absolute top-0 right-28 hidden h-3/5 lg:block">
        <path d="M40 0V500" stroke="var(--color-petal)" stroke-width="3" />
        <path d="M18 500H62L40 598Z" fill="var(--color-brass)" />
        <rect x="24" y="484" width="32" height="16" rx="4" fill="var(--color-petal)" />
      </svg>
    </div>
    <main class="grid place-items-center rounded-t-3xl bg-canvas px-5 py-12 lg:rounded-l-[2.5rem] lg:rounded-tr-none">
      <div class="w-full max-w-md self-start lg:self-center">
        <h1 class="text-4xl leading-tight font-bold tracking-tight wrap-break-word">{{ title }}</h1>
        <p v-if="intro" class="mt-3 text-lg text-muted">{{ intro }}</p>
        <div class="mt-8"><slot /></div>
      </div>
    </main>
  </div>
</template>
