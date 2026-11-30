<script setup lang="ts">
import { Globe2, Mail, MapPin, Phone, Zap } from '@lucide/vue'
import { site } from '@/config/site'

const contactItems = [
  { label: 'Direct Phone', value: site.contact.phone, href: site.contact.phoneHref, icon: Phone },
  { label: 'Official Email', value: site.contact.email, href: `mailto:${site.contact.email}`, icon: Mail },
  { label: 'Headquarters', value: site.contact.headquarters, href: undefined, icon: MapPin },
  { label: 'Enterprise Portal', value: site.contact.portal, href: site.contact.portalHref, icon: Globe2 },
]
</script>

<template>
  <section id="contact" aria-labelledby="contact-title" class="scroll-mt-20">
    <div class="bg-[linear-gradient(115deg,#072a57,#0b376c_55%,#082d59)] px-5 py-16 text-center text-white sm:px-8 sm:py-20 lg:py-16">
      <div class="mx-auto max-w-[900px]">
        <p class="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9ee9f8]">Building for Sustained Excellence</p>
        <h2 id="contact-title" class="mx-auto mt-3 max-w-[850px] text-[clamp(2.15rem,4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.05em] text-balance">Building Reliable Technology for the Future</h2>
        <p class="mx-auto mt-5 max-w-[800px] text-[16px] leading-[1.7] text-[#c1d1e6]">Modern organizations require more than technology products alone. They need a reliable partner for enterprise networking, cybersecurity, communications and resilient infrastructure.</p>
        <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/contact/#contact-inquiry" class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-[#a7f3ff] px-6 py-3 text-[13px] font-semibold text-[#092f58] transition-colors hover:bg-[#c8f8ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto">
            <Zap class="size-4" aria-hidden="true" /> Request a Consultation
          </a>
          <a href="/contact/" class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-[#204979] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#2b5a8d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto">
            <Mail class="size-4" aria-hidden="true" /> Contact CyNetX
          </a>
        </div>
      </div>
    </div>

    <div class="bg-white">
      <div class="mx-auto grid w-full max-w-[1360px] gap-x-5 gap-y-5 px-5 py-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10 lg:py-6">
        <div v-for="item in contactItems" :key="item.label" class="flex min-w-0 items-center gap-3">
          <span class="flex size-9 shrink-0 items-center justify-center bg-[#edf3ff] text-[#1764a5]"><component :is="item.icon" class="size-4" :stroke-width="1.8" aria-hidden="true" /></span>
          <div class="min-w-0">
            <p class="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#5a6a80]">{{ item.label }}</p>
            <a v-if="item.href" :href="item.href" class="inline-flex max-w-full items-center gap-1 truncate text-[12px] font-semibold text-[#17365f] hover:text-[#1764a5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]">{{ item.value }}</a>
            <p v-else class="truncate text-[12px] font-semibold text-[#17365f]">{{ item.value }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
