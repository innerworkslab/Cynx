<script setup lang="ts">
import { MessageCircleMore } from '@lucide/vue'

const partners = [
  { name: 'VSTECS', specialty: 'Authorized Channel' },
  { name: 'CISCO', specialty: 'Networking Solutions' },
  { name: 'FORTINET', specialty: 'Security Systems' },
  { name: 'DELL TECH', specialty: 'Servers & Storage' },
  { name: 'HPE', specialty: 'Compute & Network' },
  { name: 'HUAWEI', specialty: 'Enterprise Systems' },
  { name: 'HIKVISION', specialty: 'Physical Security' },
  { name: 'RUIJIE', specialty: 'Enterprise Wi-Fi' },
  { name: 'YEASTAR', specialty: 'VoIP & Telephony' },
  { name: 'NetApp', specialty: 'Storage Fabrics' },
  { name: 'Yealink', specialty: 'Unified Communications' },
  { name: 'Synology', specialty: 'Network Storage' },
]
</script>

<template>
  <section id="partners" aria-labelledby="partners-title" class="scroll-mt-20 bg-[#f8f9fb] section-space">
    <div class="site-container">
      <div class="mx-auto max-w-[760px] text-center">
        <p class="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#225a91]">Our Technology Partners</p>
        <h2 id="partners-title" class="mt-2 text-[clamp(2rem,3.1vw,3rem)] leading-[1.08] font-bold tracking-[-0.045em] text-[#17365f]">
          Working with Global Technology <span class="sm:block">Leaders</span>
        </h2>
        <p class="mx-auto mt-4 max-w-[650px] text-[15px] leading-[1.6] text-[#566579] sm:text-[16px]">CyNetX works with globally recognized technology brands to deliver enterprise IT infrastructure, cybersecurity, servers, networking and communications solutions.</p>
      </div>

      <ul class="section-content-gap grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4 xl:grid-cols-6">
        <li v-for="partner in partners" :key="partner.name" class="service-card flex min-h-[94px] min-w-0 flex-col items-center justify-center rounded-[3px] border border-[#eef2f8] bg-white px-3 py-4 text-center shadow-[0_1px_2px_rgba(26,56,95,0.025)]">
          <h3 class="text-[16px] leading-[1.2] font-bold tracking-[-0.025em] text-[#17365f] sm:text-[18px]">{{ partner.name }}</h3>
          <p class="mt-1.5 font-mono text-[9px] leading-[1.35] tracking-[0.02em] text-[#49586d] sm:text-[10px]">{{ partner.specialty }}</p>
        </li>
      </ul>

      <div class="mt-4 flex flex-col gap-4 rounded-[3px] bg-[#edf2fc] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div class="flex items-start gap-3 sm:items-center">
          <MessageCircleMore class="mt-0.5 size-5 shrink-0 text-[#1764a5] sm:mt-0" :stroke-width="1.8" aria-hidden="true" />
          <div>
            <h3 class="text-[16px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#17365f]">Palo Alto Networks</h3>
            <p class="mt-1 text-[13px] leading-[1.5] text-[#566579]">Partnership onboarding in progress — strategic evaluation and onboarding underway for high-tier cyber intelligence suites.</p>
          </div>
        </div>
        <span class="self-start whitespace-nowrap rounded-[2px] bg-[#17365f] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-white sm:self-center">Onboarding Active</span>
      </div>
    </div>
  </section>
</template>
