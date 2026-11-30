<script setup lang="ts">
import SiteHeader from '@/components/site/SiteHeader.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import ProjectsPageHero from '@/components/projects/ProjectsPageHero.vue'
import CoreNetworkProjectSection from '@/components/projects/CoreNetworkProjectSection.vue'
import CallCenterProjectSection from '@/components/projects/CallCenterProjectSection.vue'
import ProjectsPartnersSection from '@/components/projects/ProjectsPartnersSection.vue'
import ProjectsClientsSection from '@/components/projects/ProjectsClientsSection.vue'
import SolutionsClosingSection from '@/components/solutions/SolutionsClosingSection.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a class="sr-only rounded-md bg-background px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50" href="#main">Skip to content</a>
    <SiteHeader show-top-bar />
    <main id="main" class="flex flex-1 flex-col">
      <ProjectsPageHero />
      <CoreNetworkProjectSection />
      <CallCenterProjectSection />
      <ProjectsPartnersSection />
      <ProjectsClientsSection />
      <SolutionsClosingSection />
    </main>
    <SiteFooter />
  </div>
</template>
