<script setup lang="ts">
import SiteHeader from '@/components/site/SiteHeader.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import AboutPageHero from '@/components/about/AboutPageHero.vue'
import TechnologyPartnerSection from '@/components/about/TechnologyPartnerSection.vue'
import JourneySection from '@/components/about/JourneySection.vue'
import VisionMissionSection from '@/components/about/VisionMissionSection.vue'
import ValuesSection from '@/components/about/ValuesSection.vue'
import AboutSolutionsSection from '@/components/about/AboutSolutionsSection.vue'
import AboutClosingSection from '@/components/about/AboutClosingSection.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a class="sr-only rounded-md bg-background px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" class="flex flex-1 flex-col">
      <AboutPageHero />
      <TechnologyPartnerSection />
      <JourneySection />
      <VisionMissionSection />
      <ValuesSection />
      <AboutSolutionsSection />
      <AboutClosingSection />
    </main>
    <SiteFooter />
  </div>
</template>
