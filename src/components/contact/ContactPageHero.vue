<script setup lang="ts">
import { BadgeCheck, Clock3, Headset, Network } from '@lucide/vue'

const supportSignals = [
  {
    icon: Clock3,
    label: 'Enterprise SLA',
    value: '< 2 Business Hours',
    description: 'Rapid technical triage & initial consultation assignment',
  },
  {
    icon: Network,
    label: 'Yangon Central NOC',
    value: '24/7 Field Support',
    description: 'Continuous monitoring & emergency hardware dispatch',
  },
  {
    icon: BadgeCheck,
    label: 'Accreditation',
    value: 'ISO / SOC2 / CIS',
    description: 'Certified confidentiality & sovereign data sovereignty',
  },
  {
    icon: Headset,
    label: 'Engagement',
    value: 'Multi-Channel Access',
    description: 'Direct phone hotline, email & on-site consultation',
  },
]
</script>

<template>
  <section aria-labelledby="contact-page-title" class="relative overflow-hidden bg-[#fcfdff] py-20 sm:py-24 lg:py-28">
    <span class="pointer-events-none absolute left-[46%] top-[48%] hidden h-14 w-24 rounded-full bg-[#e9eef7] lg:block" aria-hidden="true"></span>
    <div class="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <p class="inline-flex max-w-full items-center gap-2 bg-[#eaf1ff] px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#225a91]"><span class="size-1.5 shrink-0 rounded-full bg-[#71cde4]" aria-hidden="true"></span>Contact CyNetX / Enterprise Technology Engagement</p>
      <h1 id="contact-page-title" class="mt-8 max-w-[1060px] text-[clamp(2.7rem,4.7vw,4.65rem)] font-bold leading-[1.04] tracking-[-0.05em] text-[#0c2d55]">Let's Talk About Your Technology Requirements</h1>
      <p class="mt-5 max-w-[890px] text-[15px] leading-[1.65] text-[#485668] sm:text-[16px] lg:text-[17px]">Contact CyNetX to discuss your IT infrastructure, cybersecurity, unified communications, enterprise technology, or specialized deployment requirements with senior engineers and enterprise systems architects.</p>

      <div class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        <article v-for="signal in supportSignals" :key="signal.label" class="min-w-0 bg-[#eef3ff] px-5 py-5 sm:px-6">
          <p class="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4f6583]"><component :is="signal.icon" class="size-4 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />{{ signal.label }}</p>
          <h2 class="mt-2 text-[20px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#15345d]">{{ signal.value }}</h2>
          <p class="mt-2 text-[12px] leading-[1.5] text-[#566579] sm:text-[13px]">{{ signal.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
