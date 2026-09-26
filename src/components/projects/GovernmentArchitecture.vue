<script setup lang="ts">
import { Activity, Database, Eye, Map, Network, ShieldCheck } from '@lucide/vue'

const facilities = [
  {
    label: 'Site: National Operations Facility',
    title: 'Energy & Grid Control Center Command',
    description: 'Implementation of high-availability network backbone and perimeter isolation systems ensuring continuous visibility and deterministic monitoring for electricity energy distribution nodes.',
  },
  {
    label: 'Site: Central NOC Command Facility',
    title: 'Public Sector Cybersecurity & Telemetry Wall',
    description: 'Integration of multi-source telemetry displays, Data Loss Prevention (DLP), and unified intrusion defense supporting cross-departmental E-Government infrastructure.',
  },
]

const architecture = [
  {
    icon: Network,
    title: 'Core Network Infrastructure',
    description: 'Carrier-grade switches, redundant routing paths, and isolated enclaves architecture engineered to maintain state continuity for critical government operations.',
  },
  {
    icon: ShieldCheck,
    title: 'Data Loss Prevention (DLP)',
    description: 'Classification systems, endpoint agent enforcement, and perimeter data loss mitigation to protect sovereign state records and sensitive ministerial files.',
  },
  {
    icon: Activity,
    title: 'Network Monitoring Software (NMS)',
    description: 'Comprehensive SNMPv3 telemetry, automated link failure notifications, real-time bandwidth consumption analytics, and proactive performance dashboards.',
  },
  {
    icon: Eye,
    title: 'Network Security Monitoring (NOC/SOC)',
    description: 'Multi-display command centers, log correlation, anomaly alerts, and structured incident escalation plans for around-the-clock defense against intrusions.',
  },
  {
    icon: Database,
    title: 'ERP Software Solutions',
    description: 'Deployment and network adaptation of enterprise resource software for streamlining internal government workflows, procurement tracking, and administrative governance.',
  },
  {
    icon: Map,
    title: 'GIS Software Solutions',
    description: 'Geographic Information Systems integration enabling high-precision mapping of national power grids, regional fiber distribution loops, and utility assets.',
  },
]
</script>

<template>
  <div class="mt-8">
    <div class="grid gap-5 sm:grid-cols-2">
      <article v-for="facility in facilities" :key="facility.title" class="flex min-w-0 flex-col overflow-hidden rounded-[5px] bg-[#075054]">
        <div class="relative min-h-[190px] bg-[radial-gradient(circle_at_55%_45%,#075359_0%,#003e42_65%,#003438_100%)] px-4 py-4 sm:min-h-[220px]">
          <span class="relative z-10 inline-flex items-center gap-1.5 bg-[#00383c]/85 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.07em] text-[#9af0e6]"><span class="size-1.5 rounded-full bg-[#75e4db]" aria-hidden="true"></span>{{ facility.label }}</span>
          <div class="pointer-events-none absolute inset-x-10 bottom-8 top-10 opacity-20" aria-hidden="true">
            <div class="absolute inset-x-0 top-1/3 h-px bg-[#50c8c5]"></div>
            <div class="absolute inset-x-8 top-2/3 h-px bg-[#50c8c5]"></div>
            <span class="absolute left-1/4 top-1/3 size-2 rounded-full bg-[#8bf4e9] shadow-[0_0_22px_#8bf4e9]"></span>
            <span class="absolute right-1/4 top-2/3 size-2 rounded-full bg-[#8bf4e9] shadow-[0_0_22px_#8bf4e9]"></span>
          </div>
        </div>
        <div class="flex-1 bg-[#075458] px-5 py-5 sm:px-6">
          <h3 class="text-[19px] font-semibold leading-[1.2] tracking-[-0.025em] text-white">{{ facility.title }}</h3>
          <p class="mt-2 text-[12px] leading-[1.55] text-[#acd2d2] sm:text-[13px]">{{ facility.description }}</p>
        </div>
      </article>
    </div>

    <div class="mt-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <h3 class="text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-white">Implemented Government IT &amp; Security Architecture</h3>
      <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#84e5dc]">Compliance: CIS &amp; ISO/IEC 27001</p>
    </div>

    <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="item in architecture" :key="item.title" class="min-w-0 rounded-[5px] bg-[#0b4144] px-5 py-5 sm:px-6">
        <h4 class="flex items-start gap-2 text-[15px] font-semibold leading-[1.25] text-white"><component :is="item.icon" class="mt-0.5 size-4 shrink-0 text-[#7de5df]" :stroke-width="1.8" aria-hidden="true" />{{ item.title }}</h4>
        <p class="mt-3 text-[12px] leading-[1.55] text-[#a8cbd0] sm:text-[13px]">{{ item.description }}</p>
      </article>
    </div>
  </div>
</template>
