<script setup lang="ts">
import { about, stats, education } from '~/data/resume'
</script>

<template>
  <section id="about" class="mx-auto max-w-6xl px-6 py-24 sm:py-28">
    <SectionTitle index="01" title="About Me" />

    <div class="grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
      <div v-reveal class="space-y-5 text-[1.05rem] leading-relaxed text-slate-400 [&_strong]:font-semibold [&_strong]:text-white">
        <!-- Content is static and authored in data/resume.ts -->
        <p v-for="(paragraph, i) in about" :key="i" v-html="paragraph" />
      </div>

      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div
            v-for="(stat, i) in stats"
            :key="stat.label"
            v-reveal="i * 80"
            class="card p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-400/40"
          >
            <p class="text-gradient text-4xl font-extrabold">
              <CountUp :to="stat.value" />{{ stat.suffix }}
            </p>
            <p class="mt-1 text-sm text-slate-400">{{ stat.label }}</p>
          </div>
        </div>

        <div v-reveal="320" class="card flex items-start gap-4 p-5">
          <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-400/10 text-sky-400">
            <AppIcon name="award" class="size-5" />
          </span>
          <div>
            <p class="font-mono text-xs text-slate-500">{{ education.period }}</p>
            <p class="font-semibold text-white">{{ education.degree }}</p>
            <p class="text-sm text-sky-400">{{ education.school }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
