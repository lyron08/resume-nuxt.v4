<script setup lang="ts">
import { profile } from '~/data/resume'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-white/5 px-6 py-8 text-center text-sm text-slate-500">
    <p>
      Designed &amp; built by {{ profile.shortName }} with
      <span class="text-emerald-400">Nuxt</span> &amp; <span class="text-sky-400">Tailwind CSS</span>
      · © {{ year }}
    </p>
  </footer>
</template>
