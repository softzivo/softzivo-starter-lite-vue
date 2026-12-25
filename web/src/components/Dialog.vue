<script setup lang="ts">
import { X } from "@lucide/vue";
import { useTemplateRef, watch } from "vue";

/** The browser's own dialog: it keeps the focus inside and closes with Escape. */
const { title } = defineProps<{ title: string }>();
const open = defineModel<boolean>({ required: true });
const dialog = useTemplateRef("dialog");

watch(open, (now) => (now ? dialog.value?.showModal() : dialog.value?.close()), { flush: "post" });
</script>

<template>
  <dialog
    ref="dialog"
    :aria-label="title"
    @close="open = false"
    @click.self="open = false"
    class="m-auto w-[min(34rem,calc(100vw-2rem))] rounded-3xl bg-canvas text-ink"
  >
    <div v-if="open" class="p-6 sm:p-8">
      <div class="mb-6 flex items-center justify-between gap-4">
        <h2 class="text-2xl font-bold tracking-tight">{{ title }}</h2>
        <button
          type="button"
          aria-label="Close"
          @click="open = false"
          class="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-tint"
        >
          <X aria-hidden="true" class="h-5 w-5" />
        </button>
      </div>
      <slot />
    </div>
  </dialog>
</template>
