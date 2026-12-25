<script setup lang="ts">
import { ref } from "vue";
import Button from "@/components/Button.vue";
import Field from "@/components/Field.vue";
import SaveNote from "@/components/SaveNote.vue";
import { useSend } from "@/lib/data";

const props = defineProps<{ name: string }>();
const { run, busy, failure } = useSend();
const name = ref(props.name);
const saved = ref(false);

async function submit() {
  saved.value = !!(await run("PUT", "/team", { name: name.value }));
}
</script>

<template>
  <form @submit.prevent="submit" @input="saved = false" class="flex flex-col items-start gap-4">
    <div class="w-full">
      <Field v-model="name" name="name" label="Team name" maxlength="100" required :error="failure?.fields.name" />
    </div>
    <Button type="submit" variant="outline" :disabled="busy">Save name</Button>
    <SaveNote :failure="failure" :saved="saved" />
  </form>
</template>
