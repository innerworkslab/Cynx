<script setup lang="ts">
import { Boxes, Headset, PackageCheck, ShieldCheck, Truck } from '@lucide/vue'
import ProvisioningPanel from './ProvisioningPanel.vue'

const assurances = [
  { label: 'OEM Direct Channel', icon: ShieldCheck },
  { label: 'ISO/IEC 27001 Staging', icon: PackageCheck },
  { label: 'Yangon Critical Spare Pool', icon: Truck },
]
</script>

<template>
  <section aria-labelledby="products-page-title" class="bg-[#fcfdff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(370px,0.95fr)] lg:gap-14 lg:px-12">
      <div class="min-w-0">
        <p class="inline-flex max-w-full items-center gap-2 bg-[#eaf1ff] px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#225a91]"><span class="size-1.5 shrink-0 rounded-full bg-[#71cde4]" aria-hidden="true"></span>Our Technology Portfolio / Enterprise Hardware &amp; Deployment</p>
        <h1 id="products-page-title" class="mt-8 text-[clamp(2.8rem,4.8vw,4.7rem)] leading-[1.04] font-bold tracking-[-0.05em] text-[#0c2d55]"><span class="block">Enterprise</span><span class="block">Technology <span class="text-[#1764a5]">Products</span></span></h1>
        <p class="mt-5 max-w-[760px] text-[15px] leading-[1.65] text-[#485668] sm:text-[16px] lg:text-[17px]">CyNetX supplies reliable, high-performance enterprise technology equipment for organizations requiring robust and secure IT environments. Our product portfolio covers enterprise servers and storage, networking, cybersecurity appliances, communications equipment and infrastructure products. CyNetX also provides technical support and after-sales services.</p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#servers-storage" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#123d75] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#1b548e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a90d4]"><Boxes class="size-4" aria-hidden="true" />Explore Hardware Ecosystem</a>
          <a href="#product-consultation" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#eef3ff] px-5 py-3 text-[12px] font-semibold text-[#15345d] transition-colors hover:bg-[#e2ebfd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a90d4]"><Headset class="size-4 text-[#1764a5]" aria-hidden="true" />Request Product Consultation</a>
        </div>

        <ul class="mt-9 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[10px] font-semibold tracking-[0.05em] text-[#456079] sm:text-[11px]">
          <li v-for="assurance in assurances" :key="assurance.label" class="inline-flex items-center gap-1.5"><component :is="assurance.icon" class="size-3.5 text-[#1764a5]" aria-hidden="true" />{{ assurance.label }}</li>
        </ul>
      </div>

      <ProvisioningPanel />
    </div>
  </section>
</template>
