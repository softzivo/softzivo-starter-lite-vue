/// <reference types="vite/client" />
import "vue-router";

declare module "vue-router" {
  interface RouteMeta {
    title?: string;
    /** "user" needs an account. "guest" is for visitors without one. */
    for?: "user" | "guest";
  }
}
