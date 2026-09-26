<script setup lang="ts">
import { Mail, MessageSquareText } from '@lucide/vue'
import { site } from '@/config/site'
</script>

<template>
  <section aria-labelledby="about-closing-title">
    <div class="bg-[#0c2d55] px-5 py-20 text-white sm:px-8 sm:py-24 lg:py-28">
      <div class="mx-auto flex w-full max-w-[1440px] flex-col gap-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-4">
        <div class="max-w-[820px]">
          <p class="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#9ce9ec]"><span class="size-1.5 rounded-full bg-[#80e2df]" aria-hidden="true"></span>Enterprise Collaboration</p>
          <h2 id="about-closing-title" class="mt-3 max-w-[760px] text-[clamp(2rem,3.1vw,3rem)] leading-[1.08] font-bold tracking-[-0.045em]">Technology Partnerships Built for the Long Term</h2>
          <p class="mt-4 max-w-[730px] text-[14px] leading-[1.65] text-[#b9c9de] sm:text-[15px]">CyNetX combines engineering expertise, modern technology and professional services to help organizations build stable, secure and reliable technology environments.</p>
        </div>
        <div class="flex shrink-0 flex-col gap-3 sm:flex-row">
          <a :href="`mailto:${site.contact.email}?subject=Expert%20consultation`" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#a7f3ff] px-5 py-3 text-[12px] font-semibold text-[#092f58] transition-colors hover:bg-[#c8f8ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><MessageSquareText class="size-4" aria-hidden="true" />Talk to Our Experts</a>
          <a :href="`mailto:${site.contact.email}`" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#204979] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#2b5a8d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Mail class="size-4" aria-hidden="true" />Contact CyNetX</a>
        </div>
      </div>
    </div>

    <div class="bg-white">
      <div class="mx-auto grid w-full max-w-[1440px] gap-5 px-5 py-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-8 lg:px-12 lg:py-9">
        <div class="min-w-0">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#17609a]">Enterprise Entity</p>
          <p class="mt-2 text-[14px] font-semibold text-[#15345d]">CyNetX Co., Ltd.</p>
          <p class="mt-1 text-[11px] leading-[1.45] text-[#566579]">IT &amp; Cybersecurity Systems</p>
        </div>
        <div class="min-w-0">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#17609a]">Direct Voice</p>
          <a :href="site.contact.phoneHref" class="mt-2 inline-block text-[14px] font-semibold text-[#15345d] hover:text-[#1764a5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]">{{ site.contact.phone }}</a>
          <p class="mt-1 text-[11px] leading-[1.45] text-[#566579]">{{ site.contact.hours }}</p>
        </div>
        <div class="min-w-0">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#17609a]">Inquiries &amp; SLA</p>
          <a :href="`mailto:${site.contact.email}`" class="mt-2 inline-block break-all text-[14px] font-semibold text-[#15345d] hover:text-[#1764a5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]">{{ site.contact.email }}</a>
          <a :href="site.contact.portalHref" class="mt-1 block text-[11px] leading-[1.45] text-[#566579] hover:text-[#1764a5]">{{ site.contact.portal }}</a>
        </div>
        <div class="min-w-0">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#17609a]">Headquarters</p>
          <address class="mt-2 text-[11px] leading-[1.5] text-[#485668] not-italic"><span v-for="line in site.contact.address" :key="line" class="block">{{ line }}</span></address>
        </div>
      </div>
    </div>
  </section>
</template>
