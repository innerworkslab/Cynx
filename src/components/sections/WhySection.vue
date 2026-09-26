<script setup lang="ts">
import { BadgeCheck, ContactRound, Handshake, Lightbulb, Shield } from '@lucide/vue'

const pillars = [
  {
    title: 'Commitment to Quality',
    description: 'Uncompromising quality and international industry standards across all network infrastructures, equipment, and configuration routines.',
    icon: BadgeCheck,
  },
  {
    title: 'Trust & Security',
    description: 'Cybersecurity is treated not as an add-on, but as a critical core foundation layer protecting enterprise intellectual property and data.',
    icon: Shield,
  },
  {
    title: 'Customer Centricity',
    description: 'Tailored technology architectures explicitly customized for your organizational workflows rather than forced generic templates.',
    icon: ContactRound,
  },
  {
    title: 'Continuous Innovation',
    description: 'Continually evaluating emerging networking protocols, high-speed telemetry, and cybersecurity paradigms to safeguard the future.',
    icon: Lightbulb,
  },
  {
    title: 'Professional Integrity',
    description: 'Absolute transparency, complete project accountability, strict professional ethics and dependable post-installation support.',
    icon: Handshake,
  },
]
</script>

<template>
  <section id="why-cynetx" aria-labelledby="why-title" class="bg-white py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="mx-auto max-w-[820px] text-center">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.19em] text-[#225a91]">Why CyNetX</p>
        <h2 id="why-title" class="mt-3 text-[clamp(2rem,3.2vw,3rem)] leading-[1.08] font-bold tracking-[-0.05em] text-[#17365f] text-balance">
          <span class="sm:block">A Technology Partner You Can Rely </span><span class="sm:block">On</span>
        </h2>
        <p class="mx-auto mt-5 max-w-[700px] text-[14px] leading-[1.55] text-[#5b6574] sm:text-[15px]">Engineering precision, operational integrity, and verified field performance distinguish our integration lifecycle.</p>
      </div>

      <div class="mt-11 grid gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 xl:mt-12 xl:grid-cols-5 xl:gap-5">
        <article v-for="(pillar, index) in pillars" :key="pillar.title" class="flex min-h-[285px] min-w-0 flex-col rounded-[3px] bg-[#f1f4ff] px-5 py-6 sm:px-6 sm:py-7">
          <component :is="pillar.icon" class="size-7 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
          <h3 class="mt-5 max-w-[155px] text-[18px] leading-[1.15] font-semibold tracking-[-0.035em] text-[#15345d] sm:text-[19px]">{{ pillar.title }}</h3>
          <p class="mt-3 text-[13px] leading-[1.55] text-[#4f5d70] sm:text-[14px]">{{ pillar.description }}</p>
          <p class="mt-auto pt-6 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#245c9b]">Pillar {{ String(index + 1).padStart(2, '0') }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
