<script setup lang="ts">
import { reactive } from "vue";
import { RouterLink } from "vue-router";
import AuthCard from "@/components/AuthCard.vue";
import Field from "@/components/Field.vue";
import FormEnd from "@/components/FormEnd.vue";
import { useAuth } from "@/lib/data";

const link = "font-semibold text-brand underline underline-offset-4";
const { submit, busy, failure } = useAuth("/auth/login");
const form = reactive({ email: "", password: "" });
</script>

<template>
  <AuthCard title="Log in">
    <form @submit.prevent="submit(form)" class="flex flex-col gap-5">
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
      <Field
        v-model="form.password"
        name="password"
        type="password"
        label="Password"
        autocomplete="current-password"
        maxlength="128"
        required
        :error="failure?.fields.password"
      />
      <FormEnd :failure="failure" :busy="busy">Log in</FormEnd>
    </form>
    <div class="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2">
      <RouterLink to="/register" :class="link">Create an account</RouterLink>
      <RouterLink to="/forgot" :class="link">Forgot your password?</RouterLink>
    </div>
  </AuthCard>
</template>
