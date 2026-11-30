<script setup lang="ts">
import { Boxes, Clock3, Globe2, Mail, Network, PhoneCall, Wrench } from '@lucide/vue'
import { site } from '@/config/site'

const desks = [
  { label: 'Network Operations (NOC)', email: site.contact.desks.noc, subject: 'NOC escalation', signal: '24/7 Triage', icon: Network },
  { label: 'Hardware Staging & Depot', email: site.contact.desks.logistics, subject: 'Hardware staging inquiry', signal: 'Spares Buffer', icon: Boxes },
  { label: 'Senior Architect Dispatch', email: site.contact.desks.projects, subject: 'Architect dispatch inquiry', signal: 'On-Site Field', icon: Wrench },
]
</script>

<template>
  <div class="space-y-5">
    <aside aria-labelledby="direct-assistance-title" class="rounded-[5px] border-t-[4px] border-[#3da5d1] bg-white px-5 py-6 shadow-[0_2px_7px_rgba(25,54,92,0.08)] sm:px-6">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#225a91]">Direct Escalation</p>
          <h2 id="direct-assistance-title" class="mt-2 text-[22px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#15345d]">Need Direct Assistance?</h2>
        </div>
        <PhoneCall class="size-5 shrink-0 text-[#1764a5]" aria-hidden="true" />
      </div>

      <div class="mt-6 space-y-2.5">
        <div class="info-tile flex items-start gap-3 bg-[#eef3ff] px-3 py-3.5 hover:bg-[#e6efff]">
          <span class="flex size-9 shrink-0 items-center justify-center bg-[#0d3a73] text-[#a3e8f2]"><PhoneCall class="size-4" aria-hidden="true" /></span>
          <div class="min-w-0">
            <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[#5d7190]">Voice Hotline &amp; WhatsApp</p>
            <a :href="site.contact.phoneHref" class="mt-0.5 block text-[17px] font-semibold leading-[1.2] text-[#123d75] hover:underline">{{ site.contact.phone }}</a>
            <p class="mt-1 text-[11px] leading-[1.4] text-[#566579]">Direct Line / Enterprise Client Escalation · <a href="https://wa.me/959773116777" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#1764a5] hover:underline">WhatsApp</a></p>
          </div>
        </div>

        <div class="info-tile flex items-start gap-3 bg-[#eef3ff] px-3 py-3.5 hover:bg-[#e6efff]">
          <span class="flex size-9 shrink-0 items-center justify-center bg-[#0d3a73] text-[#a3e8f2]"><Mail class="size-4" aria-hidden="true" /></span>
          <div class="min-w-0">
            <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[#5d7190]">Corporate RFP &amp; General Mail</p>
            <a :href="`mailto:${site.contact.email}`" class="mt-0.5 block break-all text-[15px] font-semibold leading-[1.2] text-[#123d75] hover:underline">{{ site.contact.email }}</a>
            <p class="mt-1 text-[11px] leading-[1.4] text-[#566579]">Enterprise bids, RFP tender dossiers</p>
          </div>
        </div>

        <div class="info-tile flex items-start gap-3 bg-[#eef3ff] px-3 py-3.5 hover:bg-[#e6efff]">
          <span class="flex size-9 shrink-0 items-center justify-center bg-[#0d3a73] text-[#a3e8f2]"><Globe2 class="size-4" aria-hidden="true" /></span>
          <div class="min-w-0">
            <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[#5d7190]">Enterprise Web Node</p>
            <a :href="site.contact.portalHref" target="_blank" rel="noopener noreferrer" class="mt-0.5 block break-all text-[15px] font-semibold leading-[1.2] text-[#123d75] hover:underline">{{ site.contact.portal }}</a>
            <p class="mt-1 text-[11px] leading-[1.4] text-[#566579]">Customer information &amp; project updates</p>
          </div>
        </div>

        <div class="info-tile flex items-start gap-3 bg-[#eef3ff] px-3 py-3.5 hover:bg-[#e6efff]">
          <span class="flex size-9 shrink-0 items-center justify-center bg-[#dceaff] text-[#1764a5]"><Clock3 class="size-4" aria-hidden="true" /></span>
          <div class="min-w-0">
            <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[#5d7190]">Consulting Operational Hours</p>
            <p class="mt-0.5 text-[13px] font-semibold leading-[1.3] text-[#123d75]">{{ site.contact.hours }}</p>
            <p class="mt-1 text-[11px] leading-[1.4] text-[#1764a5]">24/7 NOC active for contracted SLA clients</p>
          </div>
        </div>
      </div>
    </aside>

    <aside aria-labelledby="engineering-desks-title" class="rounded-[5px] bg-[#082e60] px-5 py-6 text-white shadow-[0_5px_14px_rgba(13,40,77,0.14)] sm:px-6">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p class="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#8be4eb]"><span class="size-1.5 rounded-full bg-[#75e4e7]" aria-hidden="true"></span>Engineering Desks</p>
          <h2 id="engineering-desks-title" class="mt-3 text-[20px] font-semibold leading-[1.2] tracking-[-0.03em]">Dedicated Department Hotlines</h2>
        </div>
        <span class="bg-[#164478] px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.07em] text-[#9de7ed]">MM-RGN Node</span>
      </div>
      <p class="mt-3 text-[12px] leading-[1.5] text-[#a9c2dd]">Direct escalation for mission-critical operations, staging lab reservations, and field logistics.</p>

      <ul class="mt-5 space-y-2.5">
        <li v-for="desk in desks" :key="desk.label">
          <a :href="`mailto:${desk.email}?subject=${encodeURIComponent(desk.subject)}`" class="info-tile flex min-w-0 items-center justify-between gap-3 bg-[#0c3d75] px-3 py-3 hover:bg-[#15518e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be4eb]">
            <span class="flex min-w-0 items-start gap-2.5">
              <component :is="desk.icon" class="mt-0.5 size-4 shrink-0 text-[#8be4eb]" aria-hidden="true" />
              <span class="min-w-0">
                <span class="block font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#8be4eb]">{{ desk.label }}</span>
                <span class="mt-1 block break-all font-mono text-[11px] text-white">{{ desk.email }}</span>
              </span>
            </span>
            <span class="shrink-0 bg-[#07585c] px-2 py-1 font-mono text-[9px] font-semibold text-[#a4f2dc]">{{ desk.signal }}</span>
          </a>
        </li>
      </ul>
    </aside>
  </div>
</template>
