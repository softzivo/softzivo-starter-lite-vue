<script setup lang="ts">
import { ref } from "vue";
import AuthCard from "@/components/AuthCard.vue";
import FormEnd from "@/components/FormEnd.vue";
import NewPassword from "@/components/NewPassword.vue";
import { useAuth } from "@/lib/data";

const { secret } = defineProps<{ secret: string }>();
const { submit, busy, failure } = useAuth("/auth/reset");
const password = ref("");
</script>

<template>
  <AuthCard title="Choose a new password" intro="Your other devices will be logged out.">
    <form @submit.prevent="submit({ secret, password })" class="flex flex-col gap-5">
      <NewPassword v-model="password" label="New password" :error="failure?.fields.password" />
      <FormEnd :failure="failure" :busy="busy">Save and log in</FormEnd>
    </form>
  </AuthCard>
</template>
