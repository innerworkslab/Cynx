<script setup lang="ts">
import { ArrowRight, CircleCheck, Database, Network, Server } from '@lucide/vue'
import { site } from '@/config/site'

const cards = [
  {
    title: 'Enterprise Servers',
    icon: Server,
    specs: ['Rack Density 1U/2U/4U', 'Dual Redundant PSU'],
    description: 'High-density rackmount architectures, multi-socket compute nodes, and scalable hyper-converged nodes engineered for extreme virtualization workloads.',
    features: [
      'Dual Intel Xeon Scalable / AMD EPYC processors',
      'Hot-swappable NVMe, SAS, and SATA backplanes',
      'Integrated remote management (iDRAC / iLO / iBMC)',
    ],
    footer: 'Tier-1 Certified Support',
    action: 'Inquire Specifications',
    subject: 'Enterprise server specifications',
  },
  {
    title: 'Storage Solutions',
    icon: Database,
    specs: ['All-Flash & Hybrid', 'NVMe over Fabrics'],
    description: 'Resilient enterprise SAN/NAS arrays, all-flash acceleration pools, and immutability-enabled backup repositories built for zero-data loss.',
    features: [
      'Active-Active controller architectures with automated failover',
      'Fibre Channel FC 32G, iSCSI, and 10G RoCE v2 connectivity',
      'WORM storage policies and immutable air-gapped protection',
    ],
    footer: 'Scalable Terabyte Pools',
    action: 'Request Datasheet',
    subject: 'Storage solutions datasheet',
  },
  {
    title: 'Data Center Requirements',
    icon: Network,
    specs: ['High Availability', 'Disaster Recovery'],
    description: 'Clustered server nodes, shared SAN matrices, and hypervisor-ready orchestration for mission-critical core banking, ERP, and sovereign clouds.',
    features: [
      'Certified for VMware vSphere, Proxmox, and Nutanix AHV',
      'Certified Technical Support & Pre-configuration Staging',
      '24/7 SLA After-Sales Services & Component Replacement',
    ],
    footer: 'Turnkey Staging',
    action: 'Architecture Consult',
    subject: 'Data center architecture consultation',
  },
]
</script>

<template>
  <div class="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
    <article v-for="card in cards" :key="card.title" class="flex min-w-0 flex-col rounded-[4px] bg-white shadow-[0_1px_2px_rgba(26,56,95,0.04)]">
      <div class="flex flex-1 flex-col px-5 pb-5 pt-6 sm:px-6 sm:pt-7">
        <div class="flex size-10 items-center justify-center bg-[#edf3ff] text-[#174d83]">
          <component :is="card.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" />
        </div>
        <div class="mt-5 grid grid-cols-2 gap-1.5">
          <span v-for="spec in card.specs" :key="spec" class="bg-[#eaf0ff] px-2 py-1 font-mono text-[9px] font-bold uppercase leading-[1.25] tracking-[0.08em] text-[#295388]">{{ spec }}</span>
        </div>
        <h3 class="mt-3 text-[20px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#15345d]">{{ card.title }}</h3>
        <p class="mt-2 text-[13px] leading-[1.55] text-[#526174]">{{ card.description }}</p>
        <ul class="mt-5 space-y-2 text-[12px] leading-[1.45] text-[#4b5d70]">
          <li v-for="feature in card.features" :key="feature" class="flex items-start gap-2">
            <CircleCheck class="mt-0.5 size-3.5 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
            <span>{{ feature }}</span>
          </li>
        </ul>
      </div>
      <a :href="`mailto:${site.contact.email}?subject=${encodeURIComponent(card.subject)}`" class="flex min-h-14 items-center justify-between gap-3 rounded-b-[4px] bg-[#f0f4ff] px-5 py-3 text-[#174d83] transition-colors hover:bg-[#e4edff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4] sm:px-6">
        <span class="font-mono text-[10px] font-semibold leading-[1.3]">{{ card.footer }}</span>
        <span class="inline-flex items-center gap-2 text-[11px] font-semibold leading-[1.2]">{{ card.action }} <ArrowRight class="size-3.5 shrink-0" aria-hidden="true" /></span>
      </a>
    </article>
  </div>
</template>
