<script setup lang="ts">
import { profile } from '~/data/resume'

const description = `${profile.shortName} — ${profile.title} specializing in Laravel, PHP, Vue.js, Nuxt.js and Java.`

useSeoMeta({
  title: `${profile.shortName} — ${profile.title}`,
  description,
  ogTitle: `${profile.shortName} — ${profile.title}`,
  ogDescription: description,
  ogType: 'website',
  twitterCard: 'summary',
})
</script>

<template>
  <div class="relative min-h-screen overflow-x-clip">
    <BackgroundDecor />
    <SiteNav />
    <main>
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>
