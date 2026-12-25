<script setup lang="ts">
import { reactive } from "vue";
import { RouterLink } from "vue-router";
import AuthCard from "@/components/AuthCard.vue";
import Field from "@/components/Field.vue";
import FormEnd from "@/components/FormEnd.vue";
import NewPassword from "@/components/NewPassword.vue";
import { useAuth } from "@/lib/data";

const { submit, busy, failure } = useAuth("/auth/register");
const form = reactive({ name: "", email: "", password: "" });
</script>

<template>
  <AuthCard title="Create your account" intro="You get a team of your own. Invite the others when you are in.">
    <form @submit.prevent="submit(form)" class="flex flex-col gap-5">
      <Field
        v-model="form.name"
        name="name"
        label="Name"
        autocomplete="name"
        maxlength="100"
        required
        :error="failure?.fields.name"
      />
      <Field
        v-model="form.email"
        name="email"
        type="email"
        label="Email"
        autocomplete="email"
        maxlength="254"
        required
        :error="failure?.fields.email"
      />
      <NewPassword v-model="form.password" :error="failure?.fields.password" />
      <FormEnd :failure="failure" :busy="busy">Create account</FormEnd>
    </form>
    <p class="mt-6 text-muted">
      Already have an account?
      <RouterLink to="/login" class="font-semibold text-brand underline underline-offset-4">Log in</RouterLink>
    </p>
  </AuthCard>
</template>
