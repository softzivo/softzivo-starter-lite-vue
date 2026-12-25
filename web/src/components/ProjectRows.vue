<script setup lang="ts">
import { RouterLink } from "vue-router";
import Avatar from "@/components/Avatar.vue";
import StatusLabel from "@/components/StatusLabel.vue";
import Progress from "@/components/Progress.vue";
import DueDate from "@/components/DueDate.vue";
import { type Project } from "@/lib/types";

const { projects } = defineProps<{ projects: Project[] }>();
</script>

<template>
  <ul class="divide-y divide-line">
    <li
      v-for="p in projects"
      :key="p.id"
      class="relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-5 first:pt-0 last:pb-0 md:grid-cols-[1fr_7rem_11rem_7rem]"
    >
      <div class="min-w-0">
        <RouterLink
          :to="`/app/projects/${p.id}`"
          class="text-lg font-semibold wrap-break-word after:absolute after:inset-0 hover:underline"
        >
          {{ p.name }}
        </RouterLink>
        <p v-if="p.lead" class="mt-1 flex items-center gap-2 text-sm text-muted">
          <Avatar :name="p.lead" small />
          {{ p.lead }}
        </p>
      </div>
      <span class="justify-self-end md:justify-self-start"><StatusLabel :status="p.status" /></span>
      <Progress :done="p.tasksDone" :total="p.tasks" />
      <span class="text-right text-sm"><DueDate :project="p" /></span>
    </li>
  </ul>
</template>
