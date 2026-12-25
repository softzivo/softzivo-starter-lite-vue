<script setup lang="ts">
import Avatar from "@/components/Avatar.vue";
import StatusLabel from "@/components/StatusLabel.vue";
import Progress from "@/components/Progress.vue";
import { BRAND } from "@/lib/brand";
import { buttonClass } from "@/lib/ui";
import { sample } from "./sample";

/** The project list, drawn with the same parts as the app itself. */
</script>

<template>
  <div
    role="img"
    :aria-label="`The project list in ${BRAND} with four projects. One is late.`"
    class="rounded-t-3xl bg-canvas px-5 pt-6 text-ink sm:px-10 sm:pt-9"
  >
    <div class="flex items-center justify-between">
      <span class="text-3xl font-bold tracking-tight">Projects</span>
      <span :class="buttonClass()">New project</span>
    </div>
    <div class="mt-6 divide-y divide-line border-t border-line">
      <div
        v-for="p in sample"
        :key="p.name"
        class="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-4 md:grid-cols-[1fr_7rem_11rem_8rem]"
      >
        <span class="flex min-w-0 items-center gap-3 text-lg font-semibold">
          <Avatar :name="p.lead" small />
          <span class="min-w-0">{{ p.name }}</span>
        </span>
        <span class="justify-self-end md:justify-self-start"><StatusLabel :status="p.status" /></span>
        <span class="hidden md:block"><Progress :done="p.done" :total="p.total" /></span>
        <span class="hidden text-right text-sm md:block" :class="p.late ? 'font-semibold text-bad' : 'text-muted'">
          {{ p.due }}
        </span>
      </div>
    </div>
  </div>
</template>
