<script setup lang="ts">
import { ArrowRight, Cable, Network, PhoneCall, Server, ShieldCheck } from '@lucide/vue'

const products = [
  {
    title: 'Enterprise Servers & Storage',
    description: 'Rackmount servers, enterprise SAN/NAS storage arrays, and hyper-converged appliances for demanding enterprise workloads.',
    icon: Server,
    infoLabel: 'Key Partners',
    infoText: 'Dell Technologies · HPE · Huawei · NetApp',
    features: ['Multi-Socket Compute Units', 'Flash Storage Arrays (NVMe)', 'Disaster Recovery Storage Nodes'],
  },
  {
    title: 'Enterprise Networking Devices',
    description: 'Core switches, aggregation routers, access PoE switches, and high-concurrency enterprise WiFi access points.',
    icon: Network,
    infoLabel: 'Key Partners',
    infoText: 'Cisco · Aruba · Ruijie · Fortinet · Huawei',
    features: ['L2/L3 Managed Modular Switches', 'Wi-Fi 6 & Wi-Fi 6E Indoor/Outdoor APs', 'Cloud & On-Premise Controllers'],
  },
  {
    title: 'Advanced Security Appliances',
    description: 'Next-generation firewalls, intrusion prevention systems (IPS), web application firewalls, and endpoint protection infrastructure.',
    icon: ShieldCheck,
    infoLabel: 'Core Hardware',
    infoText: 'Fortinet FortiGate · Enterprise UTM Firewalls',
    features: ['High-Throughput NGFW Gateways', 'Encrypted VPN & Zero-Trust SASE', 'Unified Threat Intelligence Feeds'],
  },
  {
    title: 'Call Center & Telephony Equipment',
    description: 'Dedicated IP-PBX hardware appliances, enterprise executive VoIP handsets, conference room phones, and call center headsets.',
    icon: PhoneCall,
    infoLabel: 'Key Partners',
    infoText: 'Yeastar · Leading VoIP Brands',
    features: ['Hybrid IP-PBX Appliance Units', 'HD Voice Telephony Terminals', 'Acoustic Noise-Canceling Headsets'],
  },
]

const infrastructureGroups = [
  {
    title: 'FTTH Optical Systems',
    description: 'Armored optical fiber, drop cables, PLC splitters, patch panels, and fusion accessories.',
  },
  {
    title: 'Server Enclosures',
    description: '42U/48U intelligent data center cabinets, rack PDUs, cable management trays and cooling ducts.',
  },
]
</script>

<template>
  <section id="products" aria-labelledby="products-title" class="scroll-mt-20 bg-[#f3f6ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[800px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Our Technology Portfolio</p>
          <h2 id="products-title" class="mt-2 text-[clamp(2rem,3.1vw,3rem)] leading-[1.08] font-bold tracking-[-0.045em] text-[#17365f]">Enterprise Technology Products</h2>
          <p class="mt-3 max-w-[760px] text-[14px] leading-[1.6] text-[#566579] sm:text-[15px]">CyNetX supplies reliable, industry-standard enterprise technology equipment supported by certified professional engineers and guaranteed after-sales technical support.</p>
        </div>
        <a href="/products/" class="inline-flex shrink-0 items-center gap-1.5 self-start text-[12px] font-semibold text-[#15558c] hover:text-[#0b315b] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a90d4] sm:mb-1 sm:self-auto">
          Explore Products <ArrowRight class="size-4" aria-hidden="true" />
        </a>
      </div>

      <div id="product-grid" class="mt-10 grid scroll-mt-24 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        <article v-for="product in products" :key="product.title" class="flex min-w-0 flex-col rounded-[4px] bg-white px-6 py-6 shadow-[0_1px_0_rgba(28,65,110,0.03)] sm:px-7 sm:py-7 xl:min-h-[440px]">
          <component :is="product.icon" class="size-6 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
          <h3 class="mt-4 text-[22px] leading-[1.12] font-semibold tracking-[-0.035em] text-[#15345d] sm:text-[23px]">{{ product.title }}</h3>
          <p class="mt-3 text-[13px] leading-[1.55] text-[#566579] sm:text-[14px]">{{ product.description }}</p>
          <div class="mt-4 bg-[#f0f4ff] px-3 py-3 font-mono text-[#274d78]">
            <p class="text-[9px] font-bold uppercase tracking-[0.14em]">{{ product.infoLabel }}</p>
            <p class="mt-1 text-[10px] leading-[1.4] font-semibold sm:text-[11px]">{{ product.infoText }}</p>
          </div>
          <ul class="mt-4 space-y-1 text-[12px] leading-[1.4] text-[#49586d] sm:text-[13px]">
            <li v-for="feature in product.features" :key="feature" class="before:mr-1.5 before:content-['•']">{{ feature }}</li>
          </ul>
          <span class="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[10px] font-semibold text-[#17609a]">Hardware Tier A <ArrowRight class="size-3" aria-hidden="true" /></span>
        </article>

        <article class="flex min-w-0 flex-col rounded-[4px] bg-white px-6 py-6 shadow-[0_1px_0_rgba(28,65,110,0.03)] sm:px-7 sm:py-7 md:col-span-2 xl:min-h-[335px] xl:self-start">
          <Cable class="size-6 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
          <h3 class="mt-4 text-[22px] leading-[1.12] font-semibold tracking-[-0.035em] text-[#15345d] sm:text-[23px]">Infrastructure &amp; Cabling Products</h3>
          <p class="mt-3 text-[13px] leading-[1.55] text-[#566579] sm:text-[14px]">Certified Category 6/6A copper cabling, single-mode and multi-mode optical fiber reels, ODF splice cassettes, server racks, and PDUs.</p>
          <div class="mt-5 grid gap-3 sm:grid-cols-2">
            <div v-for="group in infrastructureGroups" :key="group.title" class="bg-[#f0f4ff] px-3 py-3 text-[#274d78]">
              <h4 class="font-mono text-[9px] font-bold uppercase tracking-[0.14em]">{{ group.title }}</h4>
              <p class="mt-1 text-[11px] leading-[1.45] text-[#455a73] sm:text-[12px]">{{ group.description }}</p>
            </div>
          </div>
          <span class="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[10px] font-semibold text-[#17609a]">Hardware Tier A <ArrowRight class="size-3" aria-hidden="true" /></span>
        </article>
      </div>
    </div>
  </section>
</template>
