<script setup lang="ts">
import { ClipboardList, ImageIcon } from '@lucide/vue'
import { site } from '@/config/site'
import SpecializedSectorCapabilities from './SpecializedSectorCapabilities.vue'

const projects = [
  {
    image: site.projectImages.campus,
    imageLabel: 'Campus network deployment image pending',
    imageBadge: 'Campus WLAN Deployment',
    imageMetricLabel: 'Concurrent Device Capacity',
    imageMetricValue: '8,000+ Active Users',
    type: 'High-Density Campus Networking & Wi-Fi 6/6E',
    reference: 'EDU-CAMP-82',
    title: 'Metropolitan University Campus-Wide Wi-Fi 6/6E Multi-Gigabit Infrastructure',
    description: 'Seamless end-to-end integration connecting the Core Layer directly down to Access Points across academic lecture theaters, collaborative libraries, research labs, and residential facilities. Engineered with dynamic RF optimization and strict 802.1X student/faculty network isolation.',
    dataTitle: 'Campus Project Data',
    details: [
      { label: 'Environment', value: 'Higher Education / Research Hub' },
      { label: 'Concurrency', value: '8,000+ Active Students' },
      { label: 'Roaming Protocol', value: 'Fast Roaming 802.11r/k' },
      { label: 'Security Standard', value: '802.1X BYOD Role Isolation' },
    ],
    outcomes: [
      { label: 'Architecture', value: 'Core-to-Edge Sync' },
      { label: 'Density', value: 'High-Peak Concurrency' },
      { label: 'Mobility', value: 'Fast Roaming 802.11r+' },
    ],
  },
  {
    image: site.projectImages.hospital,
    imageLabel: 'Clinical network deployment image pending',
    imageBadge: 'Clinical Healthcare IT',
    imageMetricLabel: 'Availability SLA',
    imageMetricValue: '99.99% Clinical Continuous',
    type: 'Healthcare IT & Critical Care Clinical Infrastructure',
    reference: 'MED-HOSP-81',
    title: 'Private Specialist Hospital Critical Care Network & Clinical Telemetry Integration',
    description: 'Turnkey engineering and isolated network architecture deployment for surgical suites, ICU wards, and diagnostic facilities. Provides low-latency, zero-loss routing for PACS imaging distribution, electronic medical record (EMR) telemetry, and strict medical device segregation.',
    dataTitle: 'Healthcare Project Data',
    details: [
      { label: 'Clinical Facility', value: 'Specialist Surgery & ICU Units' },
      { label: 'Imaging Transport', value: 'Dedicated PACS VLAN & QoS' },
      { label: 'Availability Metric', value: '99.99% Non-Stop Redundancy' },
      { label: 'Data Protection', value: 'HIPAA / Clinical Segregation' },
    ],
    outcomes: [
      { label: 'Critical Core', value: 'PACS & ICU Telemetry' },
      { label: 'Failover', value: 'Sub-second Link Reroute' },
      { label: 'Compliance', value: 'Clinical Audit Certified' },
    ],
  },
]
</script>

<template>
  <section id="specialized-sectors" aria-labelledby="specialized-sectors-title" class="scroll-mt-20 bg-[#f3f6ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="max-w-[850px]">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#225a91]">05 / Specialized Sectors <span class="ml-2 inline-block h-px w-10 align-middle bg-[#1764a5]" aria-hidden="true"></span></p>
        <h2 id="specialized-sectors-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Experience Across Multiple Environments</h2>
        <p class="mt-3 max-w-[840px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">CyNetX's engineering versatility enables high-performance execution across academic institutions, metropolitan telecommunication layouts, enterprise defense architectures, and intensive healthcare operations.</p>
      </div>

      <div class="mt-9 space-y-5">
        <article v-for="project in projects" :key="project.reference" class="grid overflow-hidden rounded-[9px] border border-[#e4eaf4] bg-white shadow-[0_3px_10px_rgba(28,56,91,0.07)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          <div class="relative min-h-[320px] bg-[#cfd8e3] lg:min-h-[430px]">
            <img v-if="project.image.src" :src="project.image.src" :alt="project.image.alt" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <div v-else class="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#72869e]" role="img" :aria-label="project.imageLabel">
              <ImageIcon class="size-10" :stroke-width="1.3" aria-hidden="true" />
              <span class="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">Image placeholder</span>
            </div>
            <span class="absolute left-4 top-4 bg-white px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#315a8a]">• {{ project.imageBadge }}</span>
            <div class="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 bg-[#214b80] px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.04em] text-white">
              <span>{{ project.imageMetricLabel }}</span>
              <span>{{ project.imageMetricValue }}</span>
            </div>
          </div>

          <div class="flex min-w-0 flex-col px-5 py-6 sm:px-7 lg:px-9 lg:py-8">
            <div class="flex flex-wrap gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.07em] text-[#315a8a]">
              <span class="bg-[#eaf0ff] px-2 py-1.5"><ClipboardList class="mr-1 inline size-3 align-[-2px]" aria-hidden="true" />Project Type: {{ project.type }}</span>
              <span class="bg-[#eaf0ff] px-2 py-1.5">{{ project.reference }}</span>
            </div>
            <h3 class="mt-4 max-w-[710px] text-[clamp(1.55rem,2.2vw,2.15rem)] font-bold leading-[1.13] tracking-[-0.035em] text-[#15345d]">{{ project.title }}</h3>
            <p class="mt-3 max-w-[760px] text-[13px] leading-[1.6] text-[#526174] sm:text-[14px]">{{ project.description }}</p>

            <div class="mt-5 bg-[#edf2ff] px-4 py-4 sm:px-5">
              <h4 class="font-mono text-[10px] font-bold uppercase tracking-[0.11em] text-[#225a91]"><ClipboardList class="mr-1.5 inline size-3.5 align-[-2px]" aria-hidden="true" />{{ project.dataTitle }}</h4>
              <dl class="mt-2 grid gap-x-6 sm:grid-cols-2">
                <div v-for="detail in project.details" :key="detail.label" class="grid grid-cols-[minmax(95px,0.75fr)_minmax(0,1.25fr)] gap-2 border-t border-[#dce5f7] py-2 text-[11px] leading-[1.35]">
                  <dt class="text-[#566579]">{{ detail.label }}</dt>
                  <dd class="font-semibold text-[#15345d]">{{ detail.value }}</dd>
                </div>
              </dl>
            </div>

            <dl class="mt-auto grid gap-3 border-t border-[#e5ebf4] pt-4 sm:grid-cols-3">
              <div v-for="outcome in project.outcomes" :key="outcome.label" class="text-[11px] leading-[1.3]">
                <dt class="font-mono text-[9px] uppercase tracking-[0.07em] text-[#62738b]">{{ outcome.label }}</dt>
                <dd class="mt-1 font-semibold text-[#15345d]">{{ outcome.value }}</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
      <SpecializedSectorCapabilities />
    </div>
  </section>
</template>
