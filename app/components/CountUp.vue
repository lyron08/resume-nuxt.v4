<script setup lang="ts">
const props = withDefaults(defineProps<{ to: number; duration?: number }>(), { duration: 1400 })

const el = ref<HTMLElement>()
// Render the final value on the server (good for SEO / no-JS), animate on the client.
const value = ref(props.to)

onMounted(() => {
  if (!el.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  value.value = 0
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min((now - start) / props.duration, 1)
        value.value = Math.round(props.to * (1 - Math.pow(1 - t, 3)))
        if (t < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    },
    { threshold: 0.4 },
  )
  observer.observe(el.value)
})
</script>

<template>
  <span ref="el">{{ value }}</span>
</template>
