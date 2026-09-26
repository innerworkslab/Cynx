<script setup lang="ts">
import { Mail, MapPin, MessageSquareText, Phone } from '@lucide/vue'
import { site } from '@/config/site'
</script>

<template>
  <section aria-labelledby="solutions-closing-title" class="flex min-h-[450px] items-center border-b border-white/25 bg-[#0c2d55] px-5 py-20 text-center text-white sm:px-8 sm:py-24 lg:min-h-[560px] lg:py-28">
    <div class="mx-auto w-full max-w-[1440px]">
      <p class="inline-flex items-center gap-2 bg-[#174673] px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#a9e9f1]"><span class="size-1.5 rounded-full bg-[#75dce6]" aria-hidden="true"></span>Enterprise Systems Integration</p>
      <h2 id="solutions-closing-title" class="mx-auto mt-5 max-w-[1080px] text-[clamp(2rem,3.4vw,3.3rem)] leading-[1.1] font-bold tracking-[-0.045em]">Build a Reliable Technology <span class="text-[#81dfe6]">Foundation.</span></h2>
      <p class="mx-auto mt-4 max-w-[750px] text-[14px] leading-[1.65] text-[#b9c9de] sm:text-[16px]">CyNetX combines consultancy, engineering, cybersecurity, communications and enterprise technology to support organizations from technology planning through implementation.</p>

      <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a :href="`mailto:${site.contact.email}?subject=Technology%20requirements`" class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-[#1764a5] px-6 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#2476bb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"><MessageSquareText class="size-4" aria-hidden="true" />Discuss Your Requirements</a>
        <a :href="`mailto:${site.contact.email}`" class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-[#204979] px-6 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#2b5a8d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"><Mail class="size-4" aria-hidden="true" />Contact CyNetX</a>
      </div>

      <div class="mx-auto mt-10 flex max-w-[1050px] flex-col items-center justify-center gap-x-8 gap-y-3 border-t border-[#2b527d] pt-5 font-mono text-[11px] text-[#a9cbdf] sm:flex-row sm:flex-wrap">
        <a :href="site.contact.phoneHref" class="inline-flex items-center gap-2 hover:text-white"><Phone class="size-3.5 text-[#8be2e5]" aria-hidden="true" />{{ site.contact.phone }}</a>
        <a :href="`mailto:${site.contact.email}`" class="inline-flex items-center gap-2 hover:text-white"><Mail class="size-3.5 text-[#8be2e5]" aria-hidden="true" />{{ site.contact.email }}</a>
        <span class="inline-flex items-center gap-2"><MapPin class="size-3.5 text-[#8be2e5]" aria-hidden="true" />{{ site.contact.shortHeadquarters }}</span>
      </div>
    </div>
  </section>
</template>
