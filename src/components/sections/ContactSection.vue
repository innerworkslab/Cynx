<script setup lang="ts">
import { ArrowUpRight, Globe2, Mail, MapPin, Phone, Zap } from '@lucide/vue'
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
    <div class="bg-[#0d315f] px-5 py-20 text-center text-white sm:px-8 sm:py-24 lg:py-28">
      <div class="mx-auto max-w-[1050px]">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#9ee9f8]">Building for Sustained Excellence</p>
        <h2 id="contact-title" class="mx-auto mt-3 max-w-[1050px] text-[clamp(2.1rem,4.4vw,4.3rem)] leading-[1.07] font-bold tracking-[-0.045em]">Building Reliable Technology for the Future</h2>
        <p class="mx-auto mt-5 max-w-[760px] text-[14px] leading-[1.7] text-[#b9c9de] sm:text-[16px]">Modern organizations require more than technology products alone. They require a reliable technology partner capable of integrating enterprise networking, cybersecurity, communications and infrastructure into secure and resilient technology environments. CyNetX combines engineering expertise, enterprise technology and professional services to support organizations through their technology transformation.</p>
        <div class="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a :href="`mailto:${site.contact.email}?subject=Consultation%20request`" class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-[#a7f3ff] px-6 py-3 text-[13px] font-semibold text-[#092f58] transition-colors hover:bg-[#c8f8ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto">
            <Zap class="size-4" aria-hidden="true" /> Request a Consultation
          </a>
          <a :href="`mailto:${site.contact.email}`" class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-[#204979] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#2b5a8d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto">
            <Mail class="size-4" aria-hidden="true" /> Contact CyNetX
          </a>
        </div>
      </div>
    </div>

    <div class="bg-white">
      <div class="mx-auto grid w-full max-w-[1440px] gap-x-5 gap-y-5 px-5 py-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12 lg:py-7">
        <div v-for="item in contactItems" :key="item.label" class="flex min-w-0 items-center gap-3">
          <span class="flex size-9 shrink-0 items-center justify-center bg-[#edf3ff] text-[#1764a5]"><component :is="item.icon" class="size-4" :stroke-width="1.8" aria-hidden="true" /></span>
          <div class="min-w-0">
            <p class="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#5a6a80]">{{ item.label }}</p>
            <a v-if="item.href" :href="item.href" class="inline-flex max-w-full items-center gap-1 truncate text-[12px] font-semibold text-[#17365f] hover:text-[#1764a5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]">{{ item.value }}<ArrowUpRight v-if="item.label === 'Enterprise Portal'" class="size-3 shrink-0" aria-hidden="true" /></a>
            <p v-else class="truncate text-[12px] font-semibold text-[#17365f]">{{ item.value }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
