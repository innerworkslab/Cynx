<script setup lang="ts">
import { MapPin } from '@lucide/vue'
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

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/cynetx-company/' },
  { label: 'Google Maps', href: site.contact.mapsHref },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61579725115993' },
]
</script>

<template>
  <footer class="bg-[#0b2b55] text-[#aebfd3]">
    <div class="mx-auto grid w-full max-w-[1360px] gap-9 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.65fr_0.8fr_0.8fr_0.85fr] lg:gap-10 lg:px-10 lg:py-11">
      <div>
        <a href="/" class="inline-flex items-center gap-2 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" :aria-label="site.name + ' home'">
          <span class="flex size-7 items-center justify-center rounded-[2px] bg-[#154579] font-mono text-[15px] font-bold text-[#a3e9f8]" aria-hidden="true">C</span>
          <span class="text-[22px] font-semibold tracking-[-0.035em]">CyNetX Co., Ltd.</span>
        </a>
        <p class="mt-3 max-w-[370px] text-[13px] leading-[1.65]">Pioneering mission-critical enterprise network infrastructure, unified communications, and cyber defense architectures across Myanmar and Southeast Asia.</p>
      </div>

      <nav v-for="group in footerGroups" :key="group.title" :aria-label="group.title">
        <h2 class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#8ee5f5]">{{ group.title }}</h2>
        <ul class="mt-3 space-y-1.5 text-[12px] leading-[1.45]">
          <li v-for="link in group.links" :key="link.label"><a :href="link.href" class="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{{ link.label }}</a></li>
        </ul>
      </nav>

      <div>
        <h2 class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#8ee5f5]">Social Media</h2>
        <ul class="mt-4 flex flex-wrap items-center gap-2.5">
          <li v-for="link in socialLinks" :key="link.label">
            <a :href="link.href" :aria-label="`CyNetX on ${link.label}`" :title="link.label" target="_blank" rel="noopener noreferrer" class="inline-flex size-10 items-center justify-center rounded-[3px] bg-[#154579] text-[#a6e9f7] transition-colors duration-200 hover:bg-[#216396] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <svg v-if="link.label === 'LinkedIn'" class="size-[19px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.268 2.37 4.268 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.978 0 1.778-.773 1.778-1.729V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              <MapPin v-else-if="link.label === 'Google Maps'" class="size-[19px]" :stroke-width="1.8" aria-hidden="true" />
              <svg v-else class="size-[19px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.099 4.388 23.094 10.125 24v-8.438H7.078v-3.489h3.047V9.413c0-3.024 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97H15.83c-1.49 0-1.952.931-1.952 1.887v2.265h3.328l-.532 3.489h-2.796V24C19.612 23.094 24 18.099 24 12.073z" /></svg>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="bg-[#082e3d]">
      <div class="mx-auto flex w-full max-w-[1360px] flex-col gap-2 px-5 py-3 font-mono text-[9px] tracking-[0.04em] text-[#a6c6c8] sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <p>© {{ new Date().getFullYear() }} CyNetX Co., Ltd. Enterprise Systems Engineering. All rights reserved.</p>
        <p>Security Protocol v4.2 <span class="ml-3 text-[#8be5d5]">Yangon Central Node [MM-RGN]</span></p>
      </div>
    </div>
  </footer>
</template>
