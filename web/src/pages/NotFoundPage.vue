<script setup lang="ts">
import { RouterLink } from "vue-router";
import AuthCard from "@/components/AuthCard.vue";
import { buttonClass } from "@/lib/ui";
</script>

<template>
  <AuthCard title="This page doesn’t exist" intro="Check the address, or start again from the front page.">
    <RouterLink to="/" :class="buttonClass()">Go to the front page</RouterLink>
  </AuthCard>
</template>
