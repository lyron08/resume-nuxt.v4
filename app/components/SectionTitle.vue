<script setup lang="ts">
defineProps<{ index: string; title: string }>()
</script>

<template>
  <h2 v-reveal class="mb-12 flex items-center gap-4 text-2xl font-bold text-white sm:text-3xl">
    <span class="font-mono text-lg font-normal text-sky-400">{{ index }}.</span>
    {{ title }}
    <span class="h-px max-w-xs flex-1 bg-white/10" />
  </h2>
</template>
