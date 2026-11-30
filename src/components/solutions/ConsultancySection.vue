<script setup lang="ts">
import { Lightbulb, Network, ScanSearch, Settings2 } from '@lucide/vue'

const services = [
  { title: 'Technical Site Survey', description: 'Comprehensive on-premise environmental inspection, power supply load assessment, fiber routing pathways, and wireless RF propagation analysis.', icon: ScanSearch },
  { title: 'Network Assessment', description: 'In-depth audit of current switching topology, broadcast domains, bandwidth bottlenecks, legacy equipment lifecycles, and security gaps.', icon: Network },
  { title: 'Specialized Deployment', description: 'Turnkey installation, staging, and custom configuration of proprietary vertical software, mission systems, and database clustering backends.', icon: Settings2 },
  { title: 'Technology Advisory', description: 'Strategic technology roadmaps, vendor-neutral hardware recommendations, multi-year CAPEX/OPEX modeling, and system longevity strategies.', icon: Lightbulb },
]
</script>

<template>
  <section id="consultancy" aria-labelledby="consultancy-title" class="bg-[#f9faff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="max-w-[790px]">
        <h2 id="consultancy-title" class="text-[clamp(2.1rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.05em] text-[#17365f]">IT Consultancy &amp; Specialized Solutions</h2>
        <p class="mt-3 max-w-[760px] text-[16px] leading-[1.6] text-[#485668]">CyNetX provides technical consultancy and specialized technology solutions designed around each organization's specific operating environment and compliance mandates.</p>
      </div>
      <div class="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <article v-for="service in services" :key="service.title" class="info-tile flex min-w-0 flex-col bg-white px-5 py-6 shadow-[0_1px_3px_rgba(26,56,95,.035)] sm:min-h-[300px] sm:px-6 sm:py-7">
          <component :is="service.icon" class="size-6 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
          <h3 class="mt-5 text-[20px] leading-[1.17] font-semibold tracking-[-0.03em] text-[#15345d]">{{ service.title }}</h3>
          <p class="mt-5 text-[14px] leading-[1.6] text-[#566579]">{{ service.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
