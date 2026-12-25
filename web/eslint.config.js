import pluginVue from "eslint-plugin-vue";
import { defineConfigWithVueTs, vueTsConfigs } from "@vue/eslint-config-typescript";

export default defineConfigWithVueTs(
  { ignores: ["dist/**"] },
  pluginVue.configs["flat/essential"],
  vueTsConfigs.recommended,
  // Buttons, panels and tabs keep their short names.
  { rules: { "vue/multi-word-component-names": "off", "vue/no-reserved-component-names": "off" } },
);
