<script setup lang="ts">
import { profile, marquee } from '~/data/resume'

// Typing effect (client only; starts empty on both server & client to avoid hydration mismatch)
const typed = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  let phrase = 0
  let chars = 0
  let deleting = false
  const tick = () => {
    const word = profile.typedRoles[phrase]!
    typed.value = word.slice(0, chars)
    if (!deleting && chars < word.length) { chars++; timer = setTimeout(tick, 65) }
    else if (!deleting) { deleting = true; timer = setTimeout(tick, 1800) }
    else if (chars > 0) { chars--; timer = setTimeout(tick, 35) }
    else { deleting = false; phrase = (phrase + 1) % profile.typedRoles.length; timer = setTimeout(tick, 300) }
  }
  tick()
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section id="top" class="relative">
    <div class="mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-6 pt-28 pb-16 lg:grid-cols-[1.3fr_1fr]">
      <!-- Copy -->
      <div class="animate-fade-up">
        <p
          v-if="profile.available"
          class="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-400"
        >
          <span class="relative flex size-2">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span class="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Open to new opportunities
        </p>

        <p class="mb-2 font-mono text-sky-400">Hi, my name is</p>
        <h1 class="bg-gradient-to-b from-white to-slate-300 bg-clip-text text-4xl leading-[1.08] font-extrabold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
          {{ profile.name }}
        </h1>
        <p class="mt-3 mb-6 min-h-[1.4em] text-2xl font-bold text-slate-400 sm:text-3xl lg:text-4xl">
          <span class="sr-only">{{ profile.title }}. </span>
          <span aria-hidden="true">I build <span class="text-gradient">{{ typed }}</span><span class="ml-0.5 animate-blink font-normal text-sky-400">|</span></span>
        </p>
        <p class="max-w-xl text-lg leading-relaxed text-slate-400">{{ profile.tagline }}</p>

        <div class="mt-9 flex flex-wrap gap-4">
          <a
            href="#experience"
            class="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-500/25"
          >
            View my experience
            <AppIcon name="arrow-right" class="size-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            class="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-400"
          >Get in touch</a>
        </div>
      </div>

      <!-- Visual -->
      <div class="relative hidden flex-col items-center animate-fade-up [animation-delay:200ms] lg:flex">
        <div class="animate-float rounded-full bg-gradient-brand p-1 shadow-2xl shadow-sky-500/30">
          <img
            v-if="profile.photo"
            :src="profile.photo"
            :alt="profile.shortName"
            class="size-52 rounded-full bg-surface object-cover"
          >
          <div v-else class="grid size-52 place-items-center rounded-full bg-surface text-6xl font-extrabold text-sky-400">
            {{ profile.initials }}
          </div>
        </div>

        <div class="-mt-8 w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-surface/90 shadow-2xl shadow-black/60 backdrop-blur">
          <div class="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
            <span class="size-3 rounded-full bg-red-500" />
            <span class="size-3 rounded-full bg-amber-500" />
            <span class="size-3 rounded-full bg-emerald-500" />
            <span class="ml-auto font-mono text-xs text-slate-500">Developer.php</span>
          </div>
<pre class="overflow-x-auto px-5 py-4 font-mono text-[0.78rem] leading-relaxed text-slate-300"><code><span class="text-violet-400">final class</span> <span class="text-sky-400">Developer</span>
{
    <span class="text-violet-400">protected array</span> <span class="text-pink-400">$stack</span> = [
        <span class="text-emerald-300">'Laravel'</span>, <span class="text-emerald-300">'Vue'</span>, <span class="text-emerald-300">'Nuxt'</span>,
        <span class="text-emerald-300">'Java'</span>, <span class="text-emerald-300">'MySQL'</span>,
    ];

    <span class="text-violet-400">public function</span> <span class="text-sky-400">build</span>(): <span class="text-sky-400">Product</span>
    {
        <span class="text-violet-400">return</span> <span class="text-pink-400">$this</span>-&gt;<span class="text-sky-400">ship</span>(clean: <span class="text-amber-300">true</span>);
    }
}</code></pre>
        </div>
      </div>
    </div>

    <!-- Tech marquee -->
    <div class="relative border-y border-white/5 bg-white/[0.015] py-5 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
      <div class="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
        <span
          v-for="(tech, i) in [...marquee, ...marquee]"
          :key="i"
          class="font-mono text-sm whitespace-nowrap text-slate-500"
          :aria-hidden="i >= marquee.length"
        >
          <span class="text-sky-400/60">#</span>{{ tech }}
        </span>
      </div>
    </div>
  </section>
</template>
