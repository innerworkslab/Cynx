<script setup lang="ts">
import ProductImagePlaceholder from './ProductImagePlaceholder.vue'
import ServersStorageCards from './ServersStorageCards.vue'
import { site } from '@/config/site'

const ecosystem = ['Dell Technologies', 'HPE', 'NetApp', 'Huawei']
</script>

<template>
  <section id="servers-storage" aria-labelledby="servers-storage-title" class="bg-[#f8faff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[790px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">01. Compute &amp; Resilient Data Storage</p>
          <h2 id="servers-storage-title" class="mt-3 max-w-[750px] text-[clamp(2rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">Enterprise Servers &amp; Storage Solutions</h2>
          <p class="mt-3 max-w-[760px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">Enterprise server and storage technologies designed to support business data management and Data Center requirements.</p>
        </div>
        <div class="flex max-w-full flex-wrap items-center gap-x-2 gap-y-2 bg-white px-3 py-2 font-mono text-[10px] leading-[1.25] text-[#344969] sm:max-w-[440px] sm:justify-end">
          <span class="mr-1 whitespace-nowrap">Authorized Ecosystem:</span>
          <span v-for="brand in ecosystem" :key="brand" class="bg-[#edf3ff] px-2 py-1 font-bold uppercase tracking-[0.04em] text-[#315a8a]">{{ brand }}</span>
        </div>
      </div>

      <article class="mt-10 grid gap-0 rounded-[4px] border border-[#e9eef8] bg-white p-4 shadow-[0_1px_2px_rgba(26,56,95,0.035)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] lg:items-stretch">
        <ProductImagePlaceholder :src="site.productImages.serversStorage.src" :alt="site.productImages.serversStorage.alt" label="Server & storage product" />
        <div class="flex min-w-0 flex-col justify-center px-4 py-6 sm:px-7 lg:px-9">
          <p class="inline-flex self-start items-center gap-1.5 bg-[#edf3ff] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#315a8a]"><span class="size-1.5 rounded-full bg-[#58b7d4]" aria-hidden="true"></span>Hardware Showcase</p>
          <h3 class="mt-4 max-w-[470px] text-[clamp(1.5rem,2.15vw,2.1rem)] leading-[1.14] font-semibold tracking-[-0.035em] text-[#15345d]">Enterprise 2U Multi-Socket Server &amp; Scalable Storage Arrays</h3>
          <p class="mt-3 max-w-[500px] text-[13px] leading-[1.6] text-[#566579] sm:text-[14px]">Field-tested 2U enterprise computing nodes engineered with dual high-core Xeon/EPYC processors, redundant hot-swap power, and all-flash NVMe fabric tiering for high-density virtualization.</p>
          <dl class="mt-5 grid gap-2 sm:grid-cols-2">
            <div class="bg-[#f0f4ff] px-3 py-3">
              <dt class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#45658e]">Chassis Density</dt>
              <dd class="mt-1 font-mono text-[11px] font-semibold text-[#17365f]">1U / 2U / 4U Ready</dd>
            </div>
            <div class="bg-[#f0f4ff] px-3 py-3">
              <dt class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#45658e]">Diagnostics</dt>
              <dd class="mt-1 font-mono text-[11px] font-semibold text-[#17365f]">Active LCD &amp; iDRAC</dd>
            </div>
          </dl>
        </div>
      </article>
      <ServersStorageCards />
    </div>
  </section>
</template>
