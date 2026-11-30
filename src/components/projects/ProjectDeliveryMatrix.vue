<script setup lang="ts">
import { CircleCheck } from '@lucide/vue'

const deliveries = [
  {
    label: 'Public Sector Engagements',
    status: 'Verified Scope',
    detail: 'Ministry of Energy, Ministry of Electricity, E-Government Initiatives',
  },
  {
    label: 'Infrastructure Grade',
    status: 'Mission-Critical',
    detail: 'Tier-3 Datacenter & High-Density Carrier Campus Topology',
  },
  {
    label: 'Perimeter Defense Standard',
    status: 'Next-Gen Active',
    detail: 'FortiGate Clustered Security & ASIC-Accelerated Crypto Engine',
  },
  {
    label: 'Telemetry & Field NOC',
    status: 'Continuous',
    detail: '24/7 Monitoring, Real-Time SNMP Link Telemetry & Field Dispatch',
  },
]
</script>

<template>
  <aside aria-label="Project delivery matrix" class="rounded-[5px] bg-[#002e2e] px-5 py-6 text-white shadow-[0_12px_28px_rgba(0,30,42,0.15)] sm:px-7 sm:py-7">
    <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 font-mono text-[10px] font-semibold uppercase tracking-[0.09em]">
      <p class="inline-flex items-center gap-2 text-[#7ce5e0]"><span class="size-1.5 rounded-full bg-[#5fe2df]" aria-hidden="true"></span>Project Delivery Matrix</p>
      <p class="text-[#82aaa8]">Node: MM-RGN-ENG</p>
    </div>

    <dl class="mt-5 space-y-2.5">
      <div v-for="delivery in deliveries" :key="delivery.label" class="info-tile bg-[#103d3f] px-3 py-3.5 hover:bg-[#145052] sm:px-4">
        <div class="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 font-mono text-[10px] leading-[1.3] tracking-[0.06em]">
          <dt class="text-[#a2d9df]">{{ delivery.label }}</dt>
          <dd class="font-semibold text-[#7ce5e0]">{{ delivery.status }}</dd>
        </div>
        <p class="mt-1.5 text-[12px] leading-[1.45] text-[#e3f0f0]">{{ delivery.detail }}</p>
      </div>
    </dl>

    <div class="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[10px] leading-[1.35] text-[#99c7c9]">
      <span class="inline-flex items-center gap-1.5"><CircleCheck class="size-3.5 text-[#65ddd8]" aria-hidden="true" />Engineering Standard ISO 27001</span>
      <span class="font-semibold uppercase tracking-[0.07em] text-[#7ce5e0]">Status: Operational</span>
    </div>
  </aside>
</template>
