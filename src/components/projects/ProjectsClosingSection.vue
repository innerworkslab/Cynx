<script setup lang="ts">
import { Mail, Send } from '@lucide/vue'
import { site } from '@/config/site'

const standards = ['ISO/IEC 27001', 'SOC2 Type II', 'CIS Compliant']
</script>

<template>
  <section id="project-contact" aria-labelledby="project-contact-title" class="scroll-mt-20 bg-[#f1f5ff] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
    <div class="relative mx-auto w-full max-w-[1344px] overflow-hidden rounded-[10px] bg-[#082d5c] px-6 py-10 text-white shadow-[0_12px_25px_rgba(8,34,74,0.14)] sm:px-9 sm:py-12 lg:px-14 lg:py-16">
      <div class="pointer-events-none absolute -bottom-28 -right-14 size-[340px] rounded-full border border-dashed border-[#2d6b9d]/50 sm:size-[430px]" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -bottom-16 -right-1 size-[240px] rounded-full border border-[#2d6b9d]/50 sm:size-[300px]" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -bottom-4 right-14 size-[120px] rounded-full border border-dashed border-[#2d6b9d]/50 sm:size-[170px]" aria-hidden="true"></div>

      <div class="relative z-10 max-w-[800px]">
        <p class="inline-flex items-center gap-2 bg-[#0c4670] px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#8ce4ef]"><span class="size-1.5 rounded-full bg-[#7de4e7]" aria-hidden="true"></span>Consultancy &amp; Field Implementation</p>
        <h2 id="project-contact-title" class="mt-6 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em]">Have a Similar Technology Requirement?</h2>
        <p class="mt-4 max-w-[750px] text-[14px] leading-[1.65] text-[#b0c7e3] sm:text-[15px]">CyNetX supports organizations with infrastructure engineering, enterprise networking, cybersecurity, communications and specialized technology implementation.</p>
        <div class="mt-7 flex flex-col gap-3 sm:flex-row">
          <a :href="`mailto:${site.contact.email}?subject=Discuss%20a%20technology%20project`" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#8ff0f5] px-5 py-3 text-[12px] font-semibold text-[#06365a] transition-colors hover:bg-[#b8f7f9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Send class="size-4" aria-hidden="true" />Discuss Your Project</a>
          <a :href="`mailto:${site.contact.email}`" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#194a83] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#25609e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Mail class="size-4" aria-hidden="true" />Contact CyNetX</a>
        </div>
      </div>

      <div class="relative z-10 mt-12 flex flex-col gap-6 border-t border-[#255380] pt-6 lg:mt-16 lg:flex-row lg:items-end lg:gap-14">
        <div class="max-w-[510px]">
          <h3 class="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#8ce4ef]">Corporate Headquarters</h3>
          <address class="mt-2 text-[11px] leading-[1.55] not-italic text-[#aec8df]">
            <span v-for="line in site.contact.address" :key="line" class="block">{{ line }}</span>
          </address>
          <div class="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-[#c1d6ea]">
            <a :href="site.contact.phoneHref" class="hover:text-white">TEL: {{ site.contact.phone }}</a>
            <a :href="`mailto:${site.contact.email}`" class="break-all hover:text-white">MAIL: {{ site.contact.email }}</a>
          </div>
        </div>
        <div>
          <h3 class="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#8ce4ef]">Audited Framework Standards</h3>
          <ul class="mt-2 flex flex-wrap gap-1.5">
            <li v-for="standard in standards" :key="standard" class="bg-[#174778] px-2 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-[#d7e7f5]">{{ standard }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
