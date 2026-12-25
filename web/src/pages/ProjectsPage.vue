<script setup lang="ts">
import { Search } from "@lucide/vue";
import { computed, ref, watch, watchEffect } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import PageTitle from "@/components/PageTitle.vue";
import Pages from "@/components/Pages.vue";
import Panel from "@/components/Panel.vue";
import ProjectForm from "@/components/ProjectForm.vue";
import ProjectRows from "@/components/ProjectRows.vue";
import { useData } from "@/lib/data";
import { readPage } from "@/lib/format";
import type { ProjectPage, Status, Team } from "@/lib/types";

const filters: { status?: Status; label: string }[] = [
  { label: "All" },
  { status: "active", label: "Active" },
  { status: "planned", label: "Planned" },
  { status: "done", label: "Finished" },
];

const route = useRoute();
const router = useRouter();

// The address holds the search, so it can be shared and the back button works.
const page = computed(() => readPage(route.query.page));
const status = computed(() => filters.find((f) => f.status && f.status === route.query.status)?.status);
const search = computed(() => (typeof route.query.search === "string" ? route.query.search.slice(0, 120) : ""));
const query = computed(() => ({
  ...(status.value && { status: status.value }),
  ...(search.value && { search: search.value }),
}));

const projects = useData<ProjectPage>(
  () => `/projects?${new URLSearchParams({ ...query.value, page: String(page.value) })}`,
);
const team = useData<Team>(() => "/team");

// The last project on the last page was deleted, or the address was typed.
watchEffect(() => {
  if (projects.value && projects.value.page > projects.value.pages) {
    void router.replace({ query: { ...query.value, page: projects.value.pages } });
  }
});

const text = ref(search.value);
watch(search, (now) => (text.value = now));

function find() {
  void router.push({
    query: { ...(status.value && { status: status.value }), ...(text.value && { search: text.value }) },
  });
}
</script>

<template>
  <template v-if="projects && team">
    <PageTitle title="Projects"><ProjectForm :members="team.members" /></PageTitle>
    <div class="mt-8 flex flex-wrap items-center justify-between gap-4">
      <nav aria-label="Status" class="-ml-1 flex flex-wrap gap-1">
        <RouterLink
          v-for="f in filters"
          :key="f.label"
          :to="{ query: { ...(f.status && { status: f.status }), ...(search && { search }) } }"
          :aria-current="status === f.status ? 'true' : undefined"
          class="inline-flex min-h-11 items-center rounded-full px-4 font-semibold text-muted hover:text-ink aria-[current]:bg-canvas aria-[current]:text-ink"
        >
          {{ f.label }}
        </RouterLink>
      </nav>
      <form role="search" @submit.prevent="find" class="relative w-full sm:w-72">
        <Search aria-hidden="true" class="pointer-events-none absolute top-3 left-3 h-5 w-5 text-muted" />
        <input
          v-model="text"
          type="search"
          name="search"
          aria-label="Search projects"
          placeholder="Search"
          maxlength="120"
          class="min-h-11 w-full rounded-full border border-muted bg-canvas pr-4 pl-10 placeholder:text-muted"
        />
      </form>
    </div>
    <div class="mt-5">
      <Panel>
        <p v-if="projects.total === 0" class="py-6 text-lg text-muted">
          {{
            search || status
              ? "No project matches. Try another word or status."
              : "Your projects will be listed here. Add the first one above."
          }}
        </p>
        <ProjectRows v-else :projects="projects.items" />
      </Panel>
    </div>
    <Pages :page="page" :pages="projects.pages" :query="query" />
  </template>
</template>
