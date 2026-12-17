<script setup lang="ts">
import { experience } from '~/data/resume'

const selected = ref(0)
const job = computed(() => experience[selected.value]!)
</script>

<template>
  <section id="experience" class="mx-auto max-w-6xl px-6 py-24 sm:py-28">
    <SectionTitle index="03" title="Where I've Worked" />

    <div v-reveal class="grid gap-8 md:grid-cols-[230px_1fr]">
      <!-- Tabs -->
      <div
        role="tablist"
        aria-label="Work experience"
        class="-mx-6 flex overflow-x-auto px-6 md:mx-0 md:flex-col md:overflow-visible md:px-0"
      >
        <button
          v-for="(item, i) in experience"
          :id="`tab-${i}`"
          :key="item.company"
          role="tab"
          :aria-selected="selected === i"
          :aria-controls="`panel-${i}`"
          :class="[
            'shrink-0 border-b-2 px-5 py-3 text-left font-mono text-sm whitespace-nowrap transition md:border-b-0 md:border-l-2',
            selected === i
              ? 'border-sky-400 bg-sky-400/[0.07] text-sky-400'
              : 'border-white/10 text-slate-500 hover:bg-white/[0.03] hover:text-slate-200',
          ]"
          @click="selected = i"
        >
          {{ item.company }}
        </button>
      </div>

      <!-- Panel -->
      <Transition
        mode="out-in"
        enter-from-class="opacity-0 translate-y-3"
        leave-to-class="opacity-0 -translate-y-3"
        enter-active-class="transition duration-300"
        leave-active-class="transition duration-200"
      >
        <article
          :id="`panel-${selected}`"
          :key="selected"
          role="tabpanel"
          :aria-labelledby="`tab-${selected}`"
          class="card p-6 sm:p-8"
        >
          <header class="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p class="mb-1 font-mono text-xs tracking-wider text-violet-400 uppercase">{{ job.category }}</p>
              <h3 class="text-xl font-bold text-white sm:text-2xl">
                {{ job.role }} <span class="text-sky-400">@ {{ job.company }}</span>
              </h3>
            </div>
            <span class="rounded-full border border-white/10 px-3 py-1 font-mono text-xs whitespace-nowrap text-slate-400">
              {{ job.period }}
            </span>
          </header>

          <p class="mb-6 leading-relaxed text-slate-300">{{ job.summary }}</p>

          <ul class="space-y-3">
            <li v-for="(h, i) in job.highlights" :key="i" class="relative pl-6 leading-relaxed text-slate-400">
              <span class="absolute top-0 left-0 text-sky-400">▹</span>
              <strong v-if="h.title" class="font-semibold text-slate-100">{{ h.title }}: </strong>{{ h.text }}
            </li>
          </ul>

          <div class="mt-7 flex flex-wrap gap-2">
            <span
              v-for="tech in job.stack"
              :key="tech"
              class="rounded-lg border border-sky-400/15 bg-sky-400/[0.08] px-3 py-1 font-mono text-xs text-sky-300"
            >{{ tech }}</span>
          </div>
        </article>
      </Transition>
    </div>
  </section>
</template>
