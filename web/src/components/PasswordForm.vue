<script setup lang="ts">
import { reactive, ref } from "vue";
import Button from "@/components/Button.vue";
import Field from "@/components/Field.vue";
import NewPassword from "@/components/NewPassword.vue";
import SaveNote from "@/components/SaveNote.vue";
import { useSend } from "@/lib/data";

const { run, busy, failure } = useSend();
const form = reactive({ currentPassword: "", newPassword: "" });
const saved = ref(false);

async function submit() {
  saved.value = !!(await run("PUT", "/account/password", form));
  if (saved.value) Object.assign(form, { currentPassword: "", newPassword: "" });
}
</script>

<template>
  <form @submit.prevent="submit" @input="saved = false" class="flex flex-col items-start gap-5">
    <div class="flex w-full flex-col gap-5">
      <Field
        v-model="form.currentPassword"
        name="currentPassword"
        type="password"
        label="Current password"
        autocomplete="current-password"
        maxlength="128"
        required
        :error="failure?.fields.currentPassword"
      />
      <NewPassword
        v-model="form.newPassword"
        name="newPassword"
        label="New password"
        :error="failure?.fields.newPassword"
      />
    </div>
    <Button type="submit" variant="outline" :disabled="busy">Change password</Button>
    <SaveNote :failure="failure" :saved="saved">Changed. Your other devices are logged out.</SaveNote>
  </form>
</template>
