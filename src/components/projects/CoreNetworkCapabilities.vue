<script setup lang="ts">
import { Activity, ArrowLeftRight, BadgeCheck, Building2, GraduationCap, Landmark, Network, RadioTower } from '@lucide/vue'

const capabilities = [
  {
    icon: Network,
    title: 'Enterprise Switching & Dynamic Routing',
    description: 'Resilient L3 Core topology implementations leveraging BGP, OSPF multi-area dynamic routing, and redundant spine-and-leaf designs to guarantee zero packet degradation under enterprise throughput peaks.',
    signal: 'Spine-and-Leaf / ECMP Ready',
  },
  {
    icon: ArrowLeftRight,
    title: 'Seamless Core-to-Access Integration',
    description: 'Multi-chassis link aggregation (M-LAG), high-bandwidth distribution nodes, dynamic 802.1X policy enforcement, and segmentation designed to seamlessly bridge user tiers to data center engines.',
    signal: 'Zero-Disruption Failover',
  },
  {
    icon: Activity,
    title: 'Resilient Optical Distribution & Backbone',
    description: 'Single-mode fiber backbones, DWDM/CWDM optical aggregation, calibrated optical loss budgets, and certified structural cabling layouts built for future-proofed 10G/40G/100G migration.',
    signal: 'Structured Fiber Telemetry',
  },
]

const sectors = [
  { icon: Building2, title: 'Commercial Real Estate', detail: 'Multi-Tenant Core WAN' },
  { icon: RadioTower, title: 'Industrial & Energy', detail: 'Ruggedized SCADA Ring' },
  { icon: Landmark, title: 'Financial Entities', detail: 'Low-Latency Interconnect' },
  { icon: GraduationCap, title: 'Academic Campuses', detail: 'Dense 802.1X Edge' },
]
</script>

<template>
  <div class="mt-6">
    <div class="grid gap-5 md:grid-cols-3">
      <article v-for="capability in capabilities" :key="capability.title" class="info-tile flex min-w-0 flex-col rounded-[5px] bg-white px-6 py-7 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:px-7">
        <span class="flex size-10 items-center justify-center bg-[#e7eeff] text-[#174d83]"><component :is="capability.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" /></span>
        <h3 class="mt-6 max-w-[350px] text-[20px] font-semibold leading-[1.17] tracking-[-0.035em] text-[#15345d]">{{ capability.title }}</h3>
        <p class="mt-3 text-[13px] leading-[1.6] text-[#526174] sm:text-[14px]">{{ capability.description }}</p>
        <p class="mt-auto inline-flex items-center gap-1.5 pt-7 font-mono text-[10px] font-semibold tracking-[0.04em] text-[#1764a5]"><BadgeCheck class="size-3.5 shrink-0" aria-hidden="true" />{{ capability.signal }}</p>
      </article>
    </div>

    <div class="mt-9 rounded-[5px] bg-[#edf2ff] px-5 py-6 sm:px-7 sm:py-7">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#4d6382]">Verified Core Deployments</p>
          <h3 class="mt-1 text-[20px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#15345d]">Sectors Running CyNetX Core Infrastructure</h3>
        </div>
        <span class="self-start bg-white px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.04em] text-[#1764a5] sm:self-auto">Continuous Field Operational</span>
      </div>
      <ul class="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="sector in sectors" :key="sector.title" class="info-tile flex min-w-0 items-center gap-3 bg-white px-3 py-3.5">
          <component :is="sector.icon" class="size-5 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
          <div class="min-w-0">
            <p class="text-[12px] font-semibold leading-[1.2] text-[#15345d]">{{ sector.title }}</p>
            <p class="mt-1 font-mono text-[9px] leading-[1.25] tracking-[0.03em] text-[#566579]">{{ sector.detail }}</p>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
