<script setup lang="ts">
import NameForm from "@/components/NameForm.vue";
import PageTitle from "@/components/PageTitle.vue";
import Panel from "@/components/Panel.vue";
import PasswordForm from "@/components/PasswordForm.vue";
import ThemeForm from "@/components/ThemeForm.vue";
import { user } from "@/lib/session";
</script>

<template>
  <PageTitle title="Account" />
  <div class="mt-8 grid items-start gap-5 lg:grid-cols-2">
    <Panel title="About you"><NameForm v-if="user" :user="user" /></Panel>
    <Panel title="Password"><PasswordForm /></Panel>
    <Panel title="Colors"><ThemeForm /></Panel>
  </div>
</template>
