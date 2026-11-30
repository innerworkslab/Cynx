<script setup lang="ts">
import { Network, Waypoints, Wifi } from '@lucide/vue'
import { site } from '@/config/site'

const capabilities = [
  {
    title: 'Core Layer Architecture',
    subtitle: 'High-Throughput Aggregation Backbone',
    description: 'Design of sovereign spinal network switches, fault-tolerant spanning-tree variants (MSTP/RSTP), BGP/OSPF dynamic routing, and redundant dual-supervisor chassis configurations engineered to eliminate single points of failure.',
    icon: Network,
    iconClass: 'bg-[#173e75]',
  },
  {
    title: 'Core-to-Access Integration',
    subtitle: 'Deterministic Edge Distribution & 802.1Q Segregation',
    description: 'Granular VLAN segmentation, Port-Security hardening, 802.1X policy enforcement, and aggregated 10G/40G fiber uplinks linking access distribution cabinets to the enterprise datacenter core.',
    icon: Waypoints,
    iconClass: 'bg-[#1764a5]',
  },
  {
    title: 'Campus WiFi & FTTH Networks',
    subtitle: 'High-Density Wireless & Optical Distribution',
    description: 'Complete FTTH OLT/ODF topological blueprints with passive optical splitters for private commercial estates alongside central controller-managed Wi-Fi 6/6E radio distribution for seamless high-density client roaming.',
    icon: Wifi,
    iconClass: 'bg-[#12656b]',
  },
]
</script>

<template>
  <section id="network-core" aria-labelledby="network-core-title" class="bg-[#f9faff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="max-w-[790px]">
        <h2 id="network-core-title" class="text-[clamp(2.1rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.05em] text-[#17365f]">Network Core Infrastructure &amp; Engineering</h2>
        <p class="mt-3 max-w-[770px] text-[16px] leading-[1.6] text-[#485668]">CyNetX designs and constructs reliable, high-performance network infrastructure for organizations requiring deterministic latency, rock-solid uptime, and scalable campus/metro connectivity.</p>
      </div>

      <div class="mt-9 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,.95fr)] lg:items-stretch">
        <div class="grid gap-4">
          <article v-for="capability in capabilities" :key="capability.title" class="info-tile min-w-0 bg-white px-5 py-5 shadow-[0_1px_3px_rgba(26,56,95,0.035)] sm:px-6 sm:py-6">
            <div class="flex items-start gap-3">
              <span class="flex size-10 shrink-0 items-center justify-center text-white" :class="capability.iconClass"><component :is="capability.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" /></span>
              <div class="min-w-0">
                <h3 class="text-[20px] leading-[1.15] font-semibold tracking-[-0.035em] text-[#15345d]">{{ capability.title }}</h3>
                <p class="mt-1 font-mono text-[11px] font-semibold tracking-[0.03em] text-[#17609a]">{{ capability.subtitle }}</p>
              </div>
            </div>
            <p class="mt-4 text-[14px] leading-[1.6] text-[#566579]">{{ capability.description }}</p>
          </article>
        </div>

        <figure class="info-tile relative isolate min-h-[360px] overflow-hidden rounded-[3px] bg-[#c9daeb] lg:h-full">
          <img :src="site.facilityImage.src" :alt="site.facilityImage.alt" loading="lazy" class="absolute inset-0 h-full w-full object-cover" />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061b35]/70 via-transparent to-transparent" aria-hidden="true"></div>
          <figcaption class="absolute inset-x-0 bottom-0 px-4 pb-4 pt-12 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white">Illustrative View // Fiber Distribution Core</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
