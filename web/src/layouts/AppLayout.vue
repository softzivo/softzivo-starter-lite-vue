<script setup lang="ts">
import { RouterView } from "vue-router";
import AppProblem from "@/components/AppProblem.vue";
import Menu from "@/components/Menu.vue";
import { problem } from "@/lib/data";
import { user } from "@/lib/session";
</script>

<template>
  <div class="min-h-dvh bg-tint lg:flex">
    <Menu v-if="user" :user="user" />
    <main class="mx-auto w-full max-w-5xl min-w-0 px-4 py-8 sm:px-8 sm:py-12">
      <AppProblem v-if="problem" :problem="problem" />
      <RouterView v-else-if="user" />
    </main>
  </div>
</template>
