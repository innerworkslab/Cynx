<script setup lang="ts">
import { Building2, CircleCheck, Network, ShieldCheck, Siren } from '@lucide/vue'

const specifications = [
  { label: 'Enterprise Technology & Infrastructure Leader', icon: Building2 },
  { label: 'Zero-Trust & FortiGate Certified Practices', icon: ShieldCheck },
  { label: 'Tier-Grade Network Architectures', icon: Network },
  { label: 'Mission-Critical 24/7 SLA Engineering Support', icon: Siren },
]
</script>

<template>
  <section aria-labelledby="about-page-title" class="bg-[#f8faff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto grid w-full max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,2.1fr)_minmax(320px,0.95fr)] lg:items-center lg:gap-14 lg:px-12">
      <div class="min-w-0">
        <p class="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#263c59]">
          <span class="inline-flex items-center gap-1.5 bg-[#eaf1ff] px-2 py-1 text-[#225a91]"><span class="size-1.5 bg-[#53ccd2]" aria-hidden="true"></span>About CyNetX</span>
          <span class="text-[#9aacc2]" aria-hidden="true">/</span>
          <span>Architecture &amp; Governance</span>
        </p>
        <h1 id="about-page-title" class="mt-8 max-w-[900px] text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[1.05] font-bold tracking-[-0.05em] text-[#0c2d55]">Technology Expertise Built Around Reliability, Security and Business Needs</h1>
        <p class="mt-6 max-w-[890px] text-[15px] leading-[1.68] text-[#485668] sm:text-[16px] lg:text-[17px]">CyNetX Co., Ltd. is a leading technology company providing comprehensive, high-standard Information Technology and Cybersecurity services for businesses. The company focuses on building robust, secure IT infrastructures and helping organizations seamlessly execute their digital transformation processes using modern technologies. CyNetX provides a complete, one-stop technology solution covering Network Core Infrastructure design and implementation, advanced Cybersecurity systems, tailored IT Consultancy services and reliable networking hardware and equipment.</p>
      </div>

      <aside aria-label="Verified specifications" class="w-full bg-white p-5 shadow-[0_1px_4px_rgba(20,48,87,0.035)] sm:p-6">
        <div class="flex items-center justify-between gap-3">
          <h2 class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#17609a]">Verified Specifications</h2>
          <CircleCheck class="size-4 text-[#18a5c7]" :stroke-width="1.8" aria-hidden="true" />
        </div>
        <ul class="mt-4 space-y-2">
          <li v-for="specification in specifications" :key="specification.label" class="flex min-h-[70px] items-center gap-3 bg-[#f1f5ff] px-4 py-3 text-[#142f54]">
            <component :is="specification.icon" class="size-5 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
            <span class="text-[13px] leading-[1.3] font-semibold sm:text-[14px]">{{ specification.label }}</span>
          </li>
        </ul>
      </aside>
    </div>
  </section>
</template>
