import { ref, watch } from "vue";

export type Theme = "light" | "dark" | "system";

const root = document.documentElement;
const saved = root.dataset.theme;

/** The visitor's choice. `index.html` applies it before the page is drawn. */
export const theme = ref<Theme>(saved === "light" || saved === "dark" ? saved : "system");

watch(theme, (choice) => {
  if (choice === "system") {
    delete root.dataset.theme;
    localStorage.removeItem("theme");
  } else {
    root.dataset.theme = choice;
    localStorage.setItem("theme", choice);
  }
});
