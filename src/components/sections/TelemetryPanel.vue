<script setup lang="ts">
import { Activity, Check, CircleDot, LockKeyhole, Network, Radio, ShieldCheck } from '@lucide/vue'

const layers = [
  { title: 'Edge', detail: 'ENTRY GATE' },
  { title: 'Core', detail: 'TRAFFIC CONTROL' },
  { title: 'Cloud', detail: 'SECURE ACCESS' },
]

const signals = [
  { icon: ShieldCheck, label: 'Next-Gen Threat Defense', status: 'SHIELD ACTIVE' },
  { icon: Network, label: 'PTT Distribution Link', status: '6.12ms LATENCY' },
  { icon: LockKeyhole, label: 'Network Access Control (NAC)', status: 'ENFORCED' },
]
</script>

<template>
  <div class="telemetry-panel relative w-full min-w-0 overflow-hidden rounded-[6px] border border-[#1d456d] bg-[#0a2244] p-5 text-[#b5d8e9] shadow-[0_18px_36px_rgba(10,31,61,0.16)] sm:p-6 lg:p-7" aria-label="Illustration of CyNetX security telemetry">
    <div class="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" style="background-image: linear-gradient(rgba(80,164,203,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(80,164,203,.08) 1px, transparent 1px); background-size: 24px 24px;"></div>
    <div class="relative">
      <div class="flex items-center justify-between gap-3 border-b border-[#244669] pb-5">
        <div class="flex min-w-0 items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a7d7da] sm:text-[11px]">
          <span class="size-2 shrink-0 rounded-full bg-[#3fd4ba] shadow-[0_0_9px_#3fd4ba]"></span>
          <span class="truncate">Core Architecture Telemetry</span>
        </div>
        <span class="shrink-0 border border-[#28506e] bg-[#123457] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[#8cbad0]">PRO-NAC MODE</span>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-5 font-mono text-[10px] tracking-[0.08em] text-[#8ed1d6]">
        <span class="flex items-center gap-2"><Activity class="size-4" aria-hidden="true" /> Core Distribution</span>
        <span class="text-[#9fc4d5]">Layer 3 Fabric</span>
      </div>

      <div class="relative mt-5 grid grid-cols-3 items-center gap-2 pb-7 sm:gap-4">
        <div class="absolute left-[16%] right-[16%] top-[36px] border-t border-dashed border-[#2f9ca7]" aria-hidden="true"></div>
        <div v-for="(layer, index) in layers" :key="layer.title" class="relative flex min-h-[76px] flex-col items-center justify-center rounded-[4px] border border-[#28536f] bg-[#143e5a] px-1 py-2 text-center">
          <CircleDot v-if="index === 0" class="mb-1 size-4 text-[#52d4c5]" aria-hidden="true" />
          <Radio v-else-if="index === 1" class="mb-1 size-4 text-[#52d4c5]" aria-hidden="true" />
          <Network v-else class="mb-1 size-4 text-[#52d4c5]" aria-hidden="true" />
          <span class="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9be0d9] sm:text-[11px]">{{ layer.title }}</span>
          <span class="mt-1 font-mono text-[7px] uppercase tracking-[0.06em] text-[#78a8bc] sm:text-[8px]">{{ layer.detail }}</span>
        </div>
      </div>

      <div class="space-y-1.5">
        <div v-for="signal in signals" :key="signal.label" class="flex items-center justify-between gap-3 rounded-[3px] border border-[#214261] bg-[#102c4e]/90 px-3 py-2.5">
          <span class="flex min-w-0 items-center gap-2 font-mono text-[9px] text-[#c3e2e9] sm:text-[10px]">
            <component :is="signal.icon" class="size-3.5 shrink-0 text-[#50c9cf]" aria-hidden="true" />
            <span class="truncate">{{ signal.label }}</span>
          </span>
          <span class="shrink-0 font-mono text-[8px] font-semibold tracking-[0.06em] text-[#63d4c8] sm:text-[9px]">{{ signal.status }}</span>
        </div>
      </div>

      <div class="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#244669] pt-4 font-mono text-[8px] uppercase tracking-[0.08em] text-[#87aeca] sm:text-[9px]">
        <span>Security Protocol: v4.2.08</span>
        <span class="inline-flex items-center gap-1.5 text-[#7dd8cb]"><Check class="size-3" aria-hidden="true" /> SLA Guarantee 99.99%</span>
      </div>
    </div>
  </div>
</template>
