<script setup lang="ts">
import { CalendarDays } from '@lucide/vue'

const proofPoints = [
  { value: '99.99%', label: 'Core Availability' },
  { value: 'ZERO-TRUST', label: 'Security Models' },
  { value: 'TIER-3', label: 'Network Topology' },
  { value: '24/7 SOC', label: 'Active Defense' },
]
</script>

<template>
  <section id="home" aria-labelledby="hero-title" class="relative overflow-hidden bg-[#edf2ff]">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true" style="background:radial-gradient(circle at 74% 72%,rgba(215,246,255,.78),transparent 30%),radial-gradient(circle at 97% 14%,rgba(209,220,246,.8),transparent 31%);"></div>
    <div class="relative grid items-center gap-12 pb-20 pt-20 sm:pb-24 sm:pt-24 lg:min-h-[740px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-8 lg:py-20 xl:min-h-[800px] site-container">
      <div class="hero-enter min-w-0">
        <p class="mb-5 inline-flex max-w-full items-center gap-2 bg-[#e2eafc] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#2b5e9e] sm:text-[11px]">
          <span class="size-1.5 shrink-0 rounded-full bg-[#50add7]" aria-hidden="true"></span>
          Enterprise IT Infrastructure &amp; Cybersecurity
        </p>

        <h1 id="hero-title" class="max-w-[740px] text-[clamp(2.65rem,4vw,3.6rem)] leading-[1.04] font-bold tracking-[-0.055em] text-[#163e75] text-balance">
          Your Trusted Technology<br class="hidden xl:block" /> Partner for IT<br class="hidden xl:block" /> Infrastructure &amp;<br class="hidden xl:block" /> Cybersecurity
        </h1>

        <p class="mt-6 max-w-[660px] text-[16px] leading-[1.7] text-[#415066] sm:text-[17px]">
          CyNetX Co., Ltd. provides comprehensive, high-standard Information Technology and Cybersecurity solutions for businesses and organizations. We build robust, secure IT infrastructure and help organizations seamlessly execute their digital transformation using modern technologies.
        </p>

        <div class="mt-7 flex flex-wrap gap-3">
          <a href="#solutions" class="inline-flex min-h-11 items-center justify-center rounded-[2px] bg-[#123d75] px-5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#0b2e59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]">Explore Our Solutions</a>
          <a href="/contact/#contact-inquiry" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] border border-[#c5d3e9] bg-white px-5 text-[13px] font-semibold text-[#123d75] transition-colors duration-200 hover:bg-[#f5f8ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]">
            <CalendarDays class="size-4" aria-hidden="true" /> Request a Consultation
          </a>
        </div>

        <dl class="mt-14 grid max-w-[680px] grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4 sm:gap-6 lg:mt-16">
          <div v-for="point in proofPoints" :key="point.value">
            <dt class="font-mono text-[11px] font-bold tracking-[0.1em] text-[#225a9d]">{{ point.value }}</dt>
            <dd class="mt-1 text-[12px] leading-4 text-[#53657e]">{{ point.label }}</dd>
          </div>
        </dl>
      </div>

      <div class="hero-mark flex min-w-0 items-center justify-center pb-2 lg:justify-end">
        <img src="/images/logo.png" alt="CyNetX" class="h-auto w-full max-w-[660px] object-contain" width="1060" height="648" fetchpriority="high" />
      </div>
    </div>
  </section>
</template>
