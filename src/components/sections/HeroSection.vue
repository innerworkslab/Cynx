<script setup lang="ts">
import { ArrowRight, CalendarDays } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'
import TelemetryPanel from './TelemetryPanel.vue'

const proofPoints = [
  { value: '99.99%', label: 'Core Availability' },
  { value: 'ZERO-TRUST', label: 'Security Models' },
  { value: 'TIER-3', label: 'Network Topology' },
  { value: '24/7 SOC', label: 'Active Defense' },
]
</script>

<template>
  <section id="home" aria-labelledby="hero-title" class="relative flex flex-1 overflow-hidden bg-[#f4f7ff]">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true" style="background: radial-gradient(circle at 47% 90%, rgba(216,239,255,.75), transparent 35%), radial-gradient(circle at 87% 32%, rgba(231,237,255,.8), transparent 39%);"></div>
    <div class="relative mx-auto grid w-full max-w-[1440px] min-w-0 grid-cols-[minmax(0,1fr)] gap-12 px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:grid-cols-[minmax(0,1.27fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12 lg:px-12 lg:pb-28 lg:pt-24 xl:gap-20">
      <div class="min-w-0">
        <div class="mb-5 inline-flex max-w-full items-center gap-2 border-l-2 border-[#4bbbd8] bg-[#e5efff] px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.17em] text-[#204d7b] sm:text-[10px]">
          <span class="size-1 shrink-0 rounded-full bg-[#42b9c3]"></span>
          <span>Enterprise IT Infrastructure &amp; Cybersecurity</span>
        </div>

        <h1 id="hero-title" class="max-w-[720px] text-[clamp(2.55rem,4.6vw,3.5rem)] leading-[1.1] font-bold tracking-[-0.055em] text-[#17365f] text-balance">
          <span class="lg:block">Your Trusted Technology </span><span class="lg:block">Partner for IT </span><span class="lg:block">Infrastructure &amp; </span><span class="lg:block">Cybersecurity</span>
        </h1>

        <p class="mt-6 max-w-[650px] text-[15px] leading-[1.72] text-[#3b4b60] sm:text-[16px] lg:text-[17px]">
          CyNetX Co., Ltd. provides comprehensive, high-standard Information Technology and Cybersecurity solutions for businesses and organizations. We build robust, secure IT infrastructure and help organizations seamlessly execute their digital transformation using modern technologies.
        </p>

        <div class="mt-7 flex flex-wrap gap-3">
          <Button as-child class="h-11 rounded-[2px] bg-[#123d75] px-5 text-[12px] font-semibold text-white shadow-none hover:bg-[#0b2c57]">
            <a href="#solutions">Explore Our Solutions <ArrowRight class="size-3.5" aria-hidden="true" /></a>
          </Button>
          <Button as-child variant="outline" class="h-11 rounded-[2px] border-[#b9cce4] bg-white px-5 text-[12px] font-semibold text-[#123d75] shadow-none hover:bg-[#eaf1ff]">
            <a :href="'mailto:' + site.contact.email + '?subject=Consultation%20request'"><CalendarDays class="size-3.5" aria-hidden="true" /> Request a Consultation</a>
          </Button>
        </div>

        <dl class="mt-14 grid max-w-[690px] grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-5">
          <div v-for="point in proofPoints" :key="point.value" class="border-l border-[#b9d1ec] pl-3 first:border-l-0 first:pl-0 sm:border-l-0 sm:pl-0">
            <dt class="font-mono text-[11px] font-bold tracking-[0.09em] text-[#244d80]">{{ point.value }}</dt>
            <dd class="mt-1 text-[10px] leading-4 text-[#536985] sm:text-[11px]">{{ point.label }}</dd>
          </div>
        </dl>
      </div>

      <div class="w-full max-w-[580px] min-w-0 justify-self-center lg:justify-self-end">
        <TelemetryPanel />
      </div>
    </div>
  </section>
</template>
