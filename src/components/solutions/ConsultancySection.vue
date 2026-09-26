<script setup lang="ts">
import { Building2, Lightbulb, Network, ScanSearch, Settings2, ShieldCheck } from '@lucide/vue'

const services = [
  {
    title: 'Technical Site Survey',
    description: 'Comprehensive on-premise environmental inspection, power supply load assessment, fiber routing pathways, and wireless RF propagation analysis.',
    icon: ScanSearch,
  },
  {
    title: 'Network Assessment',
    description: 'In-depth audit of current switching topology, broadcast domains, bandwidth bottlenecks, legacy equipment lifecycles, and security gaps.',
    icon: Network,
  },
  {
    title: 'Specialized Deployment',
    description: 'Turnkey installation, staging, and custom configuration of proprietary vertical software, mission systems, and database clustering backends.',
    icon: Settings2,
  },
  {
    title: 'Technology Advisory',
    description: 'Strategic technology roadmaps, vendor-neutral hardware recommendations, multi-year CAPEX/OPEX modeling, and system longevity strategies.',
    icon: Lightbulb,
  },
]
</script>

<template>
  <section id="consultancy" aria-labelledby="consultancy-title" class="bg-[#f8faff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[800px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Consulting Tier 04</p>
          <h2 id="consultancy-title" class="mt-3 max-w-[740px] text-[clamp(2rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">IT Consultancy &amp; Specialized Solutions</h2>
          <p class="mt-3 max-w-[760px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">CyNetX provides technical consultancy and specialized technology solutions designed around each organization's specific operating environment and compliance mandates.</p>
        </div>
        <span class="self-start bg-[#e9f0ff] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#315d91] sm:mb-1 sm:self-auto">Field Audit &amp; Integration</span>
      </div>

      <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <article v-for="service in services" :key="service.title" class="min-w-0 bg-white px-5 py-5 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:min-h-[225px] sm:px-6 sm:py-6">
          <component :is="service.icon" class="size-6 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
          <h3 class="mt-4 text-[19px] leading-[1.17] font-semibold tracking-[-0.03em] text-[#15345d]">{{ service.title }}</h3>
          <p class="mt-3 text-[12px] leading-[1.55] text-[#566579] sm:text-[13px]">{{ service.description }}</p>
        </article>
      </div>

      <aside aria-labelledby="healthcare-title" class="mt-6 grid gap-7 rounded-[4px] bg-gradient-to-r from-[#0c2d55] to-[#174577] px-6 py-7 text-white shadow-[0_7px_18px_rgba(12,45,85,0.1)] sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(230px,0.75fr)] lg:items-center lg:gap-10">
        <div>
          <p class="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em]"><span class="bg-[#174a63] px-2 py-1 text-[#9de6c6]">Verified Field Experience</span><span class="text-[#a8c2dd]">Healthcare Sector Deployment</span></p>
          <h3 id="healthcare-title" class="mt-3 max-w-[800px] text-[clamp(1.55rem,2.5vw,2.4rem)] leading-[1.14] font-semibold tracking-[-0.035em]">Critical Healthcare Infrastructure &amp; Specialized Hospital Software</h3>
          <p class="mt-3 max-w-[890px] text-[13px] leading-[1.6] text-[#c2d1e4] sm:text-[14px]">CyNetX has conducted on-the-ground technical site surveys for healthcare environments and supported specialized hospital software and complete network infrastructure deployment. We engineered high-resilience clinical VLAN segregation ensuring latency-sensitive medical telemetry and electronic patient records operate uninterrupted.</p>
        </div>
        <div class="flex flex-col gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#a7e8dd]">
          <span class="inline-flex items-center gap-2 bg-[#0e3765] px-3 py-3"><Building2 class="size-4 shrink-0" aria-hidden="true" />Hospital Core Zero-Downtime</span>
          <span class="inline-flex items-center gap-2 bg-[#0e3765] px-3 py-3"><ShieldCheck class="size-4 shrink-0" aria-hidden="true" />HIPAA / Discrete Data Segregation</span>
        </div>
      </aside>
    </div>
  </section>
</template>
