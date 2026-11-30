<script setup lang="ts">
import { Building2, CircleArrowRight, Headset, ShieldCheck } from '@lucide/vue'

const industries = [
  {
    title: 'Core Network Infrastructure Clients',
    description: 'Utilities, multi-branch commercial enterprise, and telecom-grade mixed developments utilizing our Core and Access campus networks.',
    label: 'High-Availability Deployments',
    icon: Building2,
  },
  {
    title: 'Call Center & UC Clients',
    description: 'Customer operations teams, financial service centers, and healthcare helpdesks powered by Yeastar IP-PBX and omni-channel phone routing.',
    label: 'Critical Voice Infrastructure',
    icon: Headset,
  },
  {
    title: 'Government & Public Projects',
    description: 'Public institutions and civic infrastructure relying on our continuous network operations center (NOC) surveillance and DLP cyber controls.',
    label: 'Verified Sovereign Standards',
    icon: ShieldCheck,
  },
]
</script>

<template>
  <section id="industries" aria-labelledby="industries-title" class="scroll-mt-20 bg-[#eef3ff] py-16 sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="mx-auto max-w-[900px] text-center">
        <p class="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#225a91]">Our Valued Clients</p>
        <h2 id="industries-title" class="mt-2 text-[clamp(2rem,3.1vw,3rem)] leading-[1.08] font-bold tracking-[-0.045em] text-[#17365f]">Trusted Across Multiple Industries</h2>
        <p class="mx-auto mt-3 max-w-[840px] text-[15px] leading-[1.6] text-[#566579] sm:text-[16px]">CyNetX has designed, deployed and provided continuous technology solutions and engineering services for organizations across enterprise, communications and public-sector environments.</p>
      </div>

      <div class="mt-9 grid gap-4 md:grid-cols-3 lg:gap-5">
        <article v-for="industry in industries" :key="industry.title" class="service-card flex min-w-0 flex-col rounded-[4px] bg-white px-6 py-6 shadow-[0_1px_0_rgba(28,65,110,0.03)] sm:px-7 sm:py-7 md:min-h-[240px]">
          <div class="flex items-start gap-2.5">
            <component :is="industry.icon" class="mt-0.5 size-6 shrink-0 text-[#1764a5]" :stroke-width="1.8" aria-hidden="true" />
            <h3 class="text-[19px] leading-[1.18] font-semibold tracking-[-0.035em] text-[#15345d]">{{ industry.title }}</h3>
          </div>
          <p class="mt-4 text-[14px] leading-[1.6] text-[#566579] sm:text-[15px]">{{ industry.description }}</p>
          <div class="mt-auto flex items-end justify-between gap-3 pt-6 text-[#17609a]">
            <span class="font-mono text-[11px] font-semibold tracking-[0.04em]">{{ industry.label }}</span>
            <CircleArrowRight class="size-4 shrink-0" :stroke-width="1.7" aria-hidden="true" />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
