<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

const projects = [
  {
    category: 'Education Campus',
    title: 'Higher Education Infrastructure',
    description: 'Engineered and commissioned comprehensive campus-wide advanced WiFi systems spanning from the redundant Core Layer down to individual departmental Access Layers.',
    scope: 'Scope: 120+ APs, Dual FortiGate Core, Fiber Inter-Building Ring',
    result: 'Uptime Delivered: 99.98%',
    caseId: 'Case #EDU-09',
  },
  {
    category: 'Commercial Zone',
    title: 'FTTH Infrastructure Design',
    description: 'Architected complex FTTH Network Logical Diagrams and fiber distribution matrices for premier high-density commercial zones and multi-tenant towers.',
    scope: 'Scope: GPON/EPON Backbone, Redundant Headend, 850+ Fiber Endpoints',
    result: 'Zero Optical Packet Loss',
    caseId: 'Case #FT-22',
  },
  {
    category: 'Financial & Corporate',
    title: 'Enterprise Cybersecurity Hardening',
    description: 'FortiGate integrated Next-Gen security appliances deployed in high-availability active-passive clusters to harden multinational corporate network perimeters.',
    scope: 'Scope: UTM, SSL-Inspection, Zero-Trust Access, 24/7 Syslog NOC Feed',
    result: 'Mitigated 100% Perimeter Probes',
    caseId: 'Case #SEC-81',
  },
  {
    category: 'Healthcare',
    title: 'Healthcare Technology & Network',
    description: 'Exhaustive on-site engineering surveys, specialized hospital system software implementation, and segmented clinical network infrastructure for emergency care.',
    scope: 'Scope: Medical PACS VLAN Segmentation, Critical Care Isolation',
    result: 'Hospital Continuous Run',
    caseId: 'Case #MED-14',
  },
]

const publicSectorDetails = [
  'Central NOC 24/7 Telemetry Wall',
  'Sovereign DLP Cryptographic Layers',
  'Spatial GIS Scalable Compute Racks',
  'Redundant Data Synchronization Nodes',
]
</script>

<template>
  <section id="projects" aria-labelledby="experience-title" class="scroll-mt-20 bg-[#0c2d55] py-20 text-white sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[980px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#8cd5dd]">Our Experience</p>
          <h2 id="experience-title" class="mt-2 max-w-[980px] text-[clamp(2rem,3.1vw,3rem)] leading-[1.08] font-bold tracking-[-0.045em] text-white"><span class="lg:block">Experience Across Complex Technology </span><span class="lg:block">Environments</span></h2>
          <p class="mt-4 max-w-[760px] text-[14px] leading-[1.6] text-[#adc5dc] sm:text-[15px]">Proven engineering deliverables across critical civic infrastructures, educational centers, and mission-grade corporate environments.</p>
        </div>
        <a href="/projects/" class="inline-flex shrink-0 items-center gap-3 self-start text-[12px] font-semibold text-[#a3e8e3] hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8cd5dd] sm:mb-1 sm:self-auto">
          Explore Projects &amp; Clients <ArrowRight class="size-4" aria-hidden="true" />
        </a>
      </div>

      <div id="project-grid" class="mt-9 grid scroll-mt-24 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        <article v-for="project in projects" :key="project.caseId" class="flex min-w-0 flex-col overflow-hidden rounded-[4px] bg-[#173c6a] shadow-[0_8px_24px_rgba(0,17,39,0.12)] xl:min-h-[380px]">
          <div class="flex flex-1 flex-col px-5 pb-4 pt-5 sm:px-6 sm:pt-6">
            <div class="flex flex-wrap items-start justify-between gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.13em] text-[#8dd4df]">
              <span>{{ project.category }}</span>
              <span>Verified</span>
            </div>
            <h3 class="mt-4 max-w-[350px] text-[23px] leading-[1.1] font-semibold tracking-[-0.04em] text-white sm:text-[24px]">{{ project.title }}</h3>
            <p class="mt-3 text-[13px] leading-[1.55] text-[#b2c8da] sm:text-[14px]">{{ project.description }}</p>
            <p class="mt-auto bg-[#103152] px-3 py-2.5 pt-2.5 font-mono text-[10px] leading-[1.35] text-[#c5e0e8] sm:mt-4 sm:text-[11px]">{{ project.scope }}</p>
          </div>
          <div class="flex min-h-11 items-center justify-between gap-3 bg-[#103c43] px-5 py-2 font-mono text-[10px] font-semibold tracking-[0.035em] text-[#c5efdf] sm:px-6">
            <span>{{ project.result }}</span><span class="shrink-0 text-[#87dcc9]">{{ project.caseId }}</span>
          </div>
        </article>

        <article class="flex min-w-0 flex-col overflow-hidden rounded-[4px] bg-[#173c6a] shadow-[0_8px_24px_rgba(0,17,39,0.12)] md:col-span-2 xl:col-span-2 xl:min-h-[340px] xl:self-start">
          <div class="flex flex-1 flex-col px-5 pb-4 pt-5 sm:px-6 sm:pt-6">
            <div class="flex flex-wrap items-start justify-between gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.13em] text-[#8dd4df]">
              <span>E-Government &amp; Public</span><span>Verified</span>
            </div>
            <h3 class="mt-4 text-[23px] leading-[1.1] font-semibold tracking-[-0.04em] text-white sm:text-[24px]">National E-Government Architecture Integration</h3>
            <p class="mt-3 text-[13px] leading-[1.55] text-[#b2c8da] sm:text-[14px]">Comprehensive IT and defense solutions for public sector initiatives encompassing Core Infrastructure engineering, Data Loss Prevention (DLP), full NOC network monitoring pipelines, and customized ERP &amp; GIS application hosting.</p>
            <ul class="mt-4 grid gap-x-4 gap-y-2 bg-[#103152] px-3 py-3 font-mono text-[10px] leading-[1.35] text-[#c5e0e8] sm:grid-cols-2 sm:text-[11px]">
              <li v-for="detail in publicSectorDetails" :key="detail" class="before:mr-2 before:text-[#6bd5c2] before:content-['•']">{{ detail }}</li>
            </ul>
          </div>
          <div class="flex min-h-11 items-center justify-between gap-3 bg-[#103c43] px-5 py-2 font-mono text-[10px] font-semibold tracking-[0.035em] text-[#c5efdf] sm:px-6">
            <span>Sovereign Compliance Mandate Met</span><span class="shrink-0 text-[#87dcc9]">Case #GOV-03</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
