<script setup lang="ts">
import { Hourglass } from '@lucide/vue'

const partners = [
  {
    name: 'VSTECS',
    specialty: 'Authorized Channel Partner',
    description: 'Enterprise hardware distribution, certified logistical fulfillment, and volume component sourcing.',
  },
  {
    name: 'Cisco',
    specialty: 'Enterprise Networking & Wireless',
    description: 'Catalyst switching, enterprise routing engines, and high-density industrial Wi-Fi controllers.',
  },
  {
    name: 'Fortinet',
    specialty: 'Security Systems & Fabric',
    description: 'FortiGate next-generation security, FortiAnalyzer telemetry, and unified perimeter defense.',
  },
  {
    name: 'Dell Technologies',
    specialty: 'Compute & Storage Assets',
    description: 'PowerEdge multi-node server infrastructures and high-throughput SAN/NAS enterprise storage arrays.',
  },
  {
    name: 'HPE',
    specialty: 'ProLiant Compute Engine',
    description: 'Mission-critical high-compute blades and enterprise virtualization foundations.',
  },
  {
    name: 'Huawei',
    specialty: 'Enterprise Core & Storage',
    description: 'CloudEngine data center network switches, OceanStor optical storage, and carrier-grade transport.',
  },
  {
    name: 'Hikvision',
    specialty: 'Surveillance & Access Control',
    description: 'AI-enabled video surveillance, integrated NVR systems, and facility physical access controllers.',
  },
  {
    name: 'Ruijie Networks',
    specialty: 'Enterprise Wi-Fi & Gateway',
    description: 'Smart cloud-managed campus access points and carrier routing gateways for hospitality and branch hubs.',
  },
  {
    name: 'Yeastar',
    specialty: 'VoIP PBX & Unified Comms',
    description: 'High-capacity P-Series VoIP PBX appliances, softphone engines, and multi-site SIP trunking.',
  },
]
</script>

<template>
  <section id="project-partners" aria-labelledby="project-partners-title" class="scroll-mt-20 bg-[#fcfdff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="mx-auto max-w-[800px] text-center">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">06 / Global Alliances</p>
        <h2 id="project-partners-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Technology Partners</h2>
        <p class="mx-auto mt-3 max-w-[770px] text-[15px] leading-[1.6] text-[#485668] sm:text-[16px]">CyNetX collaborates with world-class original equipment manufacturers to engineer reliable, enterprise-grade architectures across Southeast Asia.</p>
      </div>

      <ul class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="partner in partners" :key="partner.name" class="info-tile flex min-w-0 flex-col rounded-[5px] bg-[#eef3ff] px-5 py-5 sm:px-6 sm:py-6">
          <h3 class="text-[19px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#15345d]">{{ partner.name }}</h3>
          <p class="mt-1.5 font-mono text-[10px] font-semibold tracking-[0.05em] text-[#1764a5]">{{ partner.specialty }}</p>
          <p class="mt-3 text-[13px] leading-[1.55] text-[#526174] sm:text-[14px]">{{ partner.description }}</p>
        </li>
      </ul>

      <div class="mt-6 flex flex-col gap-4 rounded-[5px] bg-[#dfe8ff] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div class="flex min-w-0 items-start gap-3 sm:items-center">
          <span class="flex size-9 shrink-0 items-center justify-center bg-white text-[#1764a5]"><Hourglass class="size-4" :stroke-width="1.8" aria-hidden="true" /></span>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h3 class="text-[17px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#15345d]">Palo Alto Networks</h3>
              <span class="bg-white px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.07em] text-[#426590]">Strategic Evaluation Underway</span>
            </div>
            <p class="mt-1.5 max-w-[850px] text-[12px] leading-[1.5] text-[#445a76]">Partnership onboarding in progress: CyNetX is currently undergoing technical validation, engineer specialization, and alignment phases for the Palo Alto Networks next-generation cybersecurity framework.</p>
          </div>
        </div>
        <span class="self-start whitespace-nowrap bg-white px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.04em] text-[#1764a5] sm:self-center">Status: In Progress</span>
      </div>
    </div>
  </section>
</template>
