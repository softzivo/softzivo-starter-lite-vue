<script setup lang="ts">
import AskFirst from "@/components/AskFirst.vue";
import { useSend } from "@/lib/data";
import type { Member } from "@/lib/types";

/** What an owner can do with one member. */
const { member } = defineProps<{ member: Member }>();
const { run, busy, failure } = useSend();

async function changeRole(event: Event) {
  const list = event.target as HTMLSelectElement;
  // After a refusal the list goes back to the role the member still has.
  if (!(await run("PUT", `/team/members/${member.id}`, { role: list.value }))) list.value = member.role;
}
</script>

<template>
  <div class="flex flex-col sm:items-end">
    <div class="flex items-center gap-1">
      <select
        :aria-label="`Role of ${member.name}`"
        :value="member.role"
        :disabled="busy"
        @change="changeRole"
        class="min-h-11 rounded-lg border border-muted bg-canvas px-2"
      >
        <option value="member">Member</option>
        <option value="owner">Owner</option>
      </select>
      <AskFirst
        label="Remove"
        :about="member.name"
        yes="Delete account"
        :busy="busy"
        @yes="run('DELETE', `/team/members/${member.id}`)"
      />
    </div>
    <p role="alert" class="text-bad sm:text-right">{{ failure?.message }}</p>
  </div>
</template>
