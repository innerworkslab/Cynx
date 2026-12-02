<script setup lang="ts">
import { CheckCircle2, ShieldCheck } from '@lucide/vue'

const telemetryDetails = [
  'Core and security posture monitored across active environments',
  'Automated threat telemetry & intrusion suppression',
  'Redundant optical failover across campus distribution',
]
</script>

<template>
  <section aria-labelledby="technology-partner-title" class="bg-[#eef3ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto grid w-full max-w-[1360px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-14 lg:px-10">
      <aside aria-label="Illustrative security operations telemetry" class="min-w-0 rounded-[3px] bg-[#0c2d55] p-5 text-white shadow-[0_12px_24px_rgba(12,45,85,0.16)] sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#a5d6e7]">
          <span class="inline-flex items-center gap-2"><span class="size-1.5 rounded-full bg-[#69e5df]" aria-hidden="true"></span>SOC Telemetry Runtime</span>
          <span>Node: MM-YGN-01</span>
        </div>
        <div class="mt-5 bg-[#153f70] p-4">
          <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.07em] text-[#c4e6f0]"><span>Core Resilience</span><span>99.99% SLA</span></div>
          <div class="mt-3 h-2 bg-[#0a315b]" aria-hidden="true"><div class="h-full w-[93%] bg-[#8ce6ec]"></div></div>
          <div class="mt-4 grid grid-cols-3 gap-2 text-center font-mono">
            <div class="bg-[#0e3563] px-1 py-3"><p class="text-[10px] uppercase text-[#b2c9e0]">Core</p><p class="mt-1 text-[13px] font-bold">100GbE</p></div>
            <div class="bg-[#0e3563] px-1 py-3"><p class="text-[10px] uppercase text-[#b2c9e0]">Defense</p><p class="mt-1 text-[13px] font-bold">FortiGate</p></div>
            <div class="bg-[#0e3563] px-1 py-3"><p class="text-[10px] uppercase text-[#b2c9e0]">Latency</p><p class="mt-1 text-[13px] font-bold">&lt; 1.2ms</p></div>
          </div>
        </div>
        <ul class="mt-5 space-y-2 text-[12px] leading-[1.4] text-[#bbd4e5] sm:text-[13px]">
          <li v-for="detail in telemetryDetails" :key="detail" class="flex items-start gap-2"><CheckCircle2 class="mt-0.5 size-3.5 shrink-0 text-[#75e3e1]" :stroke-width="1.8" aria-hidden="true" />{{ detail }}</li>
        </ul>
      </aside>

      <div class="min-w-0">
        <p class="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#225a91]">Enterprise Systems Matrix</p>
        <h2 id="technology-partner-title" class="mt-3 text-[clamp(2.1rem,3.2vw,3.2rem)] leading-[1.1] font-bold tracking-[-0.05em] text-[#173e72]">Your Technology Partner</h2>
        <blockquote id="our-mission" class="mt-8 scroll-mt-24 border-l-2 border-[#bed1ec] pl-5 text-[16px] leading-[1.7] font-medium text-[#3d4c61] sm:text-[17px]">To securely and seamlessly accelerate the digital transformation and success of our partner businesses, we are committed to the following key objectives:</blockquote>
        <div class="mt-8 flex items-start gap-3 bg-white px-5 py-5 text-[#15345d]">
          <ShieldCheck class="mt-0.5 size-5 shrink-0 text-[#225a91]" :stroke-width="1.8" aria-hidden="true" />
          <p class="text-[14px] leading-[1.55] font-semibold sm:text-[15px]">CyNetX stands as a trusted technology partner for organizations seeking reliable, secure and modern technology solutions.</p>
        </div>
      </div>
    </div>
  </section>
</template>
