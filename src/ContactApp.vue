<script setup lang="ts">
import SiteHeader from '@/components/site/SiteHeader.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import ContactPageHero from '@/components/contact/ContactPageHero.vue'
import ContactInquirySection from '@/components/contact/ContactInquirySection.vue'
import ContactOfficeSection from '@/components/contact/ContactOfficeSection.vue'
import ContactProtocolSection from '@/components/contact/ContactProtocolSection.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a class="sr-only rounded-md bg-background px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" class="flex flex-1 flex-col">
      <ContactPageHero />
      <ContactInquirySection />
      <ContactOfficeSection />
      <ContactProtocolSection />
    </main>
    <SiteFooter />
  </div>
</template>
