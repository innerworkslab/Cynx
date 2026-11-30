<script setup lang="ts">
import { Headset, Network, ShieldCheck, Wrench } from '@lucide/vue'

const services = [
  {
    title: 'Consultancy & Design',
    description: 'Designing and implementing robust network infrastructure for businesses, universities, campuses, commercial zones and large organizations.',
    icon: Network,
    href: '/solutions/#network-core',
    linkLabel: 'View Infrastructure Architecture',
  },
  {
    title: 'Item Procurement',
    description: 'Deploying modern firewalls and advanced security systems to protect critical business data and network infrastructure against emerging cyber threats.',
    icon: ShieldCheck,
    href: '/products/',
    linkLabel: 'View Security Blueprint',
  },
  {
    title: 'Implementation and Installation',
    description: 'Designing and deploying end-to-end communication solutions that improve customer service operations and seamless internal enterprise collaboration.',
    icon: Headset,
    href: '/solutions/#communications',
    linkLabel: 'View Telephony Framework',
  },
  {
    title: 'Support & Maintenance',
    description: "Providing technology consultancy, technical site surveys and specialized system implementations designed around each organization's unique operational requirements.",
    icon: Wrench,
    href: '/solutions/#consultancy',
    linkLabel: 'View Consultancy Programs',
  },
]
</script>

<template>
  <section id="solutions" aria-labelledby="solutions-title" class="scroll-mt-20 bg-[#f7f8fa] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[760px]">
          <p class="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2863a0]">Our Solutions</p>
          <h2 id="solutions-title" class="mt-2 text-[clamp(2.1rem,3vw,3.25rem)] leading-[1.1] font-bold tracking-[-0.05em] text-[#173e72]">Professional Services</h2>
          <p class="mt-3 max-w-[720px] text-[16px] leading-[1.65] text-[#546174]">CyNetX provides technology solutions covering network infrastructure, security, enterprise communications and specialized technology implementation.</p>
        </div>
        <a href="/solutions/" class="inline-flex shrink-0 self-start text-[13px] font-semibold text-[#15558c] transition-colors hover:text-[#0b315b] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a90d4] sm:mb-2 sm:self-auto">Explore All Solutions</a>
      </div>

      <div id="solution-grid" class="mt-10 grid scroll-mt-24 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <article v-for="service in services" :key="service.title" class="service-card flex min-w-0 flex-col rounded-[4px] bg-white px-6 py-7 shadow-[0_2px_12px_rgba(20,47,85,0.025)] sm:min-h-[410px] lg:min-h-[470px] xl:min-h-[440px]">
          <span class="flex size-12 items-center justify-center rounded-[3px] bg-[#eaf0fc] text-[#2869ab]">
            <component :is="service.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" />
          </span>
          <h3 class="mt-6 text-[clamp(1.5rem,2vw,2rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#143966] text-balance">{{ service.title }}</h3>
          <p class="mt-4 text-[14px] leading-[1.65] text-[#566478] sm:text-[15px]">{{ service.description }}</p>
          <a :href="service.href" class="mt-auto inline-flex self-start pt-9 text-[13px] font-semibold text-[#17609a] transition-colors hover:text-[#0c3e74] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a90d4]">{{ service.linkLabel }}</a>
        </article>
      </div>
    </div>
  </section>
</template>
