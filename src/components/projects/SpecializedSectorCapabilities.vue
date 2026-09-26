<script setup lang="ts">
import { BadgeCheck, Building2, Check, HeartPulse, ShieldCheck, Waypoints } from '@lucide/vue'

const deliveryAssets = [
  { icon: Waypoints, label: 'Full Logical Topology Mapping' },
  { icon: Check, label: 'Optical Link Loss Simulation' },
  { icon: Building2, label: 'Commercial Zone Termination' },
]

const capabilities = [
  {
    icon: ShieldCheck,
    eyebrow: 'Enterprise Defense',
    title: 'Enterprise Cybersecurity & Hardware Deployment',
    description: 'Deploy, turnkey rack installation, and operational clustering of high-throughput FortiGate Next-Generation Firewalls (NGFW). Includes hardware-accelerated IPS/IDS inspection, deep packet inspection (DPI), secure IPsec/SSL VPN gateway setups, and automated threat feed ingestion.',
    detailLabel: 'Core Appliance',
    detailValue: 'Fortinet FortiGate Cluster',
    detailIcon: BadgeCheck,
  },
  {
    icon: HeartPulse,
    eyebrow: 'Medical Excellence',
    title: 'Healthcare Technology & Clinical Networks',
    description: 'End-to-end technical site surveys, specialized hospital information software integration, and isolated clinical network infrastructure deployment. Ensuring non-stop 99.99% availability for patient telemetry, digital radiography (PACS) transport, and electronic health record access.',
    detailLabel: 'Clinical Mandate',
    detailValue: 'PACS & ICU Telemetry Core',
    detailIcon: HeartPulse,
  },
]
</script>

<template>
  <div class="mt-6 space-y-5">
    <article class="grid gap-6 rounded-[5px] border border-[#e7edf6] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:px-7 lg:grid-cols-[minmax(0,1.8fr)_minmax(260px,0.8fr)] lg:items-center lg:gap-10">
      <div>
        <p class="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.11em] text-[#225a91]"><Waypoints class="size-3.5" aria-hidden="true" />Telecommunications &amp; Commercial Zones</p>
        <h3 class="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.035em] text-[#15345d]">FTTH Network Logical Diagrams &amp; Optical Plant Engineering</h3>
        <p class="mt-3 max-w-[850px] text-[12px] leading-[1.6] text-[#526174] sm:text-[13px]">Design of complex Fiber-to-the-Home (FTTH) and Fiber-to-the-Building (FTTB) logical distribution frameworks for large-scale development projects, residential townships, and mixed-use commercial districts. Encompasses OLT aggregation topologies, precise optical split ratios (1:32 / 1:64), and attenuation budget validation.</p>
      </div>
      <div class="bg-[#edf2ff] px-4 py-4 sm:px-5">
        <h4 class="font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#4e6584]">FTTH Delivery Assets</h4>
        <ul class="mt-2.5 space-y-2">
          <li v-for="asset in deliveryAssets" :key="asset.label" class="flex items-start gap-2 text-[12px] font-semibold leading-[1.3] text-[#15345d]"><component :is="asset.icon" class="mt-px size-3.5 shrink-0 text-[#1764a5]" aria-hidden="true" />{{ asset.label }}</li>
        </ul>
      </div>
    </article>

    <div class="grid gap-5 md:grid-cols-2">
      <article v-for="capability in capabilities" :key="capability.title" class="flex min-w-0 flex-col rounded-[5px] border border-[#e7edf6] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:px-7">
        <p class="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.11em] text-[#225a91]"><component :is="capability.icon" class="size-3.5" aria-hidden="true" />{{ capability.eyebrow }}</p>
        <h3 class="mt-2 text-[21px] font-semibold leading-[1.2] tracking-[-0.035em] text-[#15345d]">{{ capability.title }}</h3>
        <p class="mt-3 text-[12px] leading-[1.6] text-[#526174] sm:text-[13px]">{{ capability.description }}</p>
        <div class="mt-auto pt-5">
          <div class="flex items-center justify-between gap-3 bg-[#edf2ff] px-4 py-3 text-[#15345d]">
            <div>
              <p class="font-mono text-[10px] text-[#64748b]">{{ capability.detailLabel }}</p>
              <p class="mt-0.5 text-[12px] font-semibold">{{ capability.detailValue }}</p>
            </div>
            <component :is="capability.detailIcon" class="size-4 shrink-0 text-[#1764a5]" aria-hidden="true" />
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
