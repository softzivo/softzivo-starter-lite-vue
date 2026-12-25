<script setup lang="ts">
import { computed } from "vue";
import { type Status } from "@/lib/types";

const statuses: Record<Status, { label: string; className: string }> = {
  planned: { label: "Planned", className: "bg-wait-soft text-wait" },
  active: { label: "Active", className: "bg-tint text-brand" },
  done: { label: "Finished", className: "bg-good-soft text-good" },
};

const { status } = defineProps<{ status: Status }>();

const label = computed(() => statuses[status].label);
const className = computed(() => statuses[status].className);
</script>

<template>
  <span class="inline-block rounded-full px-3 py-0.5 text-sm font-semibold" :class="className">{{ label }}</span>
</template>
