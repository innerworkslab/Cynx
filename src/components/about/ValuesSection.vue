<script setup lang="ts">
import { BadgeCheck, Landmark, Lightbulb, LockKeyhole, UsersRound } from '@lucide/vue'

const values = [
  {
    title: 'Commitment to Quality',
    description: 'We consistently provide technology services and network infrastructures that meet high quality and industry standards.',
    icon: BadgeCheck,
  },
  {
    title: 'Trust & Security',
    description: 'We treat cybersecurity as a critical responsibility and focus strongly on protecting our clients’ networks and business information.',
    icon: LockKeyhole,
  },
  {
    title: 'Customer Centricity',
    description: 'We understand the specific requirements of partner organizations and provide suitable solutions designed around their needs.',
    icon: UsersRound,
  },
  {
    title: 'Continuous Innovation',
    description: 'We continuously explore evolving technologies to identify modern and appropriate technology solutions.',
    icon: Lightbulb,
  },
  {
    title: 'Professional Integrity',
    description: 'We operate with transparency, accountability, professional ethics and responsible conduct.',
    icon: Landmark,
  },
]
</script>

<template>
  <section id="values" aria-labelledby="values-title" class="bg-[#fcfdff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="max-w-[790px]">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Our Values</p>
        <h2 id="values-title" class="mt-2 text-[clamp(2rem,3.1vw,3rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">Principles That Guide Us</h2>
        <p class="mt-3 max-w-[720px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">Structural standards and corporate responsibilities govern every engagement and deployment across Southeast Asia.</p>
      </div>

      <ol class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-5">
        <li v-for="(value, index) in values" :key="value.title" class="flex min-w-0 flex-col bg-white px-5 py-5 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:min-h-[250px] sm:px-6 sm:py-6">
          <div class="flex items-center justify-between gap-3 text-[#17609a]">
            <span class="font-mono text-[10px] font-bold tracking-[0.12em]">#{{ index + 1 }}</span>
            <component :is="value.icon" class="size-4 shrink-0 text-[#17365f]" :stroke-width="1.8" aria-hidden="true" />
          </div>
          <h3 class="mt-5 text-[18px] leading-[1.16] font-semibold tracking-[-0.03em] text-[#15345d]">{{ value.title }}</h3>
          <p class="mt-3 text-[12px] leading-[1.55] text-[#566579] sm:text-[13px]">{{ value.description }}</p>
          <span class="mt-5 h-px w-7 bg-[#c4ddfa] sm:mt-auto" aria-hidden="true"></span>
        </li>
      </ol>
    </div>
  </section>
</template>
