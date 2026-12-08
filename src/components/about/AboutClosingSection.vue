<script setup lang="ts">
import { Mail, MessageSquareText } from '@lucide/vue'
import { site } from '@/config/site'
</script>

<template>
  <section aria-labelledby="about-closing-title">
    <div class="section-space bg-[#082d5d] text-white">
      <div class="site-container flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div class="max-w-[820px]">
          <p class="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9ce9ec]"><span class="size-1.5 rounded-full bg-[#80e2df]" aria-hidden="true"></span>Enterprise Collaboration</p>
          <h2 id="about-closing-title" class="mt-3 max-w-[760px] text-[clamp(2rem,3.1vw,3rem)] leading-[1.08] font-bold tracking-[-0.045em]">Technology Partnerships Built for the Long Term</h2>
          <p class="mt-4 max-w-[730px] text-[16px] leading-[1.65] text-[#b9c9de]">CyNetX combines engineering expertise, modern technology and professional services to help organizations build stable, secure and reliable technology environments.</p>
          <div class="mt-5 flex flex-wrap gap-2" aria-label="Technology partners">
            <span class="rounded-[2px] border border-[#416b99] bg-[#184775] px-3 py-1.5 text-[12px] font-semibold text-[#d8ecf9]">Yealink</span>
            <span class="rounded-[2px] border border-[#416b99] bg-[#184775] px-3 py-1.5 text-[12px] font-semibold text-[#d8ecf9]">Synology</span>
          </div>
        </div>
        <div class="flex shrink-0 flex-col gap-3 sm:flex-row">
          <a href="/contact/#contact-inquiry" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#a7f3ff] px-5 py-3 text-[12px] font-semibold text-[#092f58] transition-colors hover:bg-[#c8f8ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><MessageSquareText class="size-4" aria-hidden="true" />Talk to Our Experts</a>
          <a href="/contact/" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#204979] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#2b5a8d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Mail class="size-4" aria-hidden="true" />Contact CyNetX</a>
        </div>
      </div>
    </div>

    <div class="bg-white">
      <div class="grid gap-5 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-7 site-container">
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
