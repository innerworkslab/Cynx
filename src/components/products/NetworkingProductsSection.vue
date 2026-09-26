<script setup lang="ts">
import { ArrowRight, Cable, CircleCheck, Network, Router, Wifi } from '@lucide/vue'
import { site } from '@/config/site'
import ProductImagePlaceholder from './ProductImagePlaceholder.vue'

const brands = ['Cisco', 'Aruba', 'Fortinet', 'Huawei', 'Ruijie']

const categories = [
  {
    icon: Network,
    eyebrow: 'Aggregation & Access',
    title: 'Network Switches',
    description: 'L2/L3 managed switches, multi-gigabit PoE+ and 2.5G aggregation, and high-throughput 10G/40G/100G fiber uplink fabrics with deterministic latency.',
    features: ['Stackable backplane links', '802.1X Dynamic VLAN NAC', 'Redundant hot-swap power'],
    action: 'Inquire Switch Models',
    subject: 'Enterprise network switch models',
  },
  {
    icon: Wifi,
    eyebrow: 'Ultra-High Density',
    title: 'Wireless Access Points',
    description: 'Wi-Fi 6/6E enterprise indoor ceiling APs and IP67-rated rugged outdoor access points with hardware wireless LAN controller integration.',
    features: ['OFDMA & MU-MIMO arrays', 'Automated RF optimization', 'Centralized Cloud / On-Prem WLC'],
    action: 'Request RF Heatmap Study',
    subject: 'Wireless RF heatmap study',
  },
  {
    icon: Router,
    eyebrow: 'Carrier Edge & WAN',
    title: 'Connectivity Devices',
    description: 'Carrier-grade edge routers, OLT/ONU fiber distribution units, and SD-WAN branch appliances engineered for multi-WAN failover continuity.',
    features: ['Hardware IPsec crypto engines', 'BGP / OSPF dynamic routing', 'Carrier Ethernet demarcation'],
    action: 'Request WAN Architecture',
    subject: 'WAN architecture consultation',
  },
  {
    icon: Cable,
    eyebrow: 'Modular Components',
    title: 'Networking Hardware',
    description: 'Redundant supervisory engines, modular power chassis, optical transceivers (SFP+, QSFP28), and DAC cables verified for zero link errors.',
    features: ['MSA compliant transceivers', '100G optical loop testing', 'Full compatibility guarantees'],
    action: 'Inquire Optical Spares',
    subject: 'Networking hardware and optical spares',
  },
]
</script>

<template>
  <section id="networking-products" aria-labelledby="networking-products-title" class="scroll-mt-20 bg-[#f3f6ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[750px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">02. Core &amp; Campus Connectivity</p>
          <h2 id="networking-products-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">Enterprise Networking Devices</h2>
          <p class="mt-3 max-w-[750px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">Reliable, high-performance networking equipment for corporate workplaces, educational institutions and large organizations.</p>
        </div>
        <div class="flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-1.5 bg-white px-3 py-2 font-mono text-[10px] leading-[1.25] text-[#344969] sm:max-w-[440px]">
          <span class="mr-1 whitespace-nowrap">Brand Portfolio:</span>
          <span v-for="brand in brands" :key="brand" class="bg-[#edf3ff] px-2 py-1 font-bold uppercase tracking-[0.04em] text-[#315a8a]">{{ brand }}</span>
        </div>
      </div>

      <article class="mt-10 grid overflow-hidden rounded-[4px] border border-[#e7edf9] bg-white shadow-[0_1px_2px_rgba(26,56,95,0.035)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div class="flex min-w-0 flex-col justify-center px-5 py-7 sm:px-7 lg:px-9">
          <p class="inline-flex self-start items-center gap-1.5 bg-[#edf3ff] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#315a8a]"><span class="size-1.5 rounded-full bg-[#58b7d4]" aria-hidden="true"></span>Switch Architecture</p>
          <h3 class="mt-4 max-w-[490px] text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.15] font-semibold tracking-[-0.035em] text-[#15345d]">48-Port L3 Managed Aggregation Switch with 10G/40G Uplinks</h3>
          <p class="mt-3 max-w-[510px] text-[13px] leading-[1.6] text-[#566579] sm:text-[14px]">Non-blocking wire-speed switching fabric with high-density PoE+ budgets, dual redundant PSU, and ultra-low latency SFP+/QSFP uplinks for campus core and enterprise aggregation networks.</p>
          <dl class="mt-5 grid gap-2 sm:grid-cols-2">
            <div class="bg-[#f0f4ff] px-3 py-3">
              <dt class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#45658e]">Port Density</dt>
              <dd class="mt-1 font-mono text-[11px] font-semibold text-[#17365f]">48× 1GbE + 4× 10G SFP+</dd>
            </div>
            <div class="bg-[#f0f4ff] px-3 py-3">
              <dt class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#45658e]">Switching Fabric</dt>
              <dd class="mt-1 font-mono text-[11px] font-semibold text-[#17365f]">176 Gbps Non-Blocking</dd>
            </div>
          </dl>
        </div>
        <div class="p-4 sm:p-5">
          <ProductImagePlaceholder :src="site.productImages.networking.src" :alt="site.productImages.networking.alt" label="Enterprise network switch" kind="network" />
        </div>
      </article>

      <div class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="category in categories" :key="category.title" class="flex min-w-0 flex-col rounded-[4px] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(26,56,95,0.04)] sm:px-6">
          <div class="flex size-9 items-center justify-center bg-[#edf3ff] text-[#174d83]"><component :is="category.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" /></div>
          <p class="mt-5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#225a91]">{{ category.eyebrow }}</p>
          <h3 class="mt-1 text-[19px] font-semibold leading-[1.16] tracking-[-0.035em] text-[#15345d]">{{ category.title }}</h3>
          <p class="mt-3 text-[12px] leading-[1.55] text-[#526174] sm:text-[13px]">{{ category.description }}</p>
          <ul class="mt-5 space-y-1.5 font-mono text-[10px] leading-[1.35] text-[#355779]">
            <li v-for="feature in category.features" :key="feature" class="flex items-start gap-1.5"><CircleCheck class="mt-px size-3 shrink-0 text-[#1764a5]" aria-hidden="true" /><span>{{ feature }}</span></li>
          </ul>
          <a :href="`mailto:${site.contact.email}?subject=${encodeURIComponent(category.subject)}`" class="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-6 text-[11px] font-semibold text-[#17609a] hover:text-[#0b315b] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]">{{ category.action }} <ArrowRight class="size-3.5" aria-hidden="true" /></a>
        </article>
      </div>
    </div>
  </section>
</template>
