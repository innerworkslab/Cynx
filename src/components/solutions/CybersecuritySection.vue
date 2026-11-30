<script setup lang="ts">
import { Activity, LockKeyhole, ShieldCheck } from '@lucide/vue'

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
  <section id="cybersecurity" aria-labelledby="cybersecurity-title" class="bg-[#082d5d] py-16 text-white sm:py-20 lg:py-24">
    <div class="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
      <div class="max-w-[830px]">
          <h2 id="cybersecurity-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.045em]">Cybersecurity Solutions</h2>
          <p class="mt-3 max-w-[800px] text-[16px] leading-[1.6] text-[#c0d2e5]">CyNetX deploys modern firewalls and advanced security systems to safeguard critical business data and network infrastructure against cyber threats. We deliver deterministic perimeter hardening, targeted data egress control, and 24/7 hardware monitoring.</p>
        </div>

      <div class="mt-9 grid gap-5 lg:grid-cols-3 lg:gap-6">
        <article v-for="service in services" :key="service.title" class="info-tile flex min-w-0 flex-col border-t border-[#73b6dc] bg-[#163f74] px-5 py-6 hover:bg-[#1b4b85] sm:px-6 sm:py-7">
          <div class="flex items-center justify-between gap-3">
            <component :is="service.icon" class="size-6 shrink-0 text-[#b9eaf1]" :stroke-width="1.8" aria-hidden="true" />
            <span class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#aad8e8]">{{ service.badge }}</span>
          </div>
          <h3 class="mt-5 text-[20px] leading-[1.15] font-semibold tracking-[-0.035em] text-white">{{ service.title }}</h3>
          <p class="mt-3 text-[14px] leading-[1.6] text-[#c2d4e6]">{{ service.description }}</p>
          <ul class="mt-auto space-y-1.5 pt-6 font-mono text-[11px] leading-[1.4] tracking-[0.02em] text-[#a6e4ec]">
            <li v-for="feature in service.features" :key="feature" class="before:mr-1.5 before:content-['•']">{{ feature }}</li>
          </ul>
        </article>
      </div>

      <div class="info-tile mt-6 flex items-start gap-3 bg-[#163f74] px-5 py-5 text-[14px] leading-[1.5] text-[#d4e2ee] hover:bg-[#1b4b85] sm:items-center sm:px-6">
        <span class="flex size-7 shrink-0 items-center justify-center bg-[#0c315e] text-[#98e1dd]"><ShieldCheck class="size-4" aria-hidden="true" /></span>
        <p>Strict Engineering Mandate: Perimeter defense, hardware appliance integration (FortiGate), DLP policy, NMS telemetry, and NOC operations.</p>
      </div>
    </div>
  </section>
</template>
