<script setup lang="ts">
import FieldFrame from "@/components/FieldFrame.vue";
import { boxClass, type FieldProps } from "@/lib/ui";

// Other attributes, such as type or autocomplete, go to the select.
defineOptions({ inheritAttrs: false });
const { name, label, hint, error } = defineProps<FieldProps>();
const model = defineModel<string>();
</script>

<template>
  <FieldFrame :name="name" :label="label" :hint="hint" :error="error">
    <select
      :id="name"
      v-model="model"
      :name="name"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error || hint ? `${name}-note` : undefined"
      :class="boxClass"
      v-bind="$attrs"
    >
      <slot />
    </select>
  </FieldFrame>
</template>
