<script setup lang="ts">
import { profile } from '~/data/resume'

const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}
</script>

<template>
  <section id="contact" class="mx-auto max-w-3xl px-6 py-28 text-center sm:py-36">
    <p v-reveal class="font-mono text-sky-400">05. What's next?</p>
    <h2 v-reveal="80" class="mt-3 mb-5 text-4xl font-extrabold text-white sm:text-5xl">
      Let's build something <span class="text-gradient">great</span>.
    </h2>
    <p v-reveal="160" class="mx-auto mb-10 max-w-xl text-lg text-slate-400">
      I'm currently open to back-end and full stack roles. Whether you have a position,
      a project, or just want to connect — my inbox is always open.
    </p>

    <div v-reveal="240" class="card mx-auto mb-10 flex max-w-md items-center gap-4 p-4 text-left">
      <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-400/10 text-sky-400">
        <AppIcon name="mail" class="size-5" />
      </span>
      <div class="min-w-0 flex-1">
        <p class="text-xs text-slate-500">Email</p>
        <p class="truncate font-medium text-white">{{ profile.email }}</p>
      </div>
      <button
        class="grid size-10 shrink-0 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:border-sky-400 hover:text-sky-400"
        :aria-label="copied ? 'Copied' : 'Copy email address'"
        @click="copyEmail"
      >
        <AppIcon :name="copied ? 'check' : 'copy'" class="size-4" />
      </button>
    </div>

    <div v-reveal="320" class="flex flex-wrap items-center justify-center gap-4">
      <a
        :href="`mailto:${profile.email}`"
        class="inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-8 py-4 text-lg font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-500/25"
      >
        Say Hello
        <AppIcon name="arrow-right" class="size-5" />
      </a>
      <a
        v-for="social in profile.socials"
        :key="social.label"
        :href="social.href"
        target="_blank"
        rel="noopener"
        :aria-label="social.label"
        class="grid size-14 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-sky-400 hover:text-sky-400"
      >
        <AppIcon :name="social.icon" class="size-5" />
      </a>
    </div>
  </section>
</template>
