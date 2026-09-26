<script setup lang="ts">
import { BriefcaseMedical, Building2, GraduationCap, Landmark, PanelsTopLeft } from '@lucide/vue'

const sectors = [
  {
    title: 'Government & Public Sector',
    description: 'Sovereign architecture designed to withstand external cyber reconnaissance while sustaining high-throughput inter-ministry records routing and national command infrastructure.',
    matrix: ['Core Network Infrastructure', 'DLP Enclosure', 'NMS Operations', 'NOC Telemetry', 'Enterprise Security', 'ERP & GIS Integration'],
    icon: Landmark,
    iconClass: 'bg-[#123b6b]',
  },
  {
    title: 'Education & Universities',
    description: 'High-density, roaming-optimized digital environments designed for massive concurrent device loads, digital learning management systems, and secured research intranets.',
    matrix: ['Campus WiFi Network', 'Core Network Aggregation', 'Enterprise Networking', 'Bandwidth Shaping'],
    icon: GraduationCap,
    iconClass: 'bg-[#17609a]',
  },
  {
    title: 'Healthcare & Hospital Systems',
    description: 'Zero-jitter network backbones built for critical health informatics, PACS imaging transfer, telemetry monitoring, and discrete operating room isolation.',
    matrix: ['Technical Site Survey', 'Secure Medical Networking', 'Specialized Hospital Software', 'Isolated Patient Data VLANs'],
    icon: BriefcaseMedical,
    iconClass: 'bg-[#0a6066]',
  },
  {
    title: 'Corporate & Commercial',
    description: 'Modern multi-floor office infrastructure combining FortiGate edge cybersecurity, high-performance call routing, and seamless unified communications across distributed regional branches.',
    matrix: ['Enterprise Network Backbone', 'FortiGate Cybersecurity', 'Unified Communications', 'VoIP / Call Center'],
    icon: Building2,
    iconClass: 'bg-[#123b6b]',
  },
  {
    title: 'Real Estate, Towers & Large-Scale Development',
    description: 'Turnkey passive and active optical infrastructure for smart townships, mixed-use commercial developments, high-rise residential towers, and industrial logistics parks.',
    matrix: ['FTTH (Fiber to the Home)', 'Network Logical Design', 'Structured IT Infrastructure', 'ODF / Passive Optical Splitter Mapping', 'Carrier-Neutral ISP Ingestion'],
    icon: PanelsTopLeft,
    iconClass: 'bg-[#0a6066]',
    wide: true,
  },
]
</script>

<template>
  <section id="sector-architectures" aria-labelledby="sector-architectures-title" class="bg-[#f3f6ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="mx-auto max-w-[850px] text-center">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Sector Specific Architectures</p>
        <h2 id="sector-architectures-title" class="mt-2 text-[clamp(2rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">Solutions Across Diverse Industries</h2>
        <p class="mx-auto mt-3 max-w-[790px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">Tailored infrastructure, security, and communication frameworks engineered for industry compliance and operational continuity.</p>
      </div>

      <div class="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <article v-for="(sector, index) in sectors" :key="sector.title" class="flex min-w-0 flex-col bg-white px-6 py-6 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:min-h-[320px] sm:px-7 sm:py-7" :class="sector.wide ? 'md:col-span-2 lg:col-span-2 lg:min-h-[300px] lg:self-start' : 'lg:min-h-[390px]'">
          <span class="flex size-10 items-center justify-center text-white" :class="sector.iconClass"><component :is="sector.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" /></span>
          <p class="mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#17609a]">Sector {{ String(index + 1).padStart(2, '0') }}</p>
          <h3 class="mt-1 text-[20px] leading-[1.15] font-semibold tracking-[-0.03em] text-[#15345d]">{{ sector.title }}</h3>
          <p class="mt-3 text-[13px] leading-[1.6] text-[#566579] sm:text-[14px]">{{ sector.description }}</p>
          <div class="mt-auto pt-5">
            <p class="border-t border-[#e2eafb] pt-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#315d91]">Engineered Matrix</p>
            <ul class="mt-2 flex flex-wrap gap-1.5">
              <li v-for="item in sector.matrix" :key="item" class="bg-[#edf3ff] px-2 py-1 font-mono text-[10px] leading-[1.25] font-semibold tracking-[0.02em] text-[#315a8a]">{{ item }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
