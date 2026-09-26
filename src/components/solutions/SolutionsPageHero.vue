<script setup lang="ts">
import SolutionsTelemetryPanel from './SolutionsTelemetryPanel.vue'
</script>

<template>
  <section aria-labelledby="solutions-page-title" class="relative overflow-hidden bg-[#fcfdff] py-20 sm:py-24 lg:py-28">
    <span class="pointer-events-none absolute top-[55%] left-[46%] hidden h-16 w-32 -translate-y-1/2 rounded-full bg-[#e9eef7] lg:block" aria-hidden="true"></span>
    <div class="relative mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(380px,0.95fr)] lg:gap-16 lg:px-12">
      <div class="min-w-0">
        <p class="inline-flex max-w-full items-center gap-2 bg-[#eaf1ff] px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#225a91]"><span class="size-1.5 shrink-0 rounded-full bg-[#71cde4]" aria-hidden="true"></span>Our Solutions / Enterprise Architecture &amp; Deployment</p>
        <h1 id="solutions-page-title" class="mt-8 text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.04] font-bold tracking-[-0.05em] text-[#0c2d55]"><span class="block">End-to-End</span><span class="block">Technology</span><span class="block text-[#1764a5]">Solutions.</span></h1>
        <p class="mt-5 max-w-[680px] text-[15px] leading-[1.65] text-[#485668] sm:text-[16px] lg:text-[17px]">CyNetX provides complete technology solutions covering network infrastructure, cybersecurity, enterprise communications and specialized technology implementation. Our architectures are engineered around the unique operational mandates of enterprise, public sector, academic campus, healthcare, and metropolitan environments.</p>
        <div class="mt-8 h-px w-full max-w-[580px] bg-[#dbe6fa]" aria-hidden="true"><span class="block h-px w-1/2 bg-[#2264a5]"></span></div>
      </div>
      <SolutionsTelemetryPanel />
    </div>
  </section>
</template>
