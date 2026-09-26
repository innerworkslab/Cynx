<script setup lang="ts">
import { site } from '@/config/site'

const footerGroups = [
  {
    title: 'Solutions',
    links: [
      { label: 'Network Infrastructure', href: '/solutions/#network-core' },
      { label: 'Cybersecurity & SOC', href: '/solutions/#cybersecurity' },
      { label: 'Unified Communications', href: '/solutions/#communications' },
      { label: 'Enterprise Cloud Hub', href: '/solutions/' },
      { label: 'IT Systems Consultancy', href: '/solutions/#consultancy' },
    ],
  },
  {
    title: 'Enterprise Hub',
    links: [
      { label: 'Enterprise Products', href: '/products/' },
      { label: 'Financial Sector BFSI', href: '/#industries' },
      { label: 'Telecom & Operators', href: '/#industries' },
      { label: 'Government & Defense', href: '/#industries' },
      { label: 'Verified Case Studies', href: '/projects/' },
    ],
  },
]
</script>

<template>
  <footer class="bg-[#0b2b55] text-[#aebfd3]">
    <div class="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.65fr_0.8fr_0.8fr_0.85fr] lg:gap-12 lg:px-12 lg:py-14">
      <div>
        <a href="/" class="inline-flex items-center gap-2 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" :aria-label="site.name + ' home'">
          <span class="flex size-7 items-center justify-center rounded-[2px] bg-[#154579] font-mono text-[15px] font-bold text-[#a3e9f8]" aria-hidden="true">C</span>
          <span class="text-[22px] font-semibold tracking-[-0.035em]">CyNetX Co., Ltd.</span>
        </a>
        <p class="mt-3 max-w-[370px] text-[13px] leading-[1.65]">Pioneering mission-critical enterprise network infrastructure, unified communications, and cyber defense architectures across Myanmar and Southeast Asia.</p>
        <div class="mt-5 flex flex-wrap gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em]">
          <span class="bg-[#123e5a] px-2 py-1 text-[#9ee9cf]">ISO/IEC 27001</span>
          <span class="bg-[#123e5a] px-2 py-1 text-[#9ee9cf]">SICC Type III</span>
          <span class="bg-[#25436c] px-2 py-1 text-[#d1dcf0]">CIS Compliant</span>
        </div>
      </div>

      <nav v-for="group in footerGroups" :key="group.title" :aria-label="group.title">
        <h2 class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#8ee5f5]">{{ group.title }}</h2>
        <ul class="mt-3 space-y-1.5 text-[12px] leading-[1.45]">
          <li v-for="link in group.links" :key="link.label"><a :href="link.href" class="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{{ link.label }}</a></li>
        </ul>
      </nav>

      <div>
        <h2 class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#8ee5f5]">Myanmar HQ</h2>
        <address class="mt-3 text-[12px] leading-[1.55] not-italic">
          <span v-for="line in site.contact.address" :key="line" class="block">{{ line }}</span>
        </address>
        <a :href="site.contact.phoneHref" class="mt-3 block font-mono text-[10px] font-semibold text-[#9ee9f8] hover:text-white">TEL: {{ site.contact.phone }}</a>
        <a :href="`mailto:${site.contact.email}`" class="mt-1 block break-all font-mono text-[10px] font-semibold text-[#9ee9f8] hover:text-white">MAIL: {{ site.contact.email }}</a>
      </div>
    </div>

    <div class="bg-[#082e3d]">
      <div class="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 py-4 font-mono text-[9px] tracking-[0.04em] text-[#a6c6c8] sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <p>© {{ new Date().getFullYear() }} CyNetX Co., Ltd. Enterprise Systems Engineering. All rights reserved.</p>
        <p>Security Protocol v4.2 <span class="ml-3 text-[#8be5d5]">Yangon Central Node [MM-RGN]</span></p>
      </div>
    </div>
  </footer>
</template>
