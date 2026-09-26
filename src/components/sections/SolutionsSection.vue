<script setup lang="ts">
import { ArrowRight, Headset, Network, ShieldCheck, Wrench } from '@lucide/vue'

const solutions = [
  {
    title: 'Network Core Infrastructure & Engineering',
    description: 'Designing and implementing robust network infrastructure for campuses, universities, companies, commercial zones and large organizations.',
    icon: Network,
    tags: ['Network Core Infrastructure', 'Campus WiFi Network', 'Core Layer', 'Access Layer', 'FTTH Networks', 'Network Logical Design', 'Infrastructure Implementation'],
    linkLabel: 'View Infrastructure Architecture',
  },
  {
    title: 'Cybersecurity Solutions',
    description: 'Deploying modern firewalls and advanced security systems to protect critical business data and network infrastructure against emerging cyber threats.',
    icon: ShieldCheck,
    tags: ['Next-Generation Firewall', 'Fortinet', 'Network Security', 'Security Infrastructure', 'Network Monitoring', 'Data Protection'],
    linkLabel: 'View Security Blueprint',
  },
  {
    title: 'Call Center & Unified Communications',
    description: 'Designing and deploying end-to-end communication solutions that improve customer service operations and seamless internal enterprise collaboration.',
    icon: Headset,
    tags: ['Call Center Solutions', 'IP PBX', 'VoIP', 'Unified Communications', 'Enterprise Telephone', 'Communication Infrastructure'],
    linkLabel: 'View Telephony Framework',
  },
  {
    title: 'IT Consultancy & Specialized Solutions',
    description: "Providing technology consultancy, technical site surveys and specialized system implementations designed around each organization's unique operational requirements.",
    icon: Wrench,
    tags: ['Technical Site Survey', 'IT Consultancy', 'Technology Planning', 'Specialized Software Development', 'Network Service Deployment', 'Technology Implementation'],
    linkLabel: 'View Consultancy Programs',
  },
]
</script>

<template>
  <section id="solutions" aria-labelledby="solutions-title" class="scroll-mt-20 bg-[#f3f6ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[760px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Our Solutions</p>
          <h2 id="solutions-title" class="mt-2 text-[clamp(2rem,3.1vw,3rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#17365f]">End-to-End Technology Solutions</h2>
          <p class="mt-2 max-w-[680px] text-[14px] leading-[1.6] text-[#566579] sm:text-[15px]">CyNetX provides technology solutions covering network infrastructure, security, enterprise communications and specialized technology implementation.</p>
        </div>
        <a href="/solutions/" class="inline-flex shrink-0 items-center gap-1.5 self-start text-[12px] font-semibold text-[#15558c] hover:text-[#0b315b] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a90d4] sm:mb-2 sm:self-auto">
          Explore All Solutions <ArrowRight class="size-3.5" aria-hidden="true" />
        </a>
      </div>

      <div id="solution-grid" class="mt-9 grid scroll-mt-24 gap-5 md:grid-cols-2 lg:gap-6">
        <article v-for="solution in solutions" :key="solution.title" class="flex min-w-0 flex-col rounded-[5px] bg-white px-6 py-7 shadow-[0_1px_0_rgba(28,65,110,0.03)] sm:px-8 sm:py-8">
          <span class="flex size-11 items-center justify-center rounded-[3px] bg-[#edf3ff] text-[#2269ac]">
            <component :is="solution.icon" class="size-5" :stroke-width="1.8" aria-hidden="true" />
          </span>
          <h3 class="mt-5 max-w-[520px] text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.12] font-bold tracking-[-0.04em] text-[#15345d] text-balance">{{ solution.title }}</h3>
          <p class="mt-3 max-w-[560px] text-[14px] leading-[1.6] text-[#566579] sm:text-[15px]">{{ solution.description }}</p>
          <ul class="mt-5 flex flex-wrap gap-1.5" :aria-label="solution.title + ' services'">
            <li v-for="tag in solution.tags" :key="tag" class="bg-[#f0f4ff] px-2 py-1 font-mono text-[9px] leading-none font-medium tracking-[0.035em] text-[#31547b] sm:text-[10px]">{{ tag }}</li>
          </ul>
          <span class="mt-auto inline-flex items-center gap-1.5 pt-7 text-[12px] font-semibold text-[#17609a]">
            {{ solution.linkLabel }} <ArrowRight class="size-3.5" aria-hidden="true" />
          </span>
        </article>
      </div>
    </div>
  </section>
</template>
