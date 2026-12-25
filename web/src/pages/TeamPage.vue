<script setup lang="ts">
import { computed } from "vue";
import PageTitle from "@/components/PageTitle.vue";
import Panel from "@/components/Panel.vue";
import Avatar from "@/components/Avatar.vue";
import MemberActions from "@/components/MemberActions.vue";
import CancelInvite from "@/components/CancelInvite.vue";
import InviteForm from "@/components/InviteForm.vue";
import TeamName from "@/components/TeamName.vue";
import { useData } from "@/lib/data";
import { fromNow } from "@/lib/format";
import { user } from "@/lib/session";
import type { Team } from "@/lib/types";

const team = useData<Team>(() => "/team");
const isOwner = computed(() => user.value?.role === "owner");
</script>

<template>
  <template v-if="team">
    <PageTitle
      :title="team.name"
      :intro="`${team.members.length} ${team.members.length === 1 ? 'person' : 'people'}`"
    />
    <div class="mt-8 grid items-start gap-5" :class="isOwner ? 'lg:grid-cols-[1fr_20rem]' : ''">
      <div class="space-y-5">
        <Panel title="People">
          <ul class="divide-y divide-line">
            <li
              v-for="m in team.members"
              :key="m.id"
              class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4 first:pt-0 last:pb-0"
            >
              <div class="flex min-w-0 items-center gap-4">
                <Avatar :name="m.name" />
                <p class="min-w-0">
                  <span class="block font-semibold wrap-break-word">
                    {{ m.name }}
                    <span v-if="m.id === user?.id" class="font-normal text-muted">(you)</span>
                  </span>
                  <span class="block text-sm wrap-break-word text-muted">
                    {{ m.email }}, {{ m.projects }} open {{ m.projects === 1 ? "project" : "projects" }}
                  </span>
                </p>
              </div>
              <MemberActions v-if="isOwner && m.id !== user?.id" :member="m" />
              <span v-else class="text-muted">{{ m.role === "owner" ? "Owner" : "Member" }}</span>
            </li>
          </ul>
        </Panel>
        <Panel v-if="team.invites.length > 0" title="Waiting for an answer">
          <ul class="divide-y divide-line">
            <li
              v-for="i in team.invites"
              :key="i.id"
              class="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <p class="min-w-0">
                <span class="block font-semibold wrap-break-word">{{ i.email }}</span>
                <span class="block text-sm text-muted">
                  {{ i.role === "owner" ? "Owner" : "Member" }}, the link ends {{ fromNow(i.expiresAt) }}
                </span>
              </p>
              <CancelInvite :invite="i" />
            </li>
          </ul>
        </Panel>
      </div>
      <div v-if="isOwner" class="space-y-5">
        <Panel title="Invite someone"><InviteForm /></Panel>
        <Panel><TeamName :name="team.name" /></Panel>
      </div>
    </div>
  </template>
</template>
