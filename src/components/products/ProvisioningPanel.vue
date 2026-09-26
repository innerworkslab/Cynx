<script setup lang="ts">
import { CircleCheck } from '@lucide/vue'
</script>

<template>
  <aside aria-label="Illustrative system provisioning matrix" class="w-full min-w-0 rounded-[5px] bg-[#0c2d55] p-5 text-white shadow-[0_15px_30px_rgba(13,44,83,0.15)] sm:p-6 lg:p-7">
    <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.11em] text-[#a9c5dc] sm:text-[10px]">
      <span class="inline-flex items-center gap-2"><span class="size-2 rounded-full bg-[#67e3db]" aria-hidden="true"></span>System Provisioning Matrix</span>
      <span class="text-[#8daac5]">Node MM-RGN-01</span>
    </div>

    <div class="mt-6 grid grid-cols-2 gap-3">
      <div class="min-w-0 bg-[#153e70] px-4 py-4">
        <p class="font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#91b5d3] sm:text-[10px]">Supply Chain SLA</p>
        <p class="mt-2 text-[20px] leading-[1.05] font-bold tracking-[-0.04em] sm:text-[24px]">Tier-1 Direct</p>
        <p class="mt-1 text-[10px] leading-[1.35] text-[#b5cce0] sm:text-[11px]">Verified OEM Authorized</p>
      </div>
      <div class="min-w-0 bg-[#153e70] px-4 py-4">
        <p class="font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#91b5d3] sm:text-[10px]">On-Site Staging</p>
        <p class="mt-2 text-[20px] leading-[1.05] font-bold tracking-[-0.04em] sm:text-[24px]">100% Burn-in</p>
        <p class="mt-1 text-[10px] leading-[1.35] text-[#b5cce0] sm:text-[11px]">Prior to Dispatch</p>
      </div>
    </div>

    <div class="mt-6 space-y-4 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#b9cfdf] sm:text-[11px]">
      <div>
        <div class="flex items-center justify-between gap-3"><span>Hardware Staging Verification</span><span class="shrink-0 text-[#a9e8e9]">99.98%</span></div>
        <div class="mt-2 h-1.5 bg-[#173e6b]" aria-hidden="true"><div class="h-full w-[99%] bg-[#87e0e9]"></div></div>
      </div>
      <div>
        <div class="flex items-center justify-between gap-3"><span>Yangon Buffer Stock Inventory</span><span class="shrink-0 text-[#a9e8e9]">Active Fleet</span></div>
        <div class="mt-2 h-1.5 bg-[#173e6b]" aria-hidden="true"><div class="h-full w-[85%] bg-[#87e0e9]"></div></div>
      </div>
    </div>

    <div class="mt-6 flex items-center justify-between gap-4 bg-[#143b6c] px-4 py-3 font-mono text-[10px] font-semibold tracking-[0.05em] text-[#b7d2e6] sm:text-[11px]">
      <span class="inline-flex items-center gap-2"><CircleCheck class="size-4 shrink-0 text-[#88e2db]" aria-hidden="true" />Mission-Critical Warranty Coverage</span>
      <span class="shrink-0 text-[#9de8da]">24/7 Support</span>
    </div>
  </aside>
</template>
