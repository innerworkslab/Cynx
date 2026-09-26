<script setup lang="ts">
import { Building2, Network, Radio, Waypoints, Wifi } from '@lucide/vue'
import CoreAccessTopology from './CoreAccessTopology.vue'
import { site } from '@/config/site'

const capabilities = [
  {
    title: 'Core Layer Architecture',
    subtitle: 'High-Throughput Aggregation Backbone',
    badge: 'L3 Redundancy',
    description: 'Design of sovereign spinal network switches, fault-tolerant spanning-tree variants (MSTP/RSTP), BGP/OSPF dynamic routing, and redundant dual-supervisor chassis configurations engineered to eliminate single points of failure.',
    icon: Network,
    iconClass: 'bg-[#173e75]',
  },
  {
    title: 'Core-to-Access Integration',
    subtitle: 'Deterministic Edge Distribution & 802.1Q Segregation',
    badge: 'PoE+ Stacking',
    description: 'Granular VLAN segmentation, Port-Security hardening, 802.1X policy enforcement, and aggregated 10G/40G fiber uplinks linking access distribution cabinets to the enterprise datacenter core.',
    icon: Waypoints,
    iconClass: 'bg-[#1764a5]',
  },
  {
    title: 'Campus WiFi & FTTH Networks',
    subtitle: 'High-Density Wireless & Optical Distribution',
    badge: 'GPON / Wi-Fi 6E',
    description: 'Complete FTTH OLT/ODF topological blueprints with passive optical splitters for private commercial estates alongside central controller-managed Wi-Fi 6/6E radio distribution for seamless high-density client roaming.',
    icon: Wifi,
    iconClass: 'bg-[#12656b]',
  },
]

const applications = [
  {
    title: 'Academic Campus WiFi Systems',
    description: 'CyNetX has designed and deployed campus-wide advanced WiFi Network systems for educational institutions, delivering persistent client connectivity across lecture theatres and outdoor quadrangles.',
    icon: Radio,
  },
  {
    title: 'Commercial FTTH & Mixed Developments',
    description: 'CyNetX has also designed complex FTTH Network Logical Diagrams for commercial zones and large-scale development projects, establishing modular optical distribution architectures.',
    icon: Building2,
  },
]

const engineeringCapabilities = [
  'Network Core Infrastructure',
  'Network Architecture Design',
  'Campus WiFi Network',
  'Core Layer',
  'Access Layer',
  'Core-to-Access Integration',
  'FTTH Network',
  'Network Logical Diagram',
  'Infrastructure Implementation',
]
</script>

<template>
  <section id="network-core" aria-labelledby="network-core-title" class="bg-[#f8faff] py-20 sm:py-24 lg:pt-28 lg:pb-12">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[820px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Infrastructure Tier 01</p>
          <h2 id="network-core-title" class="mt-3 max-w-[820px] text-[clamp(2rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">Network Core Infrastructure &amp; Engineering</h2>
          <p class="mt-3 max-w-[780px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">CyNetX designs and constructs reliable, high-performance network infrastructure for organizations requiring deterministic latency, rock-solid uptime, and scalable campus/metro connectivity.</p>
        </div>
        <span class="self-start bg-[#e9f0ff] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#315d91] sm:mb-1 sm:self-auto">Layer 2/3 Carrier Engineering</span>
      </div>

      <div class="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] lg:items-stretch">
        <div class="grid gap-4">
          <article v-for="capability in capabilities" :key="capability.title" class="min-w-0 bg-white px-5 py-5 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:px-6 sm:py-6">
            <div class="flex items-start gap-3">
              <span class="flex size-10 shrink-0 items-center justify-center text-white" :class="capability.iconClass"><component :is="capability.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" /></span>
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                  <h3 class="text-[20px] leading-[1.15] font-semibold tracking-[-0.035em] text-[#15345d]">{{ capability.title }}</h3>
                  <span class="bg-[#eef3ff] px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-[#45658e]">{{ capability.badge }}</span>
                </div>
                <p class="mt-1 font-mono text-[10px] font-semibold tracking-[0.04em] text-[#17609a] sm:text-[11px]">{{ capability.subtitle }}</p>
              </div>
            </div>
            <p class="mt-4 text-[13px] leading-[1.6] text-[#566579] sm:text-[14px]">{{ capability.description }}</p>
          </article>
        </div>

        <div class="flex min-w-0 flex-col gap-4 bg-white p-5 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#1b4c83]">
            <h3 class="inline-flex items-center gap-2"><Network class="size-4" aria-hidden="true" />Core-to-Access Topology</h3>
            <span>Schematic v2.4</span>
          </div>
          <div class="bg-[#eef3ff] p-2 sm:p-3"><CoreAccessTopology /></div>
          <article v-for="application in applications" :key="application.title" class="bg-[#edf3ff] px-4 py-4">
            <div class="flex items-start gap-2.5">
              <component :is="application.icon" class="mt-0.5 size-4 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
              <div>
                <h4 class="text-[15px] leading-[1.25] font-semibold text-[#15345d]">{{ application.title }}</h4>
                <p class="mt-1 text-[12px] leading-[1.55] text-[#566579] sm:text-[13px]">{{ application.description }}</p>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div class="mt-10 grid items-start gap-6 border-t border-[#dce7fa] pt-8 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]">
        <div>
          <h3 class="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#315d91]">Engineering Capabilities</h3>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li v-for="capability in engineeringCapabilities" :key="capability" class="bg-[#eaf1ff] px-2 py-1 font-mono text-[10px] font-semibold leading-[1.3] tracking-[0.04em] text-[#315a8a] sm:text-[11px]">{{ capability }}</li>
          </ul>
        </div>
        <figure class="relative isolate aspect-[2.5/1] overflow-hidden rounded-[3px] bg-[#0b294e]">
          <img :src="site.facilityImage.src" :alt="site.facilityImage.alt" loading="lazy" class="absolute inset-0 h-full w-full object-cover" />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061b35]/85 via-transparent to-transparent" aria-hidden="true"></div>
          <figcaption class="absolute inset-x-0 bottom-0 px-4 pb-3 pt-8 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-white sm:text-[10px]">Illustrative View // Fiber Distribution Core</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
