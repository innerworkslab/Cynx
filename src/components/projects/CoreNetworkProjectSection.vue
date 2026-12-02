<script setup lang="ts">
import { BadgeCheck, ClipboardList } from '@lucide/vue'
import { site } from '@/config/site'
import CoreNetworkCapabilities from './CoreNetworkCapabilities.vue'

const specs = [
  { label: 'Project Scope', value: 'Tier-3 Commercial Core & Distribution' },
  { label: 'Network Topology', value: 'Dual Spine L3 Redundant Fabric (BGP/OSPF)' },
  { label: 'Physical Medium', value: '10G/40G Single-mode Optical & Cat.6A LSZH' },
  { label: 'Port Density', value: '1,800+ Active 802.1X Endpoints' },
  { label: 'Operational SLA', value: '99.99% Core Operational Uptime' },
  { label: 'Hardware Deployed', value: 'Modular Switches & CWDM Transceivers' },
]
</script>

<template>
  <section id="core-network-project" aria-labelledby="core-network-project-title" class="scroll-mt-20 bg-[#f8faff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-end lg:gap-14">
        <div>
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#225a91]">02 / Core Architecture <span class="ml-2 inline-block h-px w-10 align-middle bg-[#1764a5]" aria-hidden="true"></span></p>
          <h2 id="core-network-project-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Core Network Infrastructure</h2>
        </div>
        <p class="max-w-[650px] text-[15px] leading-[1.6] text-[#485668] sm:text-[16px]">CyNetX has successfully designed, deployed and provided comprehensive Core Network Infrastructure solutions for commercial towers, enterprise headquarters, and high-density industrial sites across Myanmar.</p>
      </div>

      <article id="delivered-projects" class="mt-9 grid scroll-mt-24 overflow-hidden rounded-[10px] border border-[#e5ebf4] bg-white shadow-[0_4px_12px_rgba(28,56,91,0.08)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
        <div class="relative min-h-[390px] overflow-hidden bg-[#102f43] lg:min-h-[580px]">
          <img :src="site.projectImages.coreNetwork.src" :alt="site.projectImages.coreNetwork.alt" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <span class="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-[#0a3d53]/95 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#9de9ec]"><span class="size-1.5 rounded-full bg-[#70dbe1]" aria-hidden="true"></span>Verified Deployment</span>
          <div class="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-white/95 px-4 py-3 font-mono text-[10px] font-semibold tracking-[0.04em] text-[#375471]">
            <span>Field Installation Audit</span>
            <span class="text-[#1764a5]">Illustrative Field Image</span>
          </div>
        </div>

        <div class="flex min-w-0 flex-col px-5 py-6 sm:px-7 lg:px-9 lg:py-8">
          <div class="flex flex-wrap gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.07em] text-[#315a8a]">
            <span class="bg-[#eaf0ff] px-2 py-1.5">Project Type: Enterprise L3 Spine-Leaf / Core Backbone</span>
            <span class="bg-[#eaf0ff] px-2 py-1.5">Ref: CYN-NET-084</span>
          </div>
          <h3 class="mt-5 max-w-[700px] text-[clamp(1.55rem,2.2vw,2.15rem)] font-bold leading-[1.13] tracking-[-0.035em] text-[#15345d]">National Multi-Tenant Commercial Tower Core Backbone &amp; High-Density Distribution</h3>
          <p class="mt-3 max-w-[760px] text-[13px] leading-[1.6] text-[#526174] sm:text-[14px]">Full-scale design and turnkey deployment of carrier-neutral L3 switching fabrics, redundant spine-and-leaf topology, single-mode fiber risers, and secure 802.1X tenant network segmentation for an elite 28-story Yangon corporate facility.</p>

          <div class="mt-6 bg-[#edf2ff] px-4 py-4 sm:px-5">
            <h4 class="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#225a91]"><ClipboardList class="size-3.5" aria-hidden="true" />Structured Project Data &amp; Technical Specs</h4>
            <dl class="mt-3 grid gap-x-6 gap-y-0 sm:grid-cols-2">
              <div v-for="spec in specs" :key="spec.label" class="grid grid-cols-[minmax(95px,0.75fr)_minmax(0,1.25fr)] gap-2 border-t border-[#dce5f7] py-2 text-[11px] leading-[1.35] sm:grid-cols-[minmax(85px,0.75fr)_minmax(0,1.25fr)]">
                <dt class="text-[#566579]">{{ spec.label }}</dt>
                <dd class="font-semibold text-[#15345d]">{{ spec.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-[#e5ebf4] pt-5 text-[11px]">
            <p class="inline-flex items-center gap-2 font-mono font-semibold text-[#1764a5]"><BadgeCheck class="size-4 shrink-0" aria-hidden="true" />Commissioned &amp; Operational Under CyNetX Managed Care</p>
            <span class="bg-[#c5f7ec] px-2 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#0b5e60]">SLA Tier: Platinum 24/7</span>
          </div>
        </div>
      </article>
      <CoreNetworkCapabilities />
    </div>
  </section>
</template>
