<script setup lang="ts">
import { Cable, Database, Headset, Lightbulb, Network, PhoneCall, ShieldCheck, Wrench } from '@lucide/vue'

const capabilities = [
  {
    stage: 'Discovery',
    title: 'Consultancy',
    description: 'Strategic roadmap, technical audits, lifecycle architecture.',
    icon: Lightbulb,
  },
  {
    stage: 'Logic',
    title: 'Engineering',
    description: 'Core & access logic, optical distribution, resilient routing.',
    icon: Network,
  },
  {
    stage: 'Physical',
    title: 'Infrastructure',
    description: 'High-density cabling, server room ergonomics, carrier-grade FTTH.',
    icon: Cable,
  },
  {
    stage: 'Defense',
    title: 'Cybersecurity',
    description: 'FortiGate NGFW, intrusion defense, Zero-Trust compliance.',
    icon: ShieldCheck,
  },
  {
    stage: 'Telephony',
    title: 'Unified Communications',
    description: 'IP-PBX, VoIP infrastructure, contact center telephony.',
    icon: PhoneCall,
  },
  {
    stage: 'Compute',
    title: 'Enterprise Technology',
    description: 'High-throughput switches, server virtualization, SAN storage.',
    icon: Database,
  },
  {
    stage: 'Deploy',
    title: 'Implementation',
    description: 'Certified on-site deployment, technical surveys, integration.',
    icon: Wrench,
  },
  {
    stage: 'Care',
    title: 'Technical Support',
    description: 'Preventative monitoring, 24/7 SLA responsiveness, post-sales care.',
    icon: Headset,
  },
]
</script>

<template>
  <section aria-labelledby="about-solutions-title" class="bg-[#eef3ff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="max-w-[800px]">
        <p class="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#225a91]">Enterprise Solutions Architecture</p>
        <h2 id="about-solutions-title" class="mt-2 text-[clamp(2rem,3.1vw,3rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">Built to Support Modern Organizations</h2>
        <p class="mt-3 max-w-[760px] text-[16px] leading-[1.6] text-[#485668]">End-to-end technical lifecycle coverage designed to architect, implement, defend, and sustain mission-critical operations.</p>
      </div>

      <ol class="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <li v-for="(capability, index) in capabilities" :key="capability.title" class="service-card flex min-w-0 flex-col bg-white px-5 py-5 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:min-h-[170px] sm:px-6 sm:py-6">
          <div class="flex items-center justify-between gap-3 text-[#17609a]">
            <span class="font-mono text-[10px] font-bold uppercase tracking-[0.1em]">#{{ index + 1 }} / {{ capability.stage }}</span>
            <component :is="capability.icon" class="size-4 shrink-0 text-[#17365f]" :stroke-width="1.8" aria-hidden="true" />
          </div>
          <h3 class="mt-4 text-[18px] leading-[1.16] font-semibold tracking-[-0.03em] text-[#15345d]">{{ capability.title }}</h3>
          <p class="mt-2 text-[14px] leading-[1.5] text-[#566579]">{{ capability.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
