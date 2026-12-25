<script setup lang="ts">
import { computed } from "vue";

const people = ["bg-[#7a2467]", "bg-[#1f6a5c]", "bg-[#8a4b12]", "bg-[#3d4f9e]", "bg-[#a03a3a]"];

/** Initials on a color that belongs to the name. */
const { name, small } = defineProps<{ name: string; small?: boolean }>();

const initials = computed(() =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase(),
);
const color = computed(
  () => people[[...name].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 997, 0) % people.length],
);
</script>

<template>
  <span
    aria-hidden="true"
    class="inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
    :class="[color, small ? 'h-7 w-7 text-xs' : 'h-10 w-10 text-sm']"
  >
    {{ initials }}
  </span>
</template>
