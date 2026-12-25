<script setup lang="ts">
import Avatar from "@/components/Avatar.vue";
import { formatDate, fromNow } from "@/lib/format";
import { type Activity } from "@/lib/types";

const texts: Record<Activity["kind"], { before: string; after?: string }> = {
  teamCreated: { before: "started" },
  teamRenamed: { before: "renamed the team to" },
  memberInvited: { before: "invited" },
  memberJoined: { before: "joined the team" },
  memberRemoved: { before: "removed", after: "from the team" },
  roleChanged: { before: "changed the role of" },
  projectCreated: { before: "added the project" },
  projectFinished: { before: "finished the project" },
  projectDeleted: { before: "deleted the project" },
  taskFinished: { before: "ticked off" },
};

const { items } = defineProps<{ items: Activity[] }>();
</script>

<template>
  <ul class="space-y-4">
    <li v-for="a in items" :key="a.id" class="flex gap-3">
      <Avatar :name="a.actor" small />
      <p class="min-w-0 flex-1 leading-snug wrap-break-word">
        <span class="font-semibold">{{ a.actor }}</span>
        {{ texts[a.kind].before }}
        <!-- Whoever joined is already named. -->
        <span v-if="a.kind !== 'memberJoined'" class="font-semibold">{{ a.subject }}</span>
        {{ texts[a.kind].after }}
        <time :datetime="a.at" :title="formatDate(a.at)" class="block text-sm text-muted">{{ fromNow(a.at) }}</time>
      </p>
    </li>
  </ul>
</template>
