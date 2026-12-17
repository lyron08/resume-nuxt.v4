<script setup lang="ts">
import { expertise } from '~/data/resume'
</script>

<template>
  <section id="expertise" class="mx-auto max-w-6xl px-6 py-24 sm:py-28">
    <SectionTitle index="02" title="What I Do" />

    <div class="grid gap-5 sm:grid-cols-2">
      <article
        v-for="(item, i) in expertise"
        :key="item.title"
        v-reveal="(i % 2) * 100"
        class="card group relative overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40"
      >
        <div class="absolute -top-20 -right-20 size-40 rounded-full bg-gradient-brand opacity-0 blur-3xl transition duration-500 group-hover:opacity-20" />
        <span class="mb-5 grid size-12 place-items-center rounded-xl bg-gradient-brand text-ink">
          <AppIcon :name="item.icon" class="size-6" />
        </span>
        <h3 class="mb-2 text-lg font-semibold text-white">{{ item.title }}</h3>
        <p class="leading-relaxed text-slate-400">{{ item.text }}</p>
      </article>
    </div>
  </section>
</template>
