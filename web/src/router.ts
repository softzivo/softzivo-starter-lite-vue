import { createRouter, createWebHistory } from "vue-router";
import { BRAND } from "@/lib/brand";
import { problem } from "@/lib/data";
import { loadUser, user } from "@/lib/session";
import LandingPage from "@/pages/LandingPage.vue";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to, _from, saved) => saved ?? (to.hash ? { el: to.hash } : { top: 0, behavior: "instant" }),
  routes: [
    { path: "/", component: LandingPage },
    { path: "/login", component: () => import("@/pages/LoginPage.vue"), meta: { title: "Log in", for: "guest" } },
    {
      path: "/register",
      component: () => import("@/pages/RegisterPage.vue"),
      meta: { title: "Create your account", for: "guest" },
    },
    { path: "/forgot", component: () => import("@/pages/ForgotPage.vue"), meta: { title: "Forgot your password?" } },
    {
      path: "/reset/:secret",
      component: () => import("@/pages/ResetPage.vue"),
      props: true,
      meta: { title: "Choose a new password" },
    },
    {
      path: "/join/:secret",
      component: () => import("@/pages/JoinPage.vue"),
      props: true,
      meta: { title: "Join the team" },
    },
    {
      // Every page in here needs an account. The API checks again on each call.
      path: "/app",
      component: () => import("@/layouts/AppLayout.vue"),
      meta: { for: "user" },
      children: [
        { path: "", component: () => import("@/pages/OverviewPage.vue"), meta: { title: "Overview" } },
        { path: "projects", component: () => import("@/pages/ProjectsPage.vue"), meta: { title: "Projects" } },
        {
          path: "projects/:id",
          component: () => import("@/pages/ProjectPage.vue"),
          props: true,
          meta: { title: "Project" },
        },
        { path: "team", component: () => import("@/pages/TeamPage.vue"), meta: { title: "Team" } },
        { path: "activity", component: () => import("@/pages/ActivityPage.vue"), meta: { title: "Activity" } },
        { path: "account", component: () => import("@/pages/AccountPage.vue"), meta: { title: "Account" } },
      ],
    },
    { path: "/:path(.*)*", component: () => import("@/pages/NotFoundPage.vue"), meta: { title: "Page not found" } },
  ],
});

let apiDown = false;

router.beforeEach(async (to) => {
  apiDown = false;
  if (!to.meta.for) return;
  try {
    if (!user.value) await loadUser();
  } catch {
    apiDown = true;
    return;
  }
  if (to.meta.for === "user" && !user.value) return "/login";
  if (to.meta.for === "guest" && user.value) return "/app";
});

router.afterEach((to) => {
  problem.value = apiDown ? "down" : null;
  document.title = to.meta.title ? `${to.meta.title} | ${BRAND}` : `${BRAND}: keep every project straight`;
});
