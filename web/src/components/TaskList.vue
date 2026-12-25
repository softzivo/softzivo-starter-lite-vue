<script setup lang="ts">
import { ref } from "vue";
import { X } from "@lucide/vue";
import Button from "@/components/Button.vue";
import { useSend } from "@/lib/data";
import type { Task } from "@/lib/types";

const { projectId, tasks } = defineProps<{ projectId: string; tasks: Task[] }>();

const { run, busy, failure } = useSend();
const title = ref("");

async function add() {
  if (await run("POST", `/projects/${projectId}/tasks`, { title: title.value, done: false })) title.value = "";
}

function toggle(task: Task) {
  return run("PUT", `/projects/${projectId}/tasks/${task.id}`, { title: task.title, done: !task.done });
}
</script>

<template>
  <p v-if="tasks.length === 0" class="text-muted">No tasks yet. Write the first step below.</p>
  <ul v-else class="divide-y divide-line">
    <li v-for="t in tasks" :key="t.id" class="flex items-center justify-between gap-3">
      <label class="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-4 py-2">
        <input
          type="checkbox"
          :checked="t.done"
          :disabled="busy"
          @click.prevent="toggle(t)"
          class="h-5 w-5 shrink-0 accent-brand"
        />
        <span class="min-w-0 text-lg wrap-break-word" :class="t.done ? 'text-muted line-through' : ''">
          {{ t.title }}
        </span>
      </label>
      <button
        type="button"
        :aria-label="`Delete ${t.title}`"
        :disabled="busy"
        @click="run('DELETE', `/projects/${projectId}/tasks/${t.id}`)"
        class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-tint hover:text-ink"
      >
        <X aria-hidden="true" class="h-4 w-4" />
      </button>
    </li>
  </ul>
  <form @submit.prevent="add" class="mt-5 flex gap-3">
    <input
      v-model="title"
      name="title"
      aria-label="New task"
      placeholder="Next step"
      maxlength="200"
      required
      autocomplete="off"
      class="min-h-11 min-w-0 flex-1 rounded-lg border border-muted bg-canvas px-3 placeholder:text-muted"
    />
    <Button type="submit" variant="outline" :disabled="busy">Add task</Button>
  </form>
  <p role="alert" class="mt-2 text-bad">{{ failure ? (failure.fields.title ?? failure.message) : "" }}</p>
</template>
