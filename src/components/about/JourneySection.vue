<script setup lang="ts">
import { GraduationCap, Hospital, Network, ShieldCheck, TrendingUp } from '@lucide/vue'

const phases = [
  {
    phase: 'Phase 01',
    title: 'Education Infrastructure',
    description: 'CyNetX has designed and deployed comprehensive campus-wide advanced WiFi Network systems with seamless integration from the Core Layer to the Access Layer.',
    icon: GraduationCap,
  },
  {
    phase: 'Phase 02',
    title: 'FTTH Infrastructure',
    description: 'CyNetX has designed complex FTTH Network logical diagrams for premier commercial zones and large-scale development projects.',
    icon: Network,
  },
  {
    phase: 'Phase 03',
    title: 'Enterprise Cybersecurity',
    description: 'CyNetX has supplied and installed advanced network security appliances, including FortiGate, for corporate environments.',
    icon: ShieldCheck,
  },
  {
    phase: 'Phase 04',
    title: 'Healthcare Technology',
    description: 'CyNetX has conducted on-site technical surveys and deployed specialized hospital software and complete network infrastructure solutions.',
    icon: Hospital,
  },
  {
    phase: 'Phase 05',
    title: 'Enterprise Growth',
    description: 'CyNetX continues to serve organizations ranging from growing businesses to large corporate enterprises.',
    icon: TrendingUp,
  },
]
</script>

<template>
  <section aria-labelledby="journey-title" class="bg-[#fcfdff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="max-w-[860px]">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Our Journey</p>
        <h2 id="journey-title" class="mt-2 max-w-[760px] text-[clamp(2rem,3.1vw,3rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">Growing Through Technology, Engineering and Experience</h2>
        <p class="mt-3 max-w-[830px] text-[14px] leading-[1.65] text-[#485668] sm:text-[15px]">CyNetX was established with a strong vision to provide robust IT infrastructure and advanced cybersecurity solutions for businesses and organizations. From its early stages, the company has focused on deeply understanding client operational requirements and delivering high-quality technology services.</p>
      </div>

      <ol class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-5">
        <li v-for="item in phases" :key="item.phase" class="flex min-w-0 flex-col bg-white px-5 py-5 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:min-h-[270px] xl:min-h-[300px]">
          <div class="flex items-center justify-between gap-3">
            <p class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#17609a]">{{ item.phase }}</p>
            <component :is="item.icon" class="size-4 shrink-0 text-[#17365f]" :stroke-width="1.8" aria-hidden="true" />
          </div>
          <h3 class="mt-4 text-[18px] leading-[1.15] font-semibold tracking-[-0.03em] text-[#15345d] sm:text-[19px]">{{ item.title }}</h3>
          <p class="mt-3 text-[12px] leading-[1.55] text-[#566579] sm:text-[13px]">{{ item.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
