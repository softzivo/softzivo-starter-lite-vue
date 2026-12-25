<script setup lang="ts">
import { reactive, ref } from "vue";
import AuthCard from "@/components/AuthCard.vue";
import Field from "@/components/Field.vue";
import FormEnd from "@/components/FormEnd.vue";
import NewPassword from "@/components/NewPassword.vue";
import { ApiError, getJson } from "@/lib/api";
import { useAuth } from "@/lib/data";
import { loadUser, user } from "@/lib/session";

const { secret } = defineProps<{ secret: string }>();
const { submit, busy, failure } = useAuth("/auth/join");
const form = reactive({ name: "", password: "" });

const state = ref<"reading" | "open" | "ended" | "down">("reading");
const invite = ref({ team: "", email: "" });

async function read() {
  try {
    [invite.value] = await Promise.all([
      getJson<{ team: string; email: string }>(`/auth/invites/${encodeURIComponent(secret)}`),
      loadUser(),
    ]);
    state.value = "open";
  } catch (error) {
    state.value = error instanceof ApiError && error.status === 404 ? "ended" : "down";
  }
}
void read();
</script>

<template>
  <AuthCard
    v-if="state === 'open'"
    :title="`Join ${invite.team}`"
    :intro="
      user
        ? `You are logged in as ${user.email}. Joining creates a separate account.`
        : 'Choose a name and a password to get started.'
    "
  >
    <form @submit.prevent="submit({ ...form, email: invite.email, secret })" class="flex flex-col gap-5">
      <Field
        :model-value="invite.email"
        name="email"
        type="email"
        label="Email"
        readonly
        autocomplete="email"
        hint="The invite is for this address"
        :error="failure?.fields.email"
      />
      <Field
        v-model="form.name"
        name="name"
        label="Name"
        autocomplete="name"
        maxlength="100"
        required
        :error="failure?.fields.name"
      />
      <NewPassword v-model="form.password" :error="failure?.fields.password" />
      <FormEnd :failure="failure" :busy="busy">Join the team</FormEnd>
    </form>
  </AuthCard>
  <AuthCard
    v-else-if="state === 'ended'"
    title="This invite no longer works"
    intro="It is too old or was already used. Ask the team for a new one."
  />
  <AuthCard v-else-if="state === 'down'" title="This page couldn’t load" intro="Reload it in a moment." />
</template>
