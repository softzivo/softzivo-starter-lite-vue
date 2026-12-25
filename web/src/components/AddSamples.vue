<script setup lang="ts">
import Button from "@/components/Button.vue";
import { useSend } from "@/lib/data";

const { run, busy, failure } = useSend();
</script>

<template>
  <Button variant="outline" :disabled="busy" @click="run('POST', '/overview/samples')">
    Fill with sample projects
  </Button>
  <p role="alert" class="text-bad">{{ failure?.message }}</p>
</template>
