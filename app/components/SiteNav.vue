<script setup lang="ts">
import { profile } from '~/data/resume'

const links = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
]

const open = ref(false)
const scrolled = ref(false)
const active = ref('')
let observer: IntersectionObserver | undefined

const onScroll = () => (scrolled.value = window.scrollY > 20)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) active.value = `#${entry.target.id}`
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  document.querySelectorAll('main section[id]').forEach((s) => observer!.observe(s))
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})

watch(open, (v) => (document.body.style.overflow = v ? 'hidden' : ''))
</script>

<template>
  <header
    :class="[
      'fixed inset-x-0 top-0 z-50 border-b transition-all duration-300',
      scrolled ? 'border-white/10 bg-ink/80 py-3 backdrop-blur-lg' : 'border-transparent py-5',
    ]"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6">
      <a href="#top" class="text-xl font-extrabold tracking-wide text-white" aria-label="Back to top">
        <span class="font-mono text-sky-400">&lt;</span>{{ profile.initials }}<span class="font-mono text-sky-400">/&gt;</span>
      </a>

      <!-- Desktop -->
      <nav class="hidden md:block" aria-label="Primary">
        <ul class="flex items-center gap-8">
          <li v-for="link in links" :key="link.href">
            <a
              :href="link.href"
              :class="[
                'text-sm font-medium transition-colors hover:text-sky-400',
                active === link.href ? 'text-sky-400' : 'text-slate-400',
              ]"
            >{{ link.label }}</a>
          </li>
          <li>
            <a
              href="#contact"
              class="rounded-lg bg-gradient-brand px-4 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-500/25"
            >Contact</a>
          </li>
        </ul>
      </nav>

      <!-- Mobile toggle -->
      <button
        class="relative z-50 flex size-10 flex-col items-center justify-center gap-1.5 md:hidden"
        :aria-expanded="open"
        aria-label="Toggle menu"
        @click="open = !open"
      >
        <span :class="['h-0.5 w-6 bg-slate-200 transition', open && 'translate-y-2 rotate-45']" />
        <span :class="['h-0.5 w-6 bg-slate-200 transition', open && 'opacity-0']" />
        <span :class="['h-0.5 w-6 bg-slate-200 transition', open && '-translate-y-2 -rotate-45']" />
      </button>
    </div>

    <!-- Mobile drawer -->
    <Transition
      enter-from-class="translate-x-full"
      leave-to-class="translate-x-full"
      enter-active-class="transition duration-300"
      leave-active-class="transition duration-300"
    >
      <nav
        v-if="open"
        class="fixed inset-y-0 right-0 z-40 flex h-dvh w-3/4 max-w-xs flex-col justify-center gap-8 border-l border-white/10 bg-surface/95 px-10 backdrop-blur-xl md:hidden"
        aria-label="Mobile"
      >
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-lg font-medium text-slate-300 hover:text-sky-400"
          @click="open = false"
        >{{ link.label }}</a>
        <a
          href="#contact"
          class="rounded-lg bg-gradient-brand px-5 py-3 text-center font-semibold text-ink"
          @click="open = false"
        >Contact</a>
      </nav>
    </Transition>
  </header>
</template>
