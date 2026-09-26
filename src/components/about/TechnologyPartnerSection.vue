<script setup lang="ts">
import { Boxes, CheckCircle2, Headset, Network, PhoneCall, ServerCog, ShieldCheck, Waypoints } from '@lucide/vue'

const capabilities = [
  { label: 'Network Infrastructure', icon: Network },
  { label: 'Cybersecurity', icon: ShieldCheck },
  { label: 'IT Consultancy', icon: Waypoints },
  { label: 'Unified Communications', icon: PhoneCall },
  { label: 'Enterprise Technology', icon: ServerCog },
  { label: 'Hardware & Equipment', icon: Boxes },
  { label: 'Technical Support', icon: Headset },
]

const telemetryDetails = [
  'Multi-tier routing distribution & access segmentation',
  'Automated threat telemetry & intrusion suppression',
  'Redundant optical failover across campus distribution',
]
</script>

<template>
  <section aria-labelledby="technology-partner-title" class="bg-[#f3f6ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.38fr)_minmax(340px,0.95fr)] lg:gap-12 lg:px-12 xl:gap-14">
      <div class="min-w-0">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Enterprise Systems Matrix</p>
        <h2 id="technology-partner-title" class="mt-5 text-[clamp(2rem,3.1vw,3rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">Your Technology Partner</h2>
        <p class="mt-4 max-w-[780px] text-[14px] leading-[1.65] text-[#485668] sm:text-[16px]">With an experienced engineering team, CyNetX systematically analyzes the unique requirements of educational institutions, healthcare facilities, corporate enterprises and large development projects. The company provides suitable technology solutions designed around each organization's operational requirements.</p>
        <div class="mt-5 flex items-start gap-3 bg-white px-4 py-4 text-[#15345d]">
          <ShieldCheck class="mt-0.5 size-5 shrink-0 text-[#225a91]" :stroke-width="1.8" aria-hidden="true" />
          <p class="text-[13px] leading-[1.5] font-semibold sm:text-[14px]">CyNetX stands as a trusted technology partner for organizations seeking reliable, secure and modern technology solutions.</p>
        </div>
        <ul class="mt-5 flex flex-wrap gap-2" aria-label="Technology capabilities">
          <li v-for="capability in capabilities" :key="capability.label" class="inline-flex items-center gap-1.5 bg-white px-2.5 py-1.5 font-mono text-[10px] leading-none font-semibold tracking-[0.04em] text-[#17365f] sm:text-[11px]">
            <component :is="capability.icon" class="size-3.5 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
            {{ capability.label }}
          </li>
        </ul>
      </div>

      <aside aria-label="Illustrative security operations telemetry" class="min-w-0 rounded-[3px] bg-[#0c2d55] p-5 text-white shadow-[0_10px_24px_rgba(12,45,85,0.12)] sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#9fb7d2] sm:text-[10px]">
          <span class="inline-flex items-center gap-2"><span class="size-2 rounded-full bg-[#69e5df]" aria-hidden="true"></span>SOC Telemetry Runtime</span>
          <span>Node: MM-YGN-01</span>
        </div>
        <div class="mt-5 bg-[#153f70] p-4">
          <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#bde8f0]">
            <span>Core Resilience</span>
            <span>99.99% SLA</span>
          </div>
          <div class="mt-3 h-2 bg-[#0a315b]" aria-hidden="true"><div class="h-full w-[93%] bg-[#8ce6ec]"></div></div>
          <div class="mt-4 grid grid-cols-3 gap-2 text-center font-mono">
            <div class="bg-[#0e3563] px-1 py-3"><p class="text-[9px] uppercase tracking-[0.08em] text-[#a6bbd5]">Core</p><p class="mt-1 text-[12px] font-bold text-white">100GbE</p></div>
            <div class="bg-[#0e3563] px-1 py-3"><p class="text-[9px] uppercase tracking-[0.08em] text-[#a6bbd5]">Defense</p><p class="mt-1 text-[12px] font-bold text-white">FortiGate</p></div>
            <div class="bg-[#0e3563] px-1 py-3"><p class="text-[9px] uppercase tracking-[0.08em] text-[#a6bbd5]">Latency</p><p class="mt-1 text-[12px] font-bold text-white">&lt; 1.2ms</p></div>
          </div>
        </div>
        <ul class="mt-5 space-y-2 text-[11px] leading-[1.4] text-[#aebfd3] sm:text-[12px]">
          <li v-for="detail in telemetryDetails" :key="detail" class="flex items-start gap-2"><CheckCircle2 class="mt-0.5 size-3.5 shrink-0 text-[#75e3e1]" :stroke-width="1.8" aria-hidden="true" />{{ detail }}</li>
        </ul>
      </aside>
    </div>
  </section>
</template>
