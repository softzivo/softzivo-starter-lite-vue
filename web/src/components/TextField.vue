<script setup lang="ts">
import FieldFrame from "@/components/FieldFrame.vue";
import { boxClass, type FieldProps } from "@/lib/ui";

// Other attributes, such as type or autocomplete, go to the textarea.
defineOptions({ inheritAttrs: false });
const { name, label, hint, error } = defineProps<FieldProps>();
const model = defineModel<string>();
</script>

<template>
  <FieldFrame :name="name" :label="label" :hint="hint" :error="error">
    <textarea
      :id="name"
      v-model="model"
      :name="name"
      rows="3"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error || hint ? `${name}-note` : undefined"
      :class="[boxClass, 'py-2']"
      v-bind="$attrs"
    />
  </FieldFrame>
</template>
