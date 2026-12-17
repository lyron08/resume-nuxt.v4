<script setup lang="ts">
import { skillGroups, coreSkills, experience } from '~/data/resume'

// For each core skill, list the companies where it was used (derived from experience data)
const core = coreSkills.map((skill) => ({
  skill,
  usedAt: experience.filter((job) => job.stack.includes(skill)).map((job) => job.company),
}))
</script>

<template>
  <section id="skills" class="mx-auto max-w-6xl px-6 py-24 sm:py-28">
    <SectionTitle index="04" title="Skills & Tools" />

    <!-- Core stack, proven on the job -->
    <div v-reveal class="card mb-6 p-6 sm:p-8">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 class="text-lg font-semibold text-white">Core stack in production</h3>
          <p class="text-sm text-slate-400">Technologies I've used professionally, and where.</p>
        </div>
        <AppIcon name="briefcase" class="size-6 text-violet-400" />
      </div>
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in core"
          :key="item.skill"
          class="rounded-xl border border-white/5 bg-white/[0.02] p-4 transition hover:border-sky-400/30"
        >
          <p class="font-semibold text-white">{{ item.skill }}</p>
          <p class="mt-1 text-xs leading-relaxed text-slate-500">{{ item.usedAt.join(' · ') }}</p>
        </div>
      </div>
    </div>

    <!-- Skill groups -->
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="(group, i) in skillGroups"
        :key="group.title"
        v-reveal="i * 80"
        class="card p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40"
      >
        <span class="mb-4 grid size-11 place-items-center rounded-xl bg-violet-400/10 text-violet-300">
          <AppIcon :name="group.icon" class="size-5" />
        </span>
        <h3 class="mb-4 font-semibold text-white">{{ group.title }}</h3>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="skill in group.skills"
            :key="skill"
            class="rounded-md border border-violet-400/15 bg-violet-400/[0.07] px-2.5 py-1 font-mono text-[0.72rem] text-violet-200"
          >{{ skill }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
