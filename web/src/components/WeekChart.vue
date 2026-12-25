<script setup lang="ts">
import { computed } from "vue";
import { formatShortDate } from "@/lib/format";
import { type Overview } from "@/lib/types";

/** Finished tasks per week, oldest on the left. */
const { weeks } = defineProps<{ weeks: Overview["weeks"] }>();

const most = computed(() => Math.max(1, ...weeks.map((w) => w.finished)));
</script>

<template>
  <ol class="flex h-52 items-stretch gap-2 sm:gap-3">
    <li v-for="(w, i) in weeks" :key="w.from" class="flex min-w-0 flex-1 flex-col text-center">
      <span class="flex flex-1 flex-col justify-end">
        <span class="font-semibold tabular-nums">
          {{ w.finished }}
          <span class="sr-only">finished in the week of</span>
        </span>
        <span
          aria-hidden="true"
          class="mt-1 rounded-t-lg"
          :class="i === weeks.length - 1 ? 'bg-brand' : 'bg-brand/35'"
          :style="{ height: `${Math.max(2, (w.finished / most) * 72)}%` }"
        />
      </span>
      <span class="mt-2 min-h-10 border-t border-line pt-2 text-xs leading-tight text-muted sm:min-h-0 sm:text-sm">
        {{ formatShortDate(w.from) }}
      </span>
    </li>
  </ol>
</template>
