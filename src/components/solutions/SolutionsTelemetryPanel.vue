<script setup lang="ts">
import { Network, PhoneCall, Radar, ShieldCheck } from '@lucide/vue'

const systems = [
  {
    title: 'Carrier-Grade Core',
    detail: 'Multi-chassis redundancy / 100G trunking',
    status: 'Optimal',
    icon: Network,
  },
  {
    title: 'Next-Gen FortiGate Defense',
    detail: 'Stateful inspection & hardware acceleration',
    status: 'Deployed',
    icon: ShieldCheck,
  },
  {
    title: 'Resilient Unified Voice',
    detail: 'VoIP PBX dual-homed SIP trunks',
    status: 'Online',
    icon: PhoneCall,
  },
  {
    title: 'Applied Site Surveying',
    detail: 'RF Heatmapping & structural readiness',
    status: 'Standby',
    icon: Radar,
  },
]
</script>

<template>
  <aside aria-label="Illustrative engineering telemetry" class="w-full min-w-0 rounded-[5px] bg-[#0c2d55] p-5 text-white shadow-[0_14px_30px_rgba(13,44,83,0.15)] sm:p-6 lg:p-7">
    <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#aec5dc] sm:text-[10px]">
      <span class="inline-flex items-center gap-2"><span class="size-1.5 rounded-full bg-[#6de8d6]" aria-hidden="true"></span>Active Engineering Telemetry</span>
      <span class="text-[#8faac7]">CNTX-SYS-NOD-04</span>
    </div>

    <ul class="mt-6 space-y-3">
      <li v-for="system in systems" :key="system.title" class="info-tile flex min-w-0 items-center gap-3 bg-[#153e70] px-4 py-3 hover:bg-[#1a4a81] sm:px-5 sm:py-4">
        <component :is="system.icon" class="size-5 shrink-0 text-[#68e5e7]" :stroke-width="1.7" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <p class="text-[12px] leading-[1.25] font-semibold text-white sm:text-[13px]">{{ system.title }}</p>
          <p class="mt-1 font-mono text-[9px] leading-[1.35] tracking-[0.03em] text-[#adc4db] sm:text-[10px]">{{ system.detail }}</p>
        </div>
        <span class="shrink-0 bg-[#0d345e] px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-[#80e4c3] sm:text-[10px]">{{ system.status }}</span>
      </li>
    </ul>

    <div class="mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-[#28517c] pt-4 font-mono text-[9px] uppercase tracking-[0.1em] text-[#a3bed4] sm:text-[10px]">
      <span>Uptime: 99.99% SLA</span>
      <span>Standard: ISO/IEC 27001</span>
    </div>
  </aside>
</template>
