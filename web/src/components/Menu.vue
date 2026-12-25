<script setup lang="ts">
import { ref } from "vue";
import { FolderKanban, History, House, LogOut, Menu as MenuIcon, UserRound, Users, X } from "@lucide/vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import Logo from "@/components/Logo.vue";
import Avatar from "@/components/Avatar.vue";
import { useSend } from "@/lib/data";
import type { User } from "@/lib/types";

const items = [
  { href: "/app", label: "Overview", Icon: House },
  { href: "/app/projects", label: "Projects", Icon: FolderKanban },
  { href: "/app/team", label: "Team", Icon: Users },
  { href: "/app/activity", label: "Activity", Icon: History },
  { href: "/app/account", label: "Account", Icon: UserRound },
];

/** The menu on the left. On a phone it opens from a button. */
const { user } = defineProps<{ user: User }>();

const route = useRoute();
const router = useRouter();
const open = ref(false);
const { run, busy, failure } = useSend();

async function logOut() {
  if (await run("POST", "/auth/logout")) await router.replace("/login");
}
</script>

<template>
  <header class="flex flex-col bg-canvas px-4 py-3 lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:px-4 lg:py-6">
    <div class="flex items-center justify-between lg:px-3">
      <RouterLink to="/app" class="inline-flex min-h-11 items-center text-brand"><Logo /></RouterLink>
      <button
        type="button"
        :aria-expanded="open"
        aria-controls="menu"
        @click="open = !open"
        class="inline-flex min-h-11 items-center gap-2 px-2 font-semibold lg:hidden"
      >
        <X v-if="open" aria-hidden="true" class="h-5 w-5" />
        <MenuIcon v-else aria-hidden="true" class="h-5 w-5" />
        Menu
      </button>
    </div>
    <div id="menu" class="flex-1 flex-col lg:flex" :class="open ? 'flex' : 'hidden'">
      <nav aria-label="Main" class="mt-4 lg:mt-8">
        <ul class="space-y-1">
          <li v-for="{ href, label, Icon } in items" :key="href">
            <RouterLink
              :to="href"
              :aria-current="(href === '/app' ? route.path === href : route.path.startsWith(href)) ? 'page' : undefined"
              @click="open = false"
              class="flex min-h-11 items-center gap-3 rounded-full px-4 font-semibold text-muted hover:text-ink aria-[current]:bg-brand aria-[current]:text-on-brand"
            >
              <component :is="Icon" aria-hidden="true" class="h-5 w-5" />
              {{ label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
      <div class="mt-6 border-t border-line pt-4 lg:mt-auto">
        <div class="flex items-center gap-3 px-3">
          <Avatar :name="user.name" />
          <p class="min-w-0 flex-1 leading-tight">
            <span class="block truncate font-semibold">{{ user.name }}</span>
            <span class="block truncate text-sm text-muted">{{ user.team }}</span>
          </p>
          <button
            type="button"
            aria-label="Log out"
            title="Log out"
            :disabled="busy"
            @click="logOut"
            class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-tint hover:text-ink"
          >
            <LogOut aria-hidden="true" class="h-5 w-5" />
          </button>
        </div>
        <p role="alert" class="px-3 text-bad">{{ failure ? "Couldn’t log out. Try again." : "" }}</p>
      </div>
    </div>
  </header>
</template>
