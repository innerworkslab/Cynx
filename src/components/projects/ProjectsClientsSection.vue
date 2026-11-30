<script setup lang="ts">
import { Building2, Headset, Landmark } from '@lucide/vue'

const pillars = [
  {
    number: '01',
    icon: Building2,
    title: 'Core Network Infrastructure Clients',
    description: 'Serving real estate developers, enterprise headquarters, private conglomerates, and high-density industrial facilities requiring fail-safe campus networking, robust structured cabling, and zero-loss switching architectures.',
    examples: [
      { name: 'Commercial Property Groups', scope: 'Turnkey L2/L3' },
      { name: 'Logistics & Distribution Plants', scope: 'Industrial Fiber' },
      { name: 'Corporate Headquarters', scope: '802.1X Edge' },
    ],
    status: 'Active Support & Maintenance',
  },
  {
    number: '02',
    icon: Headset,
    title: 'Call Center & Unified Comms Clients',
    description: 'Delivering high-concurrency telephony platforms, customer care contact centers, automated queue routing, and softphone ecosystems for financial entities, customer-facing brands, and multi-branch operations.',
    examples: [
      { name: 'Financial & Retail Entities', scope: 'Multi-Agent ACD' },
      { name: 'Customer Care Service Hubs', scope: 'SIP Trunk Clusters' },
      { name: 'Distributed Branch Offices', scope: 'Unified IP PBX' },
    ],
    status: 'Full Recording & QA Modules',
  },
  {
    number: '03',
    icon: Landmark,
    title: 'Government & Public Sector Institutions',
    description: 'Securing critical national assets, ministerial energy grid facilities, and E-Government infrastructure nodes with resilient network monitoring, perimeter intrusion defense, and sovereign DLP safeguards.',
    examples: [
      { name: 'Ministry of Energy', scope: 'Core & SCADA Integration' },
      { name: 'Ministry of Electricity', scope: 'Grid Security & GIS' },
      { name: 'E-Government Initiatives', scope: 'DLP & Perimeter Defense' },
    ],
    status: 'National Infrastructure Grade',
  },
]
</script>

<template>
  <section id="client-sectors" aria-labelledby="client-sectors-title" class="scroll-mt-20 bg-[#f8faff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="grid gap-5 sm:grid-cols-2 sm:items-end lg:gap-14">
        <div>
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#225a91]">07 / Client Archetypes <span class="ml-2 inline-block h-px w-10 align-middle bg-[#1764a5]" aria-hidden="true"></span></p>
          <h2 id="client-sectors-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Our Valued Clients</h2>
        </div>
        <p class="max-w-[650px] text-[15px] leading-[1.6] text-[#485668] sm:text-[16px]">CyNetX operates with strict confidentiality and security protocols for its client base. Our deployments span three foundational pillars across the private and public landscape.</p>
      </div>

      <div class="mt-9 grid gap-5 md:grid-cols-3">
        <article v-for="pillar in pillars" :key="pillar.number" class="info-tile flex min-w-0 flex-col rounded-[5px] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:px-6 sm:py-7">
          <div class="flex items-start justify-between gap-3 text-[#1764a5]">
            <span class="font-mono text-[10px] font-bold uppercase tracking-[0.12em]">Pillar {{ pillar.number }}</span>
            <component :is="pillar.icon" class="size-5 shrink-0" :stroke-width="1.8" aria-hidden="true" />
          </div>
          <h3 class="mt-4 max-w-[330px] text-[21px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#15345d]">{{ pillar.title }}</h3>
          <p class="mt-3 text-[13px] leading-[1.6] text-[#526174] sm:text-[14px]">{{ pillar.description }}</p>

          <dl class="mt-6 space-y-2">
            <div v-for="example in pillar.examples" :key="example.name" class="grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-2 bg-[#edf2ff] px-3 py-3 text-[11px] leading-[1.25]">
              <dt class="font-semibold text-[#15345d]">{{ example.name }}</dt>
              <dd class="font-mono text-[10px] text-[#526174]">{{ example.scope }}</dd>
            </div>
          </dl>

          <p class="mt-auto pt-7 font-mono text-[10px] font-semibold tracking-[0.05em] text-[#1764a5]"><span class="mr-1 text-[13px]" aria-hidden="true">•</span>{{ pillar.status }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
