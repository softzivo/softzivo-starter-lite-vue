<script setup lang="ts">
import { ref } from "vue";
import AuthCard from "@/components/AuthCard.vue";
import Field from "@/components/Field.vue";
import FormEnd from "@/components/FormEnd.vue";
import { useSend } from "@/lib/data";

const { run, busy, failure } = useSend();
const email = ref("");
const sent = ref(false);

async function submit() {
  sent.value = !!(await run("POST", "/auth/forgot", { email: email.value }));
}
</script>

<template>
  <AuthCard title="Forgot your password?" intro="Enter your email and we’ll send you a link to choose a new one.">
    <p v-if="sent" role="status" class="text-lg">
      If {{ email }} has an account, a link is on its way. It works for one hour.
    </p>
    <form v-else @submit.prevent="submit" class="flex flex-col gap-5">
      <Field
        v-model="email"
        name="email"
        type="email"
        label="Email"
        autocomplete="email"
        maxlength="254"
        required
        :error="failure?.fields.email"
      />
      <FormEnd :failure="failure" :busy="busy">Send the link</FormEnd>
    </form>
  </AuthCard>
</template>
