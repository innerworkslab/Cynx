<script setup lang="ts">
import { Building2, Zap } from '@lucide/vue'

const proofPoints = [
  { label: 'Architecture Standard', value: 'Zero-Trust / L3' },
  { label: 'Delivery Footprint', value: 'Nationwide MM' },
  { label: 'SLA Availability', value: '99.99% Core' },
]
</script>

<template>
  <section id="project-highlights" aria-labelledby="projects-page-title" class="scroll-mt-20 bg-[#fcfdff] section-space">
    <div class="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(380px,0.9fr)] lg:gap-16 site-container">
      <div class="min-w-0">
        <p class="inline-flex max-w-full items-center gap-2 bg-[#eaf1ff] px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#225a91]"><span class="size-1.5 shrink-0 rounded-full bg-[#71cde4]" aria-hidden="true"></span>Projects &amp; Clients / Track Record &amp; Field Delivery</p>
        <h1 id="projects-page-title" class="mt-8 max-w-[800px] text-[clamp(2.7rem,4.7vw,4.65rem)] font-bold leading-[1.04] tracking-[-0.05em] text-[#0c2d55]">Proven Technology Experience Across Complex Environments</h1>
        <p class="mt-5 max-w-[780px] text-[16px] leading-[1.65] text-[#485668] lg:text-[17px]">CyNetX has designed, deployed and provided technology solutions across enterprise networking, unified communications, cybersecurity, healthcare and government environments.</p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="/contact/#contact-inquiry" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#123d75] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#1b548e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a90d4]"><Zap class="size-4" aria-hidden="true" />Discuss Your Project</a>
          <a href="#client-sectors" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#eef3ff] px-5 py-3 text-[12px] font-semibold text-[#15345d] transition-colors hover:bg-[#e2ebfd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a90d4]"><Building2 class="size-4 text-[#1764a5]" aria-hidden="true" />View Client Sectors</a>
        </div>

        <dl class="mt-11 grid gap-3 sm:grid-cols-3">
          <div v-for="point in proofPoints" :key="point.label" class="info-tile bg-[#eef3ff] px-4 py-4 hover:bg-[#e6eeff]">
            <dt class="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#596b85]">{{ point.label }}</dt>
            <dd class="mt-1 text-[17px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#15345d]">{{ point.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="hero-mark min-w-0 overflow-hidden rounded-[8px] bg-[#eaf1f8] shadow-[0_14px_32px_rgba(12,45,85,0.13)]">
        <img src="/images/project-enterprise-ai-illustrative.png" alt="Illustration of enterprise IT specialists reviewing network and security operations" class="aspect-[4/3] h-full w-full object-cover" width="1448" height="1086" fetchpriority="high" />
      </div>
    </div>
  </section>
</template>
