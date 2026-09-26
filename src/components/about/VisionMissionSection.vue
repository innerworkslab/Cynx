<script setup lang="ts">
import { Archive, CircleCheck, Eye, Flag, LockKeyhole, Network, Sparkles } from '@lucide/vue'

const pillars = [
  {
    title: 'Premium IT Consultancy',
    description: 'Deliver precise technological strategies and expert advice aligned with specific business requirements.',
    icon: Sparkles,
  },
  {
    title: 'Robust Engineering Infrastructure Design',
    description: 'Design and build stable, high-performance Network Core infrastructures that support critical business operations.',
    icon: Network,
  },
  {
    title: 'Advanced Cybersecurity Solutions',
    description: 'Deploy modern security systems that protect corporate data and networks against cyber threats.',
    icon: LockKeyhole,
  },
  {
    title: 'Reliable Equipment Supply',
    description: 'Provide dependable access to durable, industry-standard IT and networking hardware.',
    icon: Archive,
  },
]
</script>

<template>
  <section aria-label="Our vision, mission and core pillars" class="bg-[#f3f6ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="grid gap-5 md:grid-cols-2 lg:gap-6">
        <article class="flex min-w-0 flex-col bg-[#0c2d55] px-7 py-7 text-white shadow-[0_8px_22px_rgba(12,45,85,0.11)] sm:min-h-[310px] sm:px-9 sm:py-9">
          <div class="flex items-center justify-between gap-3">
            <p class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8de2e4]">Our Vision</p>
            <Eye class="size-5 shrink-0 text-[#9ce9ec]" :stroke-width="1.8" aria-hidden="true" />
          </div>
          <h2 class="mt-4 max-w-[490px] text-[clamp(1.55rem,2.4vw,2.4rem)] leading-[1.12] font-semibold tracking-[-0.04em]">Leading Through Reliable Technology</h2>
          <p class="mt-3 max-w-[570px] text-[13px] leading-[1.6] text-[#b8c9dc] sm:text-[14px]">To lead the nation in the IT Infrastructure and Cybersecurity sectors, establishing ourselves as the most reliable and Trusted Technology Partner for businesses.</p>
          <p class="mt-5 self-start bg-[#194574] px-2 py-1.5 font-mono text-[9px] leading-[1.4] font-semibold tracking-[0.05em] text-[#a9e7e9] sm:mt-auto sm:text-[10px]">National Technology Leadership &amp; Enterprise Excellence</p>
        </article>

        <article class="flex min-w-0 flex-col bg-white px-7 py-7 text-[#15345d] shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:min-h-[310px] sm:px-9 sm:py-9">
          <div class="flex items-center justify-between gap-3">
            <p class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#225a91]">Our Mission</p>
            <Flag class="size-5 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
          </div>
          <h2 class="mt-4 max-w-[490px] text-[clamp(1.55rem,2.4vw,2.4rem)] leading-[1.12] font-semibold tracking-[-0.04em]">Accelerating Secure Digital Transformation</h2>
          <p class="mt-3 max-w-[570px] text-[13px] leading-[1.6] text-[#566579] sm:text-[14px]">To securely and seamlessly accelerate the digital transformation and success of our partner businesses.</p>
          <p class="mt-5 inline-flex items-center gap-1.5 self-start font-mono text-[9px] leading-[1.4] font-semibold tracking-[0.05em] text-[#17609a] sm:mt-auto sm:text-[10px]"><CircleCheck class="size-3 shrink-0" aria-hidden="true" />Committed to Sovereign Digital Modernization</p>
        </article>
      </div>

      <div class="mt-10">
        <h2 class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Core Mission Pillars</h2>
        <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <article v-for="pillar in pillars" :key="pillar.title" class="min-w-0 bg-white px-5 py-5 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:min-h-[230px] sm:px-6 sm:py-6">
            <span class="flex size-9 items-center justify-center bg-[#eef3ff] text-[#1764a5]"><component :is="pillar.icon" class="size-4" :stroke-width="1.8" aria-hidden="true" /></span>
            <h3 class="mt-4 text-[18px] leading-[1.16] font-semibold tracking-[-0.03em] text-[#15345d]">{{ pillar.title }}</h3>
            <p class="mt-3 text-[12px] leading-[1.55] text-[#566579] sm:text-[13px]">{{ pillar.description }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
