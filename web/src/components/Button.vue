<script setup lang="ts">
import { buttonClass, type ButtonStyle } from "@/lib/ui";

const { variant } = defineProps<{ variant?: ButtonStyle }>();
</script>

<template>
  <button type="button" :class="buttonClass(variant)"><slot /></button>
</template>
