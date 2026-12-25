<script setup lang="ts">
import Button from "@/components/Button.vue";
import { useSend } from "@/lib/data";
import type { Team } from "@/lib/types";

const { invite } = defineProps<{ invite: Team["invites"][number] }>();
const { run, busy } = useSend();
</script>

<template>
  <Button
    variant="quiet"
    :disabled="busy"
    :aria-label="`Cancel the invite for ${invite.email}`"
    @click="run('DELETE', `/team/invites/${invite.id}`)"
  >
    Cancel
  </Button>
</template>
