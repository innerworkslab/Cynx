<script setup lang="ts">
import SiteHeader from '@/components/site/SiteHeader.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import SolutionsSection from '@/components/sections/SolutionsSection.vue'
import PartnersSection from '@/components/sections/PartnersSection.vue'
import IndustriesSection from '@/components/sections/IndustriesSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a class="sr-only rounded-md bg-background px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" class="flex flex-1 flex-col">
      <HeroSection />
      <SolutionsSection />
      <PartnersSection />
      <IndustriesSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>
