<script setup lang="ts">
import { ArrowRight, BadgeCheck, ClipboardList, Headset, MessageSquare, PhoneCall, Server } from '@lucide/vue'
import { site } from '@/config/site'

const specs = [
  { label: 'Seat Capacity', value: '450+ Concurrent Seats from 12+ Branches' },
  { label: 'PBX Topology', value: 'Dual Appliance Cluster Servers' },
  { label: 'Codecs & Audio', value: 'Opus & G.722 Wideband HD Audio' },
  { label: 'Security Policy', value: 'Encrypted SIP & TLS Signaling' },
  { label: 'Routing Logic', value: 'IVR, Multi-Level Skill ACD & CRM Recording' },
  { label: 'Hardware Deployed', value: 'Enterprise IP-PBX & Touchscreen Phones' },
]

const capabilities = [
  {
    icon: Headset,
    title: 'Call Center Systems',
    description: 'Intelligent Automatic Call Distribution (ACD) queues, supervisor real-time monitoring consoles, dynamic interactive voice response (IVR), and comprehensive recording telemetry.',
    action: 'Explore Contact Centers',
    href: '/solutions/#communications',
  },
  {
    icon: Server,
    title: 'IP-PBX Engines',
    description: 'On-premise appliance and cloud-hybrid PBX deployments supporting high-density SIP trunking, automatic redundancy failover, and branch-office network routing.',
    action: 'Explore PBX Platforms',
    href: '/products/#telephony-equipment',
  },
  {
    icon: PhoneCall,
    title: 'VoIP Telephony',
    description: 'High-fidelity wideband Opus/G.722 voice codecs, executive touchscreen video desktop phones, hardened zero-provisioning templates, and rich infrastructure design.',
    action: 'View Voice Deployments',
    href: '/products/#telephony-equipment',
  },
  {
    icon: MessageSquare,
    title: 'Unified Platforms',
    description: 'Mobile extension presence, cross-platform softphones (Windows, macOS, iOS, Android), web conferencing bridges, and synchronized CRM databases across branch networks.',
    action: 'Explore Unified Platforms',
    href: '/solutions/#communications',
  },
]
</script>

<template>
  <section id="call-center-project" aria-labelledby="call-center-project-title" class="scroll-mt-20 bg-[#fcfdff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="max-w-[920px]">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#225a91]">03 / Telephony &amp; Collaboration <span class="ml-2 inline-block h-px w-10 align-middle bg-[#1764a5]" aria-hidden="true"></span></p>
        <h2 id="call-center-project-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Call Center &amp; Unified Communications</h2>
        <p class="mt-3 max-w-[790px] text-[15px] leading-[1.6] text-[#485668] sm:text-[16px]">CyNetX has designed, deployed and provided Call Center &amp; Unified Communications systems for multiple financial, corporate, and customer service organizations across Myanmar.</p>
      </div>

      <article class="mt-9 grid overflow-hidden rounded-[10px] border border-[#e5ebf4] bg-white shadow-[0_4px_12px_rgba(28,56,91,0.08)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
        <div class="relative min-h-[390px] overflow-hidden bg-[#183750] lg:min-h-[580px]">
          <img :src="site.projectImages.callCenter.src" :alt="site.projectImages.callCenter.alt" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <span class="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-[#0a3d53]/95 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#9de9ec]"><span class="size-1.5 rounded-full bg-[#70dbe1]" aria-hidden="true"></span>Live Projects Telephony</span>
          <div class="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-white/95 px-4 py-3 font-mono text-[10px] font-semibold tracking-[0.04em] text-[#375471]">
            <span>Concurrent Session SLA</span>
            <span class="text-[#1764a5]">Illustrative Field Image</span>
          </div>
        </div>

        <div class="flex min-w-0 flex-col px-5 py-6 sm:px-7 lg:px-9 lg:py-8">
          <div class="flex flex-wrap gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.07em] text-[#315a8a]">
            <span class="bg-[#eaf0ff] px-2 py-1.5">Project Type: Enterprise Contact Center &amp; Hybrid IP-PBX</span>
            <span class="bg-[#eaf0ff] px-2 py-1.5">Ref: CYN-VOIP-213</span>
          </div>
          <h3 class="mt-5 max-w-[700px] text-[clamp(1.55rem,2.2vw,2.15rem)] font-bold leading-[1.13] tracking-[-0.035em] text-[#15345d]">Multi-Branch Financial Group Unified Telephony &amp; Customer Contact Center</h3>
          <p class="mt-3 max-w-[760px] text-[13px] leading-[1.6] text-[#526174] sm:text-[14px]">Architecture, turnkey deployment, and multi-site SIP trunk interconnect for a prominent banking and microfinance institution, supporting 450+ concurrent customer service agents, automated queue analytics, and omni-channel supervisor telemetry.</p>

          <div class="mt-6 bg-[#edf2ff] px-4 py-4 sm:px-5">
            <h4 class="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#225a91]"><ClipboardList class="size-3.5" aria-hidden="true" />Structured Project Data &amp; Telephony Specs</h4>
            <dl class="mt-3 grid gap-x-6 gap-y-0 sm:grid-cols-2">
              <div v-for="spec in specs" :key="spec.label" class="grid grid-cols-[minmax(95px,0.75fr)_minmax(0,1.25fr)] gap-2 border-t border-[#dce5f7] py-2 text-[11px] leading-[1.35] sm:grid-cols-[minmax(85px,0.75fr)_minmax(0,1.25fr)]">
                <dt class="text-[#566579]">{{ spec.label }}</dt>
                <dd class="font-semibold text-[#15345d]">{{ spec.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-[#e5ebf4] pt-5 text-[11px]">
            <p class="inline-flex items-center gap-2 font-mono font-semibold text-[#1764a5]"><BadgeCheck class="size-4 shrink-0" aria-hidden="true" />Commissioned &amp; Live / 24/7/365 Yangon Support SLA</p>
            <span class="bg-[#c5f7ec] px-2 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#0b5e60]">Live Traffic Active</span>
          </div>
        </div>
      </article>

      <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="capability in capabilities" :key="capability.title" class="info-tile flex min-w-0 flex-col rounded-[5px] bg-[#eaf0ff] px-5 py-6 sm:px-6">
          <span class="flex size-10 items-center justify-center bg-[#0b315e] text-[#a6e7f2]"><component :is="capability.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" /></span>
          <h3 class="mt-5 text-[19px] font-semibold leading-[1.17] tracking-[-0.035em] text-[#15345d]">{{ capability.title }}</h3>
          <p class="mt-3 text-[13px] leading-[1.55] text-[#526174] sm:text-[14px]">{{ capability.description }}</p>
          <a :href="capability.href" class="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-6 text-[11px] font-semibold text-[#17609a] hover:text-[#0b315b] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]">{{ capability.action }} <ArrowRight class="size-3.5" aria-hidden="true" /></a>
        </article>
      </div>

      <div class="mt-9 flex flex-col gap-5 rounded-[5px] bg-[#082d58] px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#83cedf]">Deployment Benchmark</p>
          <h3 class="mt-1 text-[20px] font-semibold leading-[1.2] tracking-[-0.03em]">Reliable High-Volume Voice Pipelines</h3>
          <p class="mt-2 max-w-[800px] text-[12px] leading-[1.5] text-[#abc2da]">From regional financial hotlines and logistics hubs to customer care divisions, our unified communications frameworks enable zero dropped sessions and scalable QoS routing.</p>
        </div>
        <div class="flex shrink-0 flex-wrap gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#9ce2e6]">
          <span class="bg-[#134578] px-3 py-2">SIP/RTP <small class="block text-[9px] font-normal normal-case tracking-normal text-[#c4d9e9]">Encrypted SRTP</small></span>
          <span class="bg-[#134578] px-3 py-2">24/7/365 <small class="block text-[9px] font-normal normal-case tracking-normal text-[#c4d9e9]">Telephony SLA</small></span>
        </div>
      </div>
    </div>
  </section>
</template>
