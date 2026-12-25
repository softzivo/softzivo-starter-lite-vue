<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { useRoute, useRouter } from "vue-router";
import ActivityList from "@/components/ActivityList.vue";
import PageTitle from "@/components/PageTitle.vue";
import Pages from "@/components/Pages.vue";
import Panel from "@/components/Panel.vue";
import { useData } from "@/lib/data";
import { readPage } from "@/lib/format";
import type { ActivityPage } from "@/lib/types";

const route = useRoute();
const router = useRouter();
const page = computed(() => readPage(route.query.page));
const activity = useData<ActivityPage>(() => `/activity?page=${page.value}`);

watchEffect(() => {
  if (activity.value && activity.value.page > activity.value.pages) {
    void router.replace({ query: { page: activity.value.pages } });
  }
});
</script>

<template>
  <template v-if="activity">
    <PageTitle title="Activity" intro="Who did what, newest first" />
    <div class="mt-8 max-w-3xl">
      <Panel><ActivityList :items="activity.items" /></Panel>
      <Pages :page="page" :pages="activity.pages" />
    </div>
  </template>
</template>
