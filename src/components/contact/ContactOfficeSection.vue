<script setup lang="ts">
import { Building2, CarFront, ExternalLink, FlaskConical, MapPin, Navigation, ShieldCheck } from '@lucide/vue'
import { site } from '@/config/site'

const visitorNotes = [
  {
    icon: Navigation,
    title: 'Key Landmark & Road Access',
    description: 'Located near the Sayar San Road intersection within Bahan Township.',
  },
  {
    icon: CarFront,
    title: 'Visitor & Logistics Parking',
    description: 'Guest parking is accessible at the Pearl Condominium building entrance.',
  },
  {
    icon: ShieldCheck,
    title: 'Security Clearance & Escort',
    description: 'Visitors should register at the ground concourse reception before entry.',
  },
]
</script>

<template>
  <section id="visit-office" aria-labelledby="visit-office-title" class="scroll-mt-20 bg-[#eef3ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[830px]">
          <p class="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#225a91]"><Building2 class="size-3.5" aria-hidden="true" />Physical Headquarters &amp; Lab</p>
          <h2 id="visit-office-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Visit Our Office</h2>
          <p class="mt-3 max-w-[820px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">Our corporate headquarters, executive briefing center, and technology staging lab are situated in Pearl Condominium along Bahan's prime commercial spine.</p>
        </div>
        <a :href="site.contact.mapsHref" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-[2px] bg-[#0a376b] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#15528e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a90d4] sm:mb-1 sm:self-auto">Open in Google Maps <ExternalLink class="size-3.5" aria-hidden="true" /></a>
      </div>

      <div class="mt-9 grid overflow-hidden rounded-[9px] bg-white shadow-[0_7px_20px_rgba(25,54,92,0.11)] lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)]">
        <div class="relative flex min-h-[350px] flex-col overflow-hidden bg-[#00383b] text-white sm:min-h-[430px] lg:min-h-[470px]" role="img" aria-label="Schematic locator for CyNetX headquarters at Pearl Condominium in Bahan, Yangon">
          <svg class="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 800 550" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M-60 312 L870 286" fill="none" stroke="#1b777a" stroke-width="10" opacity=".8" />
            <path d="M275 -50 L390 605" fill="none" stroke="#1b777a" stroke-width="10" opacity=".8" />
            <path d="M-20 145 L650 430" fill="none" stroke="#0d6269" stroke-width="4" opacity=".8" />
            <path d="M130 55 L690 525" fill="none" stroke="#0b555d" stroke-width="2" opacity=".6" />
            <path d="M105 310 L705 293" fill="none" stroke="#77dddc" stroke-width="1.5" stroke-dasharray="8 13" opacity=".32" />
            <path d="M327 8 L420 560" fill="none" stroke="#77dddc" stroke-width="1.5" stroke-dasharray="8 13" opacity=".35" />
            <path d="M420 245 L645 250 L647 360 L485 366" fill="none" stroke="#1b777a" stroke-width="3" opacity=".45" />
            <circle cx="385" cy="297" r="72" fill="#0b7274" opacity=".16" />
            <circle cx="385" cy="297" r="44" fill="#18b8b1" opacity=".14" />
          </svg>

          <div class="relative z-10 flex flex-wrap items-start justify-between gap-2 px-4 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.08em] sm:px-5 sm:pt-5">
            <span class="inline-flex items-center gap-1.5 bg-[#075258] px-2.5 py-1.5 text-[#a0ebe4]"><span class="size-1.5 rounded-full bg-[#7ae6dd]" aria-hidden="true"></span>Bahan · Yangon · MM-RGN</span>
            <span class="bg-[#075258] px-2.5 py-1.5 text-[#a0ebe4]">Pearl Condominium Hub</span>
          </div>

          <div class="relative z-10 mx-auto my-auto flex flex-col items-center text-center">
            <span class="flex size-14 items-center justify-center rounded-[6px] border border-[#69e4dc]/60 bg-[#0b7c7e] text-white shadow-[0_0_0_12px_rgba(73,218,211,0.12),0_0_32px_rgba(73,218,211,0.55)]"><Building2 class="size-6" :stroke-width="1.8" aria-hidden="true" /></span>
            <div class="mt-3 bg-[#0b315b] px-5 py-3 shadow-[0_5px_16px_rgba(0,16,31,0.22)]">
              <h3 class="text-[16px] font-semibold leading-[1.2]">CyNetX Corporate HQ</h3>
              <p class="mt-1 font-mono text-[10px] text-[#9ce3e0]">Pearl Condominium, Room 106</p>
              <p class="mt-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#82e7d9]">Bahan · Yangon · Myanmar</p>
            </div>
          </div>

          <div class="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pb-4 font-mono text-[10px] text-[#9acac7] sm:px-5 sm:pb-5">
            <span class="inline-flex items-center gap-2"><span class="size-1.5 rounded-full bg-[#7ee3d8]" aria-hidden="true"></span>Office &amp; Staging Location</span>
            <span>Schematic Locator · MM-RGN</span>
          </div>
        </div>

        <div class="min-w-0 px-5 py-6 sm:px-7 sm:py-7">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#225a91]">Official Registered Address</p>
          <h3 class="mt-2 text-[23px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#15345d]">Yangon Central Facility</h3>
          <address class="mt-4 flex items-start gap-2.5 bg-[#eaf0ff] px-4 py-4 not-italic text-[13px] font-medium leading-[1.5] text-[#15345d]">
            <MapPin class="mt-0.5 size-4 shrink-0 text-[#1764a5]" aria-hidden="true" />
            <span><span v-for="line in site.contact.address" :key="line" class="block">{{ line }}</span></span>
          </address>

          <ul class="mt-5 space-y-4">
            <li v-for="note in visitorNotes" :key="note.title" class="flex items-start gap-3">
              <span class="flex size-7 shrink-0 items-center justify-center bg-[#eaf0ff] text-[#1764a5]"><component :is="note.icon" class="size-3.5" aria-hidden="true" /></span>
              <div>
                <h4 class="text-[13px] font-semibold leading-[1.25] text-[#15345d]">{{ note.title }}</h4>
                <p class="mt-1 text-[12px] leading-[1.5] text-[#566579]">{{ note.description }}</p>
              </div>
            </li>
          </ul>

          <div class="mt-5 flex items-start gap-2.5 bg-[#eef3ff] px-3 py-3.5">
            <FlaskConical class="mt-0.5 size-4 shrink-0 text-[#1764a5]" aria-hidden="true" />
            <p class="text-[12px] leading-[1.5] text-[#455b76]">Proof-of-concept testing in our staging lab is available by prior executive appointment.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
