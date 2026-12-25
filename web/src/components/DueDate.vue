<script setup lang="ts">
import { computed } from "vue";
import { formatShortDate, isLate } from "@/lib/format";
import { type Project } from "@/lib/types";

const { project } = defineProps<{ project: Pick<Project, "dueOn" | "status"> }>();

const late = computed(() => isLate(project));
</script>

<template>
  <span v-if="!project.dueOn" class="text-muted">No date</span>
  <span v-else :class="late ? 'font-semibold text-bad' : 'text-muted'">
    {{ late ? "Was due" : "Due" }} {{ formatShortDate(project.dueOn) }}
  </span>
</template>
