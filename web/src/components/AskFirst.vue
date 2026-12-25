<script setup lang="ts">
import { nextTick, ref, useTemplateRef } from "vue";
import Button from "@/components/Button.vue";

/** A button that asks before it does something that can't be undone. */
const { label, about, yes, busy } = defineProps<{ label: string; about: string; yes: string; busy: boolean }>();
const emit = defineEmits<{ yes: [] }>();
const asking = ref(false);
const answers = useTemplateRef("answers");

async function ask() {
  asking.value = true;
  await nextTick();
  answers.value?.querySelector("button")?.focus();
}
</script>

<template>
  <span v-if="asking" ref="answers" class="flex">
    <Button variant="quiet" class="text-bad" :disabled="busy" @click="emit('yes')">{{ yes }}</Button>
    <Button variant="quiet" :disabled="busy" @click="asking = false">Keep</Button>
  </span>
  <Button v-else variant="quiet" :aria-label="`${label} ${about}`" @click="ask">{{ label }}</Button>
</template>
