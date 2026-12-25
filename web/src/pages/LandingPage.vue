<script setup lang="ts">
import { Check } from "@lucide/vue";
import { RouterLink } from "vue-router";
import PlumbLine from "@/components/landing/PlumbLine.vue";
import Logo from "@/components/Logo.vue";
import Dates from "@/components/landing/Dates.vue";
import Steps from "@/components/landing/Steps.vue";
import Story from "@/components/landing/Story.vue";
import Preview from "@/components/landing/Preview.vue";
import { hero, features, plans, questions } from "@/content";
import { buttonClass } from "@/lib/ui";

const pictures = [Dates, Steps, Story];
const light = "inline-flex min-h-12 items-center rounded-full bg-petal px-6 font-semibold text-deep hover:underline";
</script>

<template>
  <div class="relative overflow-hidden bg-deep text-on-deep">
    <PlumbLine />
    <header class="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
      <RouterLink to="/" class="inline-flex min-h-11 items-center"><Logo /></RouterLink>
      <nav aria-label="Main" class="flex items-center gap-x-2 font-semibold sm:gap-x-6">
        <a href="#features" class="hidden min-h-11 items-center hover:underline sm:inline-flex">What it does</a>
        <a href="#plans" class="hidden min-h-11 items-center hover:underline sm:inline-flex">Plans</a>
        <RouterLink to="/login" class="inline-flex min-h-11 items-center px-2 hover:underline">Log in</RouterLink>
      </nav>
    </header>
    <div class="relative mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-20">
      <h1 class="max-w-3xl text-6xl leading-[0.98] font-bold tracking-tight text-balance sm:text-8xl">
        {{ hero.title }}
      </h1>
      <p class="mt-7 max-w-xl text-xl text-on-deep/85">{{ hero.text }}</p>
      <div class="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <RouterLink to="/register" :class="light">Start for free</RouterLink>
        <a href="#features" class="inline-flex min-h-12 items-center font-semibold underline underline-offset-4">
          See what it does
        </a>
      </div>
      <div class="mt-16 sm:mt-20"><Preview /></div>
    </div>
  </div>
  <main>
    <section id="features" aria-label="What it does" class="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div class="space-y-20 sm:space-y-28">
        <div v-for="(f, i) in features" :key="f.title" class="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <div :class="i % 2 ? 'lg:order-last' : ''">
            <h2 class="text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">{{ f.title }}</h2>
            <p class="mt-5 max-w-lg text-xl text-muted">{{ f.text }}</p>
          </div>
          <div aria-hidden="true" class="rounded-3xl bg-tint p-5 sm:p-10">
            <component :is="pictures[i]" />
          </div>
        </div>
      </div>
    </section>
    <section id="plans" aria-labelledby="plans-title" class="bg-tint">
      <div class="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2 id="plans-title" class="text-4xl font-bold tracking-tight sm:text-5xl">Two plans, no surprises</h2>
        <ul class="mt-12 grid gap-5 md:grid-cols-2">
          <li
            v-for="p in plans"
            :key="p.name"
            class="flex flex-col rounded-3xl p-7 sm:p-10"
            :class="p.main ? 'bg-deep text-on-deep' : 'bg-canvas'"
          >
            <h3 class="text-2xl font-bold tracking-tight">{{ p.name }}</h3>
            <p class="mt-4 flex items-baseline gap-3">
              <span class="text-6xl font-bold tracking-tight">{{ p.price }}</span>
              <span :class="p.main ? 'text-on-deep/80' : 'text-muted'">{{ p.note }}</span>
            </p>
            <ul class="mt-7 mb-9 space-y-3 text-lg">
              <li v-for="item in p.includes" :key="item" class="flex gap-3">
                <Check aria-hidden="true" class="mt-1 h-5 w-5 shrink-0" :class="p.main ? 'text-brass' : 'text-brand'" />
                {{ item }}
              </li>
            </ul>
            <RouterLink to="/register" class="mt-auto self-start" :class="p.main ? light : buttonClass()">
              {{ p.button }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </section>
    <section
      aria-labelledby="questions-title"
      class="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_2fr]"
    >
      <h2 id="questions-title" class="text-4xl font-bold tracking-tight sm:text-5xl">Good to know</h2>
      <dl class="space-y-8">
        <div v-for="q in questions" :key="q.question">
          <dt class="text-xl font-bold tracking-tight">{{ q.question }}</dt>
          <dd class="mt-2 text-lg text-muted">{{ q.answer }}</dd>
        </div>
      </dl>
    </section>
  </main>
  <footer class="bg-deep text-on-deep">
    <div class="mx-auto max-w-6xl px-5 pt-20 pb-8 sm:px-8 sm:pt-28">
      <p class="max-w-3xl text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-7xl">
        Hang up your first project today.
      </p>
      <RouterLink to="/register" class="mt-9" :class="light">Start for free</RouterLink>
      <div class="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
        <Logo />
        <RouterLink to="/login" class="inline-flex min-h-11 items-center hover:underline">Log in</RouterLink>
      </div>
    </div>
  </footer>
</template>
