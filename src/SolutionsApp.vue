<script setup lang="ts">
import SiteHeader from '@/components/site/SiteHeader.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import SolutionsPageHero from '@/components/solutions/SolutionsPageHero.vue'
import NetworkCoreSection from '@/components/solutions/NetworkCoreSection.vue'
import CybersecuritySection from '@/components/solutions/CybersecuritySection.vue'
import CommunicationsSection from '@/components/solutions/CommunicationsSection.vue'
import ConsultancySection from '@/components/solutions/ConsultancySection.vue'
import SectorArchitecturesSection from '@/components/solutions/SectorArchitecturesSection.vue'
import SolutionsClosingSection from '@/components/solutions/SolutionsClosingSection.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a class="sr-only rounded-md bg-background px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" class="flex flex-1 flex-col">
      <SolutionsPageHero />
      <NetworkCoreSection />
      <CybersecuritySection />
      <CommunicationsSection />
      <ConsultancySection />
      <SectorArchitecturesSection />
      <SolutionsClosingSection />
    </main>
    <SiteFooter />
  </div>
</template>
