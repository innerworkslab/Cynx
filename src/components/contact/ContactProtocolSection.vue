<script setup lang="ts">
import { Archive, CircleCheck, Gavel, MonitorCog } from '@lucide/vue'

const stages = [
  {
    number: '01',
    phase: 'Discovery',
    icon: Gavel,
    title: 'Confidential Technical Scoping',
    description: 'Strict non-disclosure agreements (NDA) and sovereign security protocols govern every technical inquiry from the very first discovery session. Your topological blueprints remain classified.',
    outcome: 'Mutual NDA Prior to Audit',
  },
  {
    number: '02',
    phase: 'Architecture',
    icon: MonitorCog,
    title: 'Vendor-Agnostic Engineering',
    description: 'Objective, multi-vendor recommendations optimized for performance and budget. Certified design frameworks spanning Cisco, Fortinet, Dell Technologies, HPE Aruba, and Huawei Enterprise.',
    outcome: 'Zero Vendor Lock-in',
  },
  {
    number: '03',
    phase: 'Sustainment',
    icon: Archive,
    title: 'Yangon SLA & Spares Depot',
    description: 'Local Yangon buffer inventory prevents international supply bottlenecks. Certified local field engineers provide guaranteed emergency four-hour on-site replacement across Myanmar.',
    outcome: '4-Hour Critical Spares SLA',
  },
]
</script>

<template>
  <section id="engagement-protocol" aria-labelledby="engagement-protocol-title" class="scroll-mt-20 bg-[#f7f8ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="mx-auto max-w-[800px] text-center">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Governance &amp; Methodology</p>
        <h2 id="engagement-protocol-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Enterprise Engagement Protocol</h2>
        <p class="mx-auto mt-3 max-w-[760px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">From first contact to post-commissioning support, CyNetX safeguards enterprise operations through institutional-grade governance.</p>
      </div>

      <div class="mt-10 grid gap-5 md:grid-cols-3">
        <article v-for="stage in stages" :key="stage.number" class="flex min-w-0 flex-col rounded-[5px] bg-white px-6 py-7 shadow-[0_2px_4px_rgba(26,56,95,0.07)] sm:px-7 sm:py-8">
          <span class="flex size-10 items-center justify-center rounded-[2px] bg-[#0c3b73] text-[#a7ecf1]"><component :is="stage.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" /></span>
          <p class="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#1764a5]">Stage {{ stage.number }} · {{ stage.phase }}</p>
          <h3 class="mt-2 max-w-[360px] text-[22px] font-semibold leading-[1.16] tracking-[-0.035em] text-[#15345d]">{{ stage.title }}</h3>
          <p class="mt-3 text-[13px] leading-[1.6] text-[#526174] sm:text-[14px]">{{ stage.description }}</p>
          <p class="mt-auto inline-flex items-center gap-1.5 pt-7 font-mono text-[10px] font-semibold tracking-[0.04em] text-[#1764a5]"><CircleCheck class="size-3.5 shrink-0" aria-hidden="true" />{{ stage.outcome }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
