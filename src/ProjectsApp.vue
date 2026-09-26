<script setup lang="ts">
import SiteHeader from '@/components/site/SiteHeader.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import ProjectsPageHero from '@/components/projects/ProjectsPageHero.vue'
import CoreNetworkProjectSection from '@/components/projects/CoreNetworkProjectSection.vue'
import CallCenterProjectSection from '@/components/projects/CallCenterProjectSection.vue'
import GovernmentProjectSection from '@/components/projects/GovernmentProjectSection.vue'
import SpecializedSectorsSection from '@/components/projects/SpecializedSectorsSection.vue'
import ProjectsPartnersSection from '@/components/projects/ProjectsPartnersSection.vue'
import ProjectsClientsSection from '@/components/projects/ProjectsClientsSection.vue'
import ProjectsClosingSection from '@/components/projects/ProjectsClosingSection.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a class="sr-only rounded-md bg-background px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" class="flex flex-1 flex-col">
      <ProjectsPageHero />
      <CoreNetworkProjectSection />
      <CallCenterProjectSection />
      <GovernmentProjectSection />
      <SpecializedSectorsSection />
      <ProjectsPartnersSection />
      <ProjectsClientsSection />
      <ProjectsClosingSection />
    </main>
    <SiteFooter />
  </div>
</template>
