<script setup lang="ts">
import { AudioLines, Headset, MessageSquareText, PhoneCall, RadioTower } from '@lucide/vue'

const services = [
  {
    title: 'Call Center Solutions',
    description: 'Automated Call Distribution (ACD), interactive voice response (IVR), real-time queue metrics, whisper coaching, and supervisor dashboard integration.',
    icon: Headset,
  },
  {
    title: 'IP PBX & VoIP Engines',
    description: 'Software and appliance-based IP PBX implementations supporting multi-codec transcoding (G.711, G.729, Opus) and resilient PSTN/GSM gateway fallback.',
    icon: RadioTower,
  },
  {
    title: 'Unified Communications',
    description: 'Bridging desk phone hardware, desktop softphones, smartphone SIP clients, instant messaging, and video collaboration inside a coherent corporate directory.',
    icon: MessageSquareText,
  },
  {
    title: 'Enterprise Telephony',
    description: 'High-availability SIP trunking, site-to-site inter-branch free calling, call recording compliance, and automated night-service routing workflows.',
    icon: PhoneCall,
  },
]

const metrics = [
  {
    title: 'SIP Trunking Redundancy',
    status: 'Dual Active-Passive',
    description: 'Automated DNS SRV failover between national telco carriers with zero session disruption.',
  },
  {
    title: 'Low-Jitter QoS Routing',
    status: 'DSCP EF (46) Marked',
    description: 'Strict priority queuing across Core and Access layers ensuring RTP media preservation during traffic spikes.',
  },
  {
    title: 'Multi-Branch Extension Routing',
    status: '4-Digit Direct Dial',
    description: 'Integrated IPsec site-to-site encrypted voice routing connecting Yangon HQ to regional offices.',
  },
  {
    title: 'Agent Queue Distribution',
    status: 'Round-Robin / Skill',
    description: 'Advanced ring strategy matrix with SLA timer warnings, overflow handling, and VIP routing priorities.',
  },
]
</script>

<template>
  <section id="communications" aria-labelledby="communications-title" class="bg-[#fcfdff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[790px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Communications Tier 03</p>
          <h2 id="communications-title" class="mt-3 max-w-[740px] text-[clamp(2rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">Call Center &amp; Unified Communications</h2>
          <p class="mt-3 max-w-[780px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">CyNetX designs and deploys end-to-end communication solutions including IP PBX systems, VoIP technologies and unified communications platforms. The solutions provide reliable communication channels, improve customer service operations and support internal business workflows.</p>
        </div>
        <span class="self-start bg-[#e9f0ff] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#315d91] sm:mb-1 sm:self-auto">Voice &amp; Real-Time Media</span>
      </div>

      <div class="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] lg:items-stretch">
        <div class="grid gap-4 sm:grid-cols-2">
          <article v-for="service in services" :key="service.title" class="min-w-0 bg-[#f0f4ff] px-5 py-5 sm:px-6 sm:py-6">
            <span class="flex size-9 items-center justify-center bg-[#15558c] text-white"><component :is="service.icon" class="size-4" :stroke-width="1.8" aria-hidden="true" /></span>
            <h3 class="mt-4 text-[20px] leading-[1.15] font-semibold tracking-[-0.035em] text-[#15345d]">{{ service.title }}</h3>
            <p class="mt-3 text-[13px] leading-[1.6] text-[#566579] sm:text-[14px]">{{ service.description }}</p>
          </article>
        </div>

        <aside aria-label="Illustrative voice quality and session metrics" class="flex min-w-0 flex-col rounded-[5px] bg-[#eaf1ff] p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#c9d9f1] pb-4 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#315d91]">
            <span class="inline-flex items-center gap-2"><AudioLines class="size-4" aria-hidden="true" />Voice QoS &amp; Session Metrics</span>
            <span>Active Protocol</span>
          </div>
          <ul class="mt-3 space-y-2">
            <li v-for="metric in metrics" :key="metric.title" class="bg-white px-4 py-3">
              <div class="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 font-mono text-[10px] font-bold uppercase tracking-[0.07em]">
                <p class="text-[#344969]">{{ metric.title }}</p>
                <p class="text-[#17609a]">{{ metric.status }}</p>
              </div>
              <p class="mt-1.5 text-[12px] leading-[1.45] text-[#566579] sm:text-[13px]">{{ metric.description }}</p>
            </li>
          </ul>
          <div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#365a86]">
            <span>Communication Infrastructure</span>
            <span>Deployment Ready</span>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
