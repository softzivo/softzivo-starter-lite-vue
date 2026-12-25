<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import ActivityList from "@/components/ActivityList.vue";
import AddSamples from "@/components/AddSamples.vue";
import DueDate from "@/components/DueDate.vue";
import PageTitle from "@/components/PageTitle.vue";
import Panel from "@/components/Panel.vue";
import Progress from "@/components/Progress.vue";
import ProjectForm from "@/components/ProjectForm.vue";
import WeekChart from "@/components/WeekChart.vue";
import { useData } from "@/lib/data";
import { user } from "@/lib/session";
import type { ActivityPage, Overview, Team } from "@/lib/types";
import { linkClass } from "@/lib/ui";

const overview = useData<Overview>(() => "/overview");
const activity = useData<ActivityPage>(() => "/activity?size=5");
const team = useData<Team>(() => "/team");

const first = computed(() => user.value?.name.split(" ")[0]);
const figures = computed(() => [
  { label: "Active projects", status: "active", value: overview.value?.active ?? 0 },
  { label: "Planned", status: "planned", value: overview.value?.planned ?? 0 },
  { label: "Finished", status: "done", value: overview.value?.done ?? 0 },
]);
const isEmpty = computed(() => figures.value.every((f) => f.value === 0));
const finished = computed(() => overview.value?.weeks.reduce((sum, w) => sum + w.finished, 0));
</script>

<template>
  <template v-if="overview && activity && team">
    <template v-if="isEmpty">
      <PageTitle
        :title="`Welcome, ${first}`"
        intro="Add your first project, or look around with sample ones. You can delete them later."
      />
      <div class="mt-8 flex flex-wrap items-center gap-3">
        <ProjectForm :members="team.members" />
        <AddSamples v-if="user?.role === 'owner'" />
      </div>
    </template>
    <template v-else>
      <PageTitle :title="`Hello, ${first}`">
        <template #intro>
          {{ overview.openTasks }} open {{ overview.openTasks === 1 ? "task" : "tasks" }}
          <template v-if="overview.overdue > 0">
            and
            <span class="font-semibold text-bad">{{ overview.overdue }} late</span>
            {{ overview.overdue === 1 ? "project" : "projects" }}
          </template>
        </template>
        <ProjectForm :members="team.members" />
      </PageTitle>
      <div class="mt-8 grid gap-5 lg:grid-cols-3">
        <ul class="grid grid-cols-3 rounded-3xl bg-deep text-on-deep lg:grid-cols-1">
          <li
            v-for="f in figures"
            :key="f.label"
            class="relative border-white/20 p-5 not-first:border-l sm:p-7 lg:flex lg:items-center lg:justify-between lg:py-0 lg:not-first:border-t lg:not-first:border-l-0"
          >
            <RouterLink
              :to="`/app/projects?status=${f.status}`"
              class="block leading-tight after:absolute after:inset-0 hover:underline"
            >
              {{ f.label }}
            </RouterLink>
            <span class="mt-2 block text-5xl font-bold tracking-tight text-petal tabular-nums lg:mt-0">
              {{ f.value }}
            </span>
          </li>
        </ul>
        <div class="lg:col-span-2">
          <Panel :title="`${finished} tasks finished in 8 weeks`"><WeekChart :weeks="overview.weeks" /></Panel>
        </div>
        <div class="lg:col-span-2">
          <Panel title="Next dates">
            <template #action><RouterLink to="/app/projects" :class="linkClass">All projects</RouterLink></template>
            <p v-if="overview.next.length === 0" class="text-muted">No open project has a date.</p>
            <ul v-else class="divide-y divide-line">
              <li
                v-for="p in overview.next"
                :key="p.id"
                class="relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[1fr_10rem_7rem]"
              >
                <RouterLink
                  :to="`/app/projects/${p.id}`"
                  class="font-semibold wrap-break-word after:absolute after:inset-0 hover:underline"
                >
                  {{ p.name }}
                </RouterLink>
                <span class="order-last col-span-2 sm:order-none sm:col-span-1">
                  <Progress :done="p.tasksDone" :total="p.tasks" />
                </span>
                <span class="text-right text-sm"><DueDate :project="p" /></span>
              </li>
            </ul>
          </Panel>
        </div>
        <Panel title="Latest">
          <template #action><RouterLink to="/app/activity" :class="linkClass">All</RouterLink></template>
          <ActivityList :items="activity.items" />
        </Panel>
      </div>
    </template>
  </template>
</template>
