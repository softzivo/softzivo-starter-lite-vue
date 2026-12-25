<script setup lang="ts">
import { useRouter } from "vue-router";
import AskFirst from "@/components/AskFirst.vue";
import { useSend } from "@/lib/data";
import type { Project } from "@/lib/types";

const { project } = defineProps<{ project: Project }>();
const router = useRouter();
const { run, busy, failure } = useSend({ reload: false });

async function remove() {
  if (await run("DELETE", `/projects/${project.id}`)) await router.replace("/app/projects");
}
</script>

<template>
  <div>
    <AskFirst label="Delete" :about="project.name" yes="Delete for good" :busy="busy" @yes="remove" />
    <p role="alert" class="text-bad">{{ failure?.message }}</p>
  </div>
</template>
