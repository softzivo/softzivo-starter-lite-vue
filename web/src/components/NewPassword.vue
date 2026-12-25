<script setup lang="ts">
import Field from "@/components/Field.vue";

const {
  name = "password",
  label = "Password",
  error,
} = defineProps<{ name?: string; label?: string; error?: string }>();
const model = defineModel<string>({ required: true });
</script>

<template>
  <Field
    v-model="model"
    :name="name"
    type="password"
    :label="label"
    hint="At least 10 characters"
    autocomplete="new-password"
    minlength="10"
    maxlength="128"
    required
    :error="error"
  />
</template>
