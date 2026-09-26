<script setup lang="ts">
import { ArrowRight, Check, Headset, Mic, PhoneCall } from '@lucide/vue'
import { site } from '@/config/site'

const brands = ['Yeastar', 'Fanvil', 'Poly', 'Cisco UC']

const categories = [
  {
    icon: PhoneCall,
    eyebrow: 'Endpoints',
    title: 'Enterprise VoIP Phones',
    description: 'Executive HD color-screen IP phones, gigabit desk phones, and programmable DSS expansion consoles for high-volume receptionist desks.',
    features: ['G.722, Opus wideband crystal-clear HD audio', 'Dual Gigabit Ethernet with integrated PoE', 'Zero-touch TR-069 & RPS auto-provisioning'],
    action: 'Inquire IP Phone Models',
    subject: 'Enterprise VoIP phone models',
  },
  {
    icon: Headset,
    eyebrow: 'Acoustic Engineering',
    title: 'Professional Headsets',
    description: 'Acoustic noise-canceling dual and single-ear enterprise headsets designed for demanding 24/7 call centers and mission-control operators.',
    features: ['Ultra-canceling microphone eliminates ambient office noise', 'USB-A, USB-C, QD, and RJ9 modular connectors', 'All-day ergonomic memory foam headsets for operators'],
    action: 'Request Headset Trial Units',
    subject: 'Professional headset trial units',
  },
  {
    icon: Mic,
    eyebrow: 'Core Telephony Core',
    title: 'Appliance IP-PBX & Gateways',
    description: 'Dedicated on-premise IP-PBX appliances, analog FXS/FXO VoIP gateways, and E1/T1/PRI trunking interfaces for legacy-to-VoIP migration.',
    features: ['Up to 2,000 users & 500 concurrent calls per chassis', 'High-availability hot-standby redundant pairing', 'Integrated call recording, IVR, and CRM CTI integration'],
    action: 'Request Telephony Datasheet',
    subject: 'IP-PBX and gateway datasheet',
  },
]
</script>

<template>
  <section id="telephony-equipment" aria-labelledby="telephony-equipment-title" class="scroll-mt-20 bg-[#f8faff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[780px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">04. Enterprise Unified Communications</p>
          <h2 id="telephony-equipment-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Call Center &amp; Telephony Equipment</h2>
          <p class="mt-3 max-w-[760px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">Reliable communication hardware supporting business communications and professional call center environments with carrier-grade audio fidelity.</p>
        </div>
        <div class="flex max-w-full flex-wrap gap-1.5 self-start sm:mb-1 sm:self-auto">
          <span v-for="brand in brands" :key="brand" class="bg-[#eaf0ff] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#315a8a]">{{ brand }}</span>
        </div>
      </div>

      <article class="mt-10 grid overflow-hidden rounded-[4px] border border-[#e7edf9] bg-white shadow-[0_1px_2px_rgba(26,56,95,0.035)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div class="flex min-w-0 flex-col justify-center px-5 py-7 sm:px-7 lg:px-9">
          <p class="inline-flex self-start items-center gap-1.5 bg-[#edf3ff] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#315a8a]"><span class="size-1.5 rounded-full bg-[#58b7d4]" aria-hidden="true"></span>Unified Communications</p>
          <h3 class="mt-4 max-w-[510px] text-[clamp(1.5rem,2.1vw,2rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-[#15345d]">Executive HD Touchscreen Enterprise VoIP Endpoints</h3>
          <p class="mt-3 max-w-[510px] text-[13px] leading-[1.6] text-[#566579] sm:text-[14px]">Flagship IP desktop terminals equipped with capacitive color touchscreens, dual gigabit PoE ports, acoustic echo cancellation, and integrated compatibility with enterprise IP-PBX platforms.</p>
          <dl class="mt-5 grid gap-2 sm:grid-cols-2">
            <div class="bg-[#f0f4ff] px-3 py-3">
              <dt class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#45658e]">Voice Codecs</dt>
              <dd class="mt-1 font-mono text-[11px] font-semibold text-[#17365f]">Opus &amp; G.722 HD</dd>
            </div>
            <div class="bg-[#f0f4ff] px-3 py-3">
              <dt class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#45658e]">Provisioning</dt>
              <dd class="mt-1 font-mono text-[11px] font-semibold text-[#17365f]">Zero-Touch RPS / TR-069</dd>
            </div>
          </dl>
        </div>
        <div class="p-4 sm:p-5">
          <img :src="site.productImages.voipPhone.src" :alt="site.productImages.voipPhone.alt" class="h-full min-h-[240px] w-full object-cover" loading="lazy" />
        </div>
      </article>

      <div class="mt-5 grid gap-5 md:grid-cols-3">
        <article v-for="category in categories" :key="category.title" class="flex min-w-0 flex-col rounded-[4px] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(26,56,95,0.04)] sm:px-6">
          <div class="flex size-10 items-center justify-center bg-[#edf3ff] text-[#174d83]"><component :is="category.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" /></div>
          <p class="mt-5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#225a91]">{{ category.eyebrow }}</p>
          <h3 class="mt-1 text-[20px] font-semibold leading-[1.16] tracking-[-0.035em] text-[#15345d]">{{ category.title }}</h3>
          <p class="mt-3 text-[12px] leading-[1.55] text-[#526174] sm:text-[13px]">{{ category.description }}</p>
          <ul class="mt-5 space-y-2 text-[11px] leading-[1.45] text-[#4b5d70] sm:text-[12px]">
            <li v-for="feature in category.features" :key="feature" class="flex items-start gap-2"><Check class="mt-0.5 size-3.5 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" /><span>{{ feature }}</span></li>
          </ul>
          <a :href="`mailto:${site.contact.email}?subject=${encodeURIComponent(category.subject)}`" class="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-6 text-[11px] font-semibold text-[#17609a] hover:text-[#0b315b] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]">{{ category.action }} <ArrowRight class="size-3.5" aria-hidden="true" /></a>
        </article>
      </div>
    </div>
  </section>
</template>
