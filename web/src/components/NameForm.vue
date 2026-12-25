<script setup lang="ts">
import { ref } from "vue";
import Button from "@/components/Button.vue";
import Field from "@/components/Field.vue";
import SaveNote from "@/components/SaveNote.vue";
import { useSend } from "@/lib/data";
import type { User } from "@/lib/types";

const { user } = defineProps<{ user: User }>();
const { run, busy, failure } = useSend();
const name = ref(user.name);
const saved = ref(false);

async function submit() {
  saved.value = !!(await run("PUT", "/account", { name: name.value }));
}
</script>

<template>
  <form @submit.prevent="submit" @input="saved = false" class="flex flex-col items-start gap-5">
    <div class="flex w-full flex-col gap-5">
      <Field
        v-model="name"
        name="name"
        label="Name"
        autocomplete="name"
        maxlength="100"
        required
        :error="failure?.fields.name"
      />
      <Field :model-value="user.email" name="email" label="Email" readonly hint="You log in with this address" />
    </div>
    <Button type="submit" :disabled="busy">Save name</Button>
    <SaveNote :failure="failure" :saved="saved" />
  </form>
</template>
