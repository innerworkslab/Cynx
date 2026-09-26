<script setup lang="ts">
import { Activity, ClipboardList, ShieldCheck } from '@lucide/vue'
import GovernmentArchitecture from './GovernmentArchitecture.vue'

const specs = [
  { label: 'Key Stakeholders', value: 'Ministry of Energy & Electricity' },
  { label: 'Compliance Grade', value: 'ISO/IEC 27001:2022 & CIS Controls' },
  { label: 'Encryption Standard', value: 'Suite-B / AES-256 IPsec Enclaves' },
  { label: 'Perimeter Defense', value: 'FortiGate Clustered NGFW & ASIC IPS' },
  { label: 'Data Governance', value: 'Sovereign DLP & Endpoint Enforcement' },
  { label: 'Operations Center', value: '24/7 Central NOC Multi-Display Command' },
]

const sites = [
  { label: 'Site A: Energy & Grid SCADA Operations', icon: Activity },
  { label: 'Site B: National Cybersecurity Telemetry NOC', icon: ShieldCheck },
]
</script>

<template>
  <section id="government-project" aria-labelledby="government-project-title" class="scroll-mt-20 bg-[#002f30] py-20 text-white sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="grid gap-5 sm:grid-cols-2 sm:items-end lg:gap-14">
        <div>
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#74e1d4]">04 / Sovereign Deployments / Critical Infrastructure</p>
          <h2 id="government-project-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em]">Government &amp; Public Sector</h2>
        </div>
        <div class="max-w-[650px]">
          <p class="text-[14px] leading-[1.6] text-[#add0d2] sm:text-[15px]">CyNetX has delivered and implemented comprehensive IT and security solutions for key government sectors, including E-Government initiatives, the Ministry of Energy and the Ministry of Electricity.</p>
          <p class="mt-3 font-mono text-[10px] leading-[1.55] tracking-[0.02em] text-[#74d9d3]">These technology implementations have supported the continuous and secure operations of critical public-sector environments.</p>
        </div>
      </div>

      <article class="mt-9 overflow-hidden rounded-[8px] border border-[#1a6565] bg-[linear-gradient(125deg,#124e50_0%,#124547_45%,#0b3a3d_100%)] px-5 py-6 shadow-[0_8px_26px_rgba(0,25,26,0.1)] sm:px-7 sm:py-7 lg:px-8 lg:py-8">
        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.07em]">
          <span class="bg-[#8af1e8] px-2.5 py-1.5 text-[#064246]">Project Type: Sovereign Infrastructure / Ministerial Cybersecurity &amp; E-Government</span>
          <span class="border border-[#277677] bg-[#0b484c] px-2.5 py-1.5 text-[#8ee6df]">Code: MM-GOV-CYBER</span>
        </div>

        <div class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:gap-8">
          <div class="min-w-0">
            <h3 class="max-w-[760px] text-[clamp(1.7rem,2.35vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.035em]">National Ministry Sovereign Data Center Backbone, DLP &amp; Central NOC Command Center</h3>
            <p class="mt-3 max-w-[760px] text-[13px] leading-[1.6] text-[#a9ced1] sm:text-[14px]">Turnkey architecture and deployment of air-gapped sovereign network infrastructure, Data Loss Prevention (DLP) frameworks, clustered Next-Gen FortiGate perimeter security, and centralized high-resolution telemetry command walls protecting core ministerial workflows.</p>

            <div class="mt-6 rounded-[4px] border border-[#1a6668] bg-[#075256]/65 px-4 py-4 sm:px-5">
              <h4 class="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#8eede4]"><ClipboardList class="size-3.5" aria-hidden="true" />Structured Project Data &amp; Defense Specifications</h4>
              <dl class="mt-3 grid gap-x-5 sm:grid-cols-2">
                <div v-for="spec in specs" :key="spec.label" class="grid grid-cols-[minmax(88px,0.75fr)_minmax(0,1.25fr)] gap-2 border-t border-[#286e70] py-2.5 text-[11px] leading-[1.35]">
                  <dt class="text-[#9ac5c7]">{{ spec.label }}</dt>
                  <dd class="font-semibold text-[#e7f6f5]">{{ spec.value }}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div v-for="sitePanel in sites" :key="sitePanel.label" class="relative flex min-h-[170px] flex-col justify-end overflow-hidden rounded-[4px] bg-[radial-gradient(circle_at_45%_35%,#104b50_0%,#073338_75%)] px-4 py-4 sm:min-h-[190px]">
              <div class="pointer-events-none absolute inset-0 opacity-25" aria-hidden="true">
                <div class="absolute inset-x-5 top-7 h-px bg-[#54d7cf]"></div>
                <div class="absolute inset-x-10 top-14 h-px bg-[#54d7cf]/60"></div>
                <div class="absolute left-8 top-8 size-1.5 rounded-full bg-[#86f1e5] shadow-[0_0_20px_#86f1e5]"></div>
                <component :is="sitePanel.icon" class="absolute right-7 top-9 size-12 text-[#4cc9c4]" :stroke-width="1" />
              </div>
              <p class="relative font-mono text-[10px] font-semibold tracking-[0.06em] text-[#83e9e0]">• {{ sitePanel.label }}</p>
            </div>
          </div>
        </div>
      </article>
      <GovernmentArchitecture />
    </div>
  </section>
</template>
