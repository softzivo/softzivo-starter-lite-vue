<script setup lang="ts">
import { RouterLink } from "vue-router";
import { linkClass } from "@/lib/ui";

/** Links to the page before and after. `query` is what else must stay in the address. */
const {
  page,
  pages,
  query = {},
  newer = "Newer",
  older = "Older",
} = defineProps<{ page: number; pages: number; query?: Record<string, string>; newer?: string; older?: string }>();
</script>

<template>
  <nav v-if="pages > 1" aria-label="Pages" class="mt-6 flex items-center justify-between">
    <RouterLink
      v-if="page > 1"
      :to="{ query: { ...query, page: page - 1 } }"
      class="inline-flex min-h-11 items-center"
      :class="linkClass"
    >
      {{ newer }}
    </RouterLink>
    <span v-else />
    <span class="text-muted">Page {{ page }} of {{ pages }}</span>
    <RouterLink
      v-if="page < pages"
      :to="{ query: { ...query, page: page + 1 } }"
      class="inline-flex min-h-11 items-center"
      :class="linkClass"
    >
      {{ older }}
    </RouterLink>
    <span v-else />
  </nav>
</template>
