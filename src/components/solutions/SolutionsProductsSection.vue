<script setup lang="ts">
import { Cable, Database, Headset, Lightbulb, Network, PhoneCall, ShieldCheck, Wrench } from '@lucide/vue'

const capabilities = [
  { stage: 'Discovery', title: 'Consultancy', description: 'Strategic roadmap, technical audits, lifecycle architecture.', icon: Lightbulb },
  { stage: 'Logic', title: 'Engineering', description: 'Core & access logic, optical distribution, resilient routing.', icon: Network },
  { stage: 'Physical', title: 'Infrastructure', description: 'High-density cabling, server room ergonomics, carrier-grade FTTH.', icon: Cable },
  { stage: 'Defense', title: 'Cybersecurity', description: 'FortiGate NGFW, intrusion defense, Zero-Trust compliance.', icon: ShieldCheck },
  { stage: 'Telephony', title: 'Unified Communications', description: 'IP-PBX, VoIP infrastructure, contact center telephony.', icon: PhoneCall },
  { stage: 'Compute', title: 'Enterprise Technology', description: 'High-throughput switches, server virtualization, SAN storage.', icon: Database },
  { stage: 'Deploy', title: 'Implementation', description: 'Certified on-site deployment, technical surveys, integration.', icon: Wrench },
  { stage: 'Care', title: 'Technical Support', description: 'Preventative monitoring, 24/7 SLA responsiveness, post-sales care.', icon: Headset },
]
</script>

<template>
  <section id="technology-products" aria-labelledby="technology-products-title" class="bg-[#eef3ff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="max-w-[790px]">
        <p class="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#225a91]">Enterprise Solutions Architecture</p>
        <h2 id="technology-products-title" class="mt-2 text-[clamp(2.1rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.05em] text-[#17365f]">Enterprise Technology Products</h2>
        <p class="mt-3 max-w-[760px] text-[16px] leading-[1.6] text-[#485668]">End-to-end technical lifecycle coverage designed to architect, implement, defend, and sustain mission-critical operations.</p>
      </div>

      <ol class="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <li v-for="(capability, index) in capabilities" :key="capability.title" class="info-tile flex min-w-0 flex-col bg-white px-5 py-5 shadow-[0_1px_3px_rgba(26,56,95,.035)] sm:min-h-[180px] sm:px-6 sm:py-6">
          <div class="flex items-center justify-between gap-3 text-[#17609a]">
            <span class="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">{{ String(index + 1).padStart(2, '0') }} / {{ capability.stage }}</span>
            <component :is="capability.icon" class="size-4 shrink-0 text-[#17365f]" :stroke-width="1.8" aria-hidden="true" />
          </div>
          <h3 class="mt-4 text-[19px] leading-[1.16] font-semibold tracking-[-0.03em] text-[#15345d]">{{ capability.title }}</h3>
          <p class="mt-2 text-[14px] leading-[1.5] text-[#566579]">{{ capability.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
