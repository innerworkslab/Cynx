<script setup lang="ts">
import { Headset, MessageSquareText, PhoneCall, RadioTower } from '@lucide/vue'

const services = [
  { title: 'Call Center Solutions', description: 'Automated Call Distribution (ACD), interactive voice response (IVR), real-time queue metrics, whisper coaching, and supervisor dashboard integration.', icon: Headset },
  { title: 'IP PBX & VoIP Engines', description: 'Software and appliance-based IP PBX implementations supporting multi-codec transcoding (G.711, G.729, Opus) and resilient PSTN/GSM gateway fallback.', icon: RadioTower },
  { title: 'Unified Communications', description: 'Bridging desk phone hardware, desktop softphones, smartphone SIP clients, instant messaging, and video collaboration inside a coherent corporate directory.', icon: MessageSquareText },
  { title: 'Enterprise Telephony', description: 'High-availability SIP trunking, site-to-site inter-branch free calling, call recording compliance, and automated night-service routing workflows.', icon: PhoneCall },
]
</script>

<template>
  <section id="communications" aria-labelledby="communications-title" class="bg-[#fcfdff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="max-w-[810px]">
        <h2 id="communications-title" class="text-[clamp(2.1rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.05em] text-[#17365f]">Call Center &amp; Unified Communications</h2>
        <p class="mt-3 max-w-[790px] text-[16px] leading-[1.6] text-[#485668]">CyNetX designs and deploys end-to-end communication solutions including IP PBX systems, VoIP technologies and unified communications platforms. The solutions provide reliable communication channels, improve customer service operations and support internal business workflows.</p>
      </div>
      <div class="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <article v-for="service in services" :key="service.title" class="info-tile flex min-w-0 flex-col bg-[#eef3ff] px-5 py-6 hover:bg-[#e7efff] sm:min-h-[310px] sm:px-6 sm:py-7">
          <component :is="service.icon" class="size-6 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
          <h3 class="mt-5 text-[20px] leading-[1.17] font-semibold tracking-[-0.035em] text-[#15345d]">{{ service.title }}</h3>
          <p class="mt-5 text-[14px] leading-[1.6] text-[#566579]">{{ service.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
