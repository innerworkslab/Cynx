<script setup lang="ts">
import SiteHeader from '@/components/site/SiteHeader.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import ProductsPageHero from '@/components/products/ProductsPageHero.vue'
import ServersStorageSection from '@/components/products/ServersStorageSection.vue'
import NetworkingProductsSection from '@/components/products/NetworkingProductsSection.vue'
import SecurityAppliancesSection from '@/components/products/SecurityAppliancesSection.vue'
import TelephonyEquipmentSection from '@/components/products/TelephonyEquipmentSection.vue'
import InfrastructureProductsSection from '@/components/products/InfrastructureProductsSection.vue'
import TechnologyEcosystemSection from '@/components/products/TechnologyEcosystemSection.vue'
import ProductsClosingSection from '@/components/products/ProductsClosingSection.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a class="sr-only rounded-md bg-background px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" class="flex flex-1 flex-col">
      <ProductsPageHero />
      <ServersStorageSection />
      <NetworkingProductsSection />
      <SecurityAppliancesSection />
      <TelephonyEquipmentSection />
      <InfrastructureProductsSection />
      <TechnologyEcosystemSection />
      <ProductsClosingSection />
    </main>
    <SiteFooter />
  </div>
</template>
