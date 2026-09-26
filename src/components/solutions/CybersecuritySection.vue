<script setup lang="ts">
import { Activity, ArrowRight, LockKeyhole, ShieldCheck } from '@lucide/vue'
import { site } from '@/config/site'

const services = [
  {
    title: 'Next-Generation Firewalls',
    badge: 'Fortinet Elite',
    description: 'Complete turnkey deployment of FortiGate NGFW appliances featuring SSL/TLS deep packet inspection, application-level traffic shaping, and hardware-accelerated IPsec site-to-site tunnels.',
    features: ['Modern Firewall Solutions', 'FortiGate Enterprise Hardening', 'Intrusion Prevention (IPS)'],
    icon: ShieldCheck,
  },
  {
    title: 'Data Protection & DLP',
    badge: 'Policy Enforced',
    description: 'Comprehensive Data Loss Prevention (DLP) engines that identify, track, and block unauthorized transmission of classified government data, intellectual property, and financial transactions.',
    features: ['Data Loss Prevention / DLP', 'Enterprise Data Protection', 'Encrypted Gateway Interception'],
    icon: LockKeyhole,
  },
  {
    title: 'Network Security Monitoring',
    badge: 'NMS Telemetry',
    description: 'Installation and calibration of Network Monitoring Software (NMS) and NOC visibility centers to guarantee real-time appliance health, bandwidth saturation analysis, and intrusion alerting.',
    features: ['Network Monitoring Software (NMS)', 'Network Security Monitoring Systems', 'NOC Visual Infrastructure'],
    icon: Activity,
  },
]
</script>

<template>
  <section id="cybersecurity" aria-labelledby="cybersecurity-title" class="bg-[#062f33] py-16 text-white sm:py-20 lg:py-16">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[810px]">
          <p class="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#9ee7dd]"><LockKeyhole class="size-3.5" aria-hidden="true" />Security Tier 02 / Perimeter &amp; Appliance Defense</p>
          <h2 id="cybersecurity-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.045em]">Cybersecurity Solutions</h2>
          <p class="mt-3 max-w-[800px] text-[14px] leading-[1.6] text-[#b3cfd0] sm:text-[15px]">CyNetX deploys modern firewalls and advanced security systems to safeguard critical business data and network infrastructure against cyber threats. We deliver deterministic perimeter hardening, targeted data egress control, and 24/7 hardware monitoring.</p>
        </div>
        <span class="self-start bg-[#0e4448] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#a5e3dd] sm:mb-1 sm:self-auto">Hardware-Accelerated Appliances</span>
      </div>

      <div class="mt-10 grid gap-5 lg:grid-cols-3 lg:gap-6">
        <article v-for="service in services" :key="service.title" class="flex min-w-0 flex-col border-t border-[#88deda] bg-[#0b3a3e] px-5 py-6 sm:px-6 sm:py-7">
          <div class="flex items-center justify-between gap-3">
            <component :is="service.icon" class="size-6 shrink-0 text-[#a7eeea]" :stroke-width="1.8" aria-hidden="true" />
            <span class="bg-[#10484c] px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-[#9adbd2]">{{ service.badge }}</span>
          </div>
          <h3 class="mt-5 text-[20px] leading-[1.15] font-semibold tracking-[-0.035em] text-white">{{ service.title }}</h3>
          <p class="mt-3 text-[13px] leading-[1.6] text-[#b0cacc] sm:text-[14px]">{{ service.description }}</p>
          <ul class="mt-auto space-y-1.5 pt-6 font-mono text-[10px] leading-[1.4] tracking-[0.02em] text-[#8adbd3] sm:text-[11px]">
            <li v-for="feature in service.features" :key="feature" class="before:mr-1.5 before:content-['•']">{{ feature }}</li>
          </ul>
        </article>
      </div>

      <a :href="`mailto:${site.contact.email}?subject=Cybersecurity%20consultation`" class="mt-6 flex flex-col gap-4 bg-[#0c4247] px-5 py-5 text-white transition-colors hover:bg-[#125158] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a7eeea] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span class="flex items-start gap-3 text-[12px] leading-[1.5] sm:items-center sm:text-[13px]"><span class="flex size-7 shrink-0 items-center justify-center bg-[#083237] text-[#98e1dd]"><ShieldCheck class="size-4" aria-hidden="true" /></span>Strict Engineering Mandate: Perimeter defense, hardware appliance integration (FortiGate), DLP policy, NMS telemetry, and NOC operations.</span>
        <span class="inline-flex shrink-0 items-center gap-3 self-start font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#97e4d9] sm:self-auto">Zero-Tolerance Packet Loss <ArrowRight class="size-4" aria-hidden="true" /></span>
      </a>
    </div>
  </section>
</template>
