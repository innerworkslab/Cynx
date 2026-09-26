<script setup lang="ts">
import { Compass, Headset, Network, PhoneCall, ServerCog, ShieldCheck } from '@lucide/vue'
import AboutImagePlaceholder from './AboutImagePlaceholder.vue'
import { site } from '@/config/site'

const capabilities = [
  { title: 'IT Consultancy', description: 'Strategic roadmap & technology planning', icon: Compass },
  { title: 'Infrastructure Engineering', description: 'Core & access network architectures', icon: Network },
  { title: 'Cybersecurity', description: 'Firewall, perimeter & zero-trust defenses', icon: ShieldCheck },
  { title: 'Unified Communications', description: 'VoIP, IP PBX & omni-channel call centers', icon: PhoneCall },
  { title: 'Enterprise Technology', description: 'Server arrays, SAN storage & high density racks', icon: ServerCog },
  { title: 'Technical Support', description: '24/7 SLA maintenance & after-sales monitoring', icon: Headset },
]
</script>

<template>
  <section id="about" aria-labelledby="about-title" class="scroll-mt-24 bg-[#fcfdff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto grid w-full max-w-[1440px] min-w-0 gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-10 lg:px-12 xl:gap-14">
      <div class="max-w-[530px] min-w-0">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">About CyNetX</p>
        <h2 id="about-title" class="mt-3 max-w-[500px] text-[clamp(2rem,3.1vw,3rem)] leading-[1.12] font-bold tracking-[-0.045em] text-[#17365f] text-balance">
          Technology Built Around Your Business
        </h2>
        <div class="mt-6 space-y-5 text-[14px] leading-[1.7] text-[#485668] sm:text-[15px]">
          <p>CyNetX provides complete technology solutions encompassing Network Core Infrastructure design and implementation, advanced Cybersecurity systems, tailored IT Consultancy services and reliable networking hardware and equipment.</p>
          <p>Our experienced engineering team analyzes the unique requirements of educational institutions, healthcare facilities, corporate enterprises and large development projects to provide effective, scalable and suitable technology solutions.</p>
        </div>
        <div class="mt-7 flex items-start gap-3 border-l-2 border-[#bad5fa] bg-[#f1f5ff] px-4 py-4 text-[#17365f]">
          <ShieldCheck class="mt-0.5 size-4 shrink-0 text-[#225a91]" aria-hidden="true" />
          <p class="text-[12px] leading-[1.55] font-semibold sm:text-[13px]">CyNetX stands as a trusted Technology Partner for the technology requirements of modern organizations across Myanmar and the region.</p>
        </div>
      </div>

      <div class="min-w-0">
        <div class="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
          <article v-for="capability in capabilities" :key="capability.title" class="flex min-h-[150px] min-w-0 flex-col border border-[#eef2f8] bg-white px-4 py-4 sm:min-h-[165px] sm:px-5 sm:py-5">
            <component :is="capability.icon" class="size-5 shrink-0 text-[#1763a1]" :stroke-width="1.8" aria-hidden="true" />
            <h3 class="mt-3 text-[15px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#142f54] sm:text-[16px]">{{ capability.title }}</h3>
            <p class="mt-2 text-[11px] leading-[1.4] text-[#687586] sm:text-[12px]">{{ capability.description }}</p>
          </article>
        </div>
        <AboutImagePlaceholder :src="site.aboutImage.src" :alt="site.aboutImage.alt" />
      </div>
    </div>
  </section>
</template>
