<script setup lang="ts">
import Avatar from "@/components/Avatar.vue";

const lines = [
  ["Noor Hadad", "ticked off", "Try it with real bookings", "12 minutes ago"],
  ["Jonas Berg", "joined the team", "", "2 hours ago"],
  ["Ada Winter", "added the project", "Hire a second designer", "yesterday"],
];
</script>

<template>
  <div class="space-y-4 rounded-2xl bg-canvas p-5">
    <div v-for="[who, did, what, when] in lines" :key="when" class="flex gap-3">
      <Avatar :name="who" small />
      <span class="leading-snug">
        <span class="font-semibold">{{ who }}</span>
        {{ did }}
        <span class="font-semibold">{{ what }}</span>
        <span class="block text-sm text-muted">{{ when }}</span>
      </span>
    </div>
  </div>
</template>
