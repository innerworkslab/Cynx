<script setup lang="ts">
import { Boxes, Cable, Network, Server } from '@lucide/vue'

const standards = ['ISO/IEC 11801', 'TIA/EIA-568-C', 'CPR LSZH']

const products = [
  {
    icon: Cable,
    title: 'FTTH Cabling',
    description: 'Single-mode G.652D/G.657 optical drop cables, Optical Distribution Frames (ODF), and loose-tube PLC optical splitters.',
    detail: 'Carrier FTTH Approved',
  },
  {
    icon: Network,
    title: 'Networking Cables',
    description: 'Certified Category 6 and Category 6A U/FTP solid pure-copper cables with low-smoke Zero-Halogen (LSZH) fire-retardant jackets.',
    detail: 'Fluke DTX-1800 Passed',
  },
  {
    icon: Boxes,
    title: 'Accessories',
    description: 'High-density 24/48 port patch panels, shielded keystone jacks, fiber pigtails, patch cords, LC, SC, MPO, and fusion splice trays.',
    detail: 'Zero Insertion Loss',
  },
  {
    icon: Server,
    title: 'Racks & Power PDUs',
    description: 'Standard 19-inch 42U/48U data center server racks, horizontal cable organizers, brush panels, and monitored rack power distribution units.',
    detail: 'Power Data Load Rated',
  },
]
</script>

<template>
  <section id="infrastructure-products" aria-labelledby="infrastructure-products-title" class="scroll-mt-20 bg-[#eef3ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[780px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">05. Physical Layer &amp; Passive Builds</p>
          <h2 id="infrastructure-products-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Infrastructure &amp; Cabling Products</h2>
          <p class="mt-3 max-w-[760px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">Industry-standard cabling products and accessories supporting FTTH networks and reliable IT infrastructure engineered for 25-year lifecycle performance.</p>
        </div>
        <div class="flex max-w-full flex-wrap gap-1.5 self-start sm:mb-1 sm:self-auto">
          <span v-for="standard in standards" :key="standard" class="bg-[#e2eaff] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-[#315a8a]">{{ standard }}</span>
        </div>
      </div>

      <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="product in products" :key="product.title" class="flex min-w-0 flex-col rounded-[4px] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(26,56,95,0.04)] sm:px-6">
          <div class="flex size-10 items-center justify-center bg-[#edf3ff] text-[#174d83]"><component :is="product.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" /></div>
          <h3 class="mt-5 text-[20px] font-semibold leading-[1.16] tracking-[-0.035em] text-[#15345d]">{{ product.title }}</h3>
          <p class="mt-3 text-[12px] leading-[1.55] text-[#526174] sm:text-[13px]">{{ product.description }}</p>
          <p class="mt-auto pt-6 font-mono text-[10px] font-semibold tracking-[0.03em] text-[#17609a]">{{ product.detail }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
