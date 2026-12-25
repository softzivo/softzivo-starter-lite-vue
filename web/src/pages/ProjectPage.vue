<script setup lang="ts">
import { watchEffect } from "vue";
import { RouterLink } from "vue-router";
import PageTitle from "@/components/PageTitle.vue";
import ProjectForm from "@/components/ProjectForm.vue";
import DeleteProject from "@/components/DeleteProject.vue";
import Panel from "@/components/Panel.vue";
import TaskList from "@/components/TaskList.vue";
import StatusLabel from "@/components/StatusLabel.vue";
import Progress from "@/components/Progress.vue";
import DueDate from "@/components/DueDate.vue";
import Avatar from "@/components/Avatar.vue";
import { formatDate } from "@/lib/format";
import { BRAND } from "@/lib/brand";
import { useData } from "@/lib/data";
import { user } from "@/lib/session";
import type { ProjectDetails, Team } from "@/lib/types";

const { id } = defineProps<{ id: string }>();
const data = useData<ProjectDetails>(() => `/projects/${encodeURIComponent(id)}`);
const team = useData<Team>(() => "/team");

watchEffect(() => {
  if (data.value) document.title = `${data.value.project.name} | ${BRAND}`;
});
</script>

<template>
  <template v-if="data && team">
    <RouterLink
      to="/app/projects"
      class="mb-3 inline-flex min-h-11 items-center font-semibold text-brand underline-offset-4 hover:underline"
    >
      Projects
    </RouterLink>
    <PageTitle :title="data.project.name" :intro="data.project.note">
      <div class="flex flex-wrap items-start gap-2">
        <ProjectForm :project="data.project" :members="team.members" variant="outline" />
        <DeleteProject v-if="user?.role === 'owner'" :project="data.project" />
      </div>
    </PageTitle>
    <div class="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <Panel title="Tasks"><TaskList :project-id="data.project.id" :tasks="data.tasks" /></Panel>
      </div>
      <Panel title="About">
        <dl class="space-y-5">
          <div>
            <dt class="text-sm text-muted">Status</dt>
            <dd class="mt-1"><StatusLabel :status="data.project.status" /></dd>
          </div>
          <div>
            <dt class="text-sm text-muted">Progress</dt>
            <dd class="mt-1"><Progress :done="data.project.tasksDone" :total="data.project.tasks" /></dd>
          </div>
          <div>
            <dt class="text-sm text-muted">Date</dt>
            <dd class="mt-1"><DueDate :project="data.project" /></dd>
          </div>
          <div>
            <dt class="text-sm text-muted">Lead</dt>
            <dd class="mt-1 flex items-center gap-2">
              <template v-if="data.project.lead">
                <Avatar :name="data.project.lead" small />
                {{ data.project.lead }}
              </template>
              <span v-else class="text-muted">Nobody yet</span>
            </dd>
          </div>
          <div>
            <dt class="text-sm text-muted">Added</dt>
            <dd class="mt-1">{{ formatDate(data.project.createdAt) }}</dd>
          </div>
        </dl>
      </Panel>
    </div>
  </template>
</template>
