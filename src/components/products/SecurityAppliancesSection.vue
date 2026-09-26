<script setup lang="ts">
import { ArrowRight, Cpu, Fingerprint, LockKeyhole, MessageSquareText, ShieldCheck, Target } from '@lucide/vue'
import { site } from '@/config/site'

const appliances = [
  {
    icon: ShieldCheck,
    eyebrow: 'NGFW Tier',
    title: 'Next-Gen Firewalls',
    description: 'Hardware-accelerated deep packet inspection (DPI), threat application monitoring, and high-capacity SSL/TLS decryption without pipeline bottlenecks.',
    details: ['Threat Prevention: Up to 40 Gbps', 'Concurrent Sessions: 10M+', 'Inspection: Cryptography'],
    action: 'Inquire NGFW Chassis',
    subject: 'Next-generation firewall chassis inquiry',
  },
  {
    icon: Cpu,
    eyebrow: 'ASIC Accelerated',
    title: 'FortiGate Appliances',
    description: 'Enterprise perimeter FortiGate systems with dedicated Security Processing Units (SPU/NP/CP) for wire-rate latency cryptographic processing.',
    details: ['Secure SD-WAN: Built-in ASIC', 'SSL-VPN: Line-rate Inspection', 'Inspection: Cryptography'],
    action: 'Request FortiGate Specs',
    subject: 'FortiGate appliance specifications',
  },
  {
    icon: Target,
    eyebrow: 'IPS & Aggregation',
    title: 'Network Security Hardware',
    description: 'Dedicated Intrusion Prevention Systems (IPS), Gateway Antivirus nodes, and enterprise-scale IPsec/SSL VPN aggregators for high-throughput branch meshes.',
    details: ['VPN Throughput: Up to 25 Gbps', 'Zero-Day: AI-Assisted Defense', 'Failover: Active-Active'],
    action: 'Inquire IPS Hardware',
    subject: 'Network security hardware inquiry',
  },
  {
    icon: LockKeyhole,
    eyebrow: 'Rugged Edge',
    title: 'Ruggedized Security',
    description: 'Hardened physical security gateways built for substations, industrial edge, branch bank ATMs, and mission-critical telemetry transit.',
    details: ['Operating Range: -40°C to +75°C', 'Compliance: IEC 61850-3'],
    action: 'Inquire Rugged Nodes',
    subject: 'Ruggedized security appliance inquiry',
  },
]
</script>

<template>
  <section id="security-appliances" aria-labelledby="security-appliances-title" class="scroll-mt-20 bg-[#002d2d] py-20 text-white sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-[790px]">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#84e3e1]">03. Perimeter &amp; Cyber Defense Hardware</p>
          <h2 id="security-appliances-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em]">Advanced Security Appliances</h2>
          <p class="mt-3 max-w-[790px] text-[14px] leading-[1.6] text-[#a5c2c4] sm:text-[15px]">High-performance security hardware designed for enterprise network monitoring and protection against state-sponsored attacks and zero-day breaches.</p>
        </div>
        <p class="inline-flex shrink-0 items-center gap-2 self-start border border-[#10565d] bg-[#03464a] px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#91f0e5] sm:mb-1 sm:self-auto"><Fingerprint class="size-3.5" aria-hidden="true" />Zero-Tolerance Packet Loss SLA</p>
      </div>

      <article class="mt-10 grid overflow-hidden rounded-[4px] border border-[#0b5264] bg-[#073a49] p-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.9fr)] lg:items-stretch">
        <div class="min-h-[250px] overflow-hidden bg-[#061c2b]">
          <img :src="site.productImages.securityAppliance.src" :alt="site.productImages.securityAppliance.alt" class="h-full min-h-[250px] w-full object-cover" loading="lazy" />
        </div>
        <div class="flex min-w-0 flex-col justify-center px-4 py-7 sm:px-7 lg:px-9">
          <p class="inline-flex self-start items-center gap-1.5 bg-[#0b5057] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#85e8dc]"><span class="size-1.5 rounded-full bg-[#70e8dd]" aria-hidden="true"></span>Perimeter Defense Engine</p>
          <h3 class="mt-4 max-w-[480px] text-[clamp(1.45rem,2vw,1.95rem)] font-semibold leading-[1.14] tracking-[-0.035em]">Enterprise Next-Gen Cyber Defense Appliance</h3>
          <p class="mt-3 max-w-[500px] text-[13px] leading-[1.6] text-[#abc6ce] sm:text-[14px]">Rack-mounted perimeter security gateway featuring dedicated cryptographic ASICs, comprehensive real-time telemetry, high-throughput SSL inspection, and carrier-grade intrusion prevention.</p>
          <dl class="mt-5 grid gap-2 sm:grid-cols-2">
            <div class="bg-[#0d4266] px-3 py-3">
              <dt class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#7ad8e4]">IPS Throughput</dt>
              <dd class="mt-1 font-mono text-[11px] font-semibold text-white">40 Gbps Line-Rate</dd>
            </div>
            <div class="bg-[#0d4266] px-3 py-3">
              <dt class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#7ad8e4]">Integrity &amp; DRC</dt>
              <dd class="mt-1 font-mono text-[11px] font-semibold text-white">Verified SHA-256</dd>
            </div>
          </dl>
        </div>
      </article>

      <div class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="appliance in appliances" :key="appliance.title" class="flex min-w-0 flex-col rounded-[4px] border border-[#0b5264] bg-[#043847] px-5 py-6 sm:px-6">
          <div class="flex items-start justify-between gap-2">
            <component :is="appliance.icon" class="size-5 shrink-0 text-[#7ee8df]" :stroke-width="1.8" aria-hidden="true" />
            <span class="bg-[#07505a] px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.09em] text-[#79dcd6]">{{ appliance.eyebrow }}</span>
          </div>
          <h3 class="mt-4 text-[19px] font-semibold leading-[1.16] tracking-[-0.035em]">{{ appliance.title }}</h3>
          <p class="mt-3 text-[12px] leading-[1.55] text-[#acc8cf] sm:text-[13px]">{{ appliance.description }}</p>
          <ul class="mt-5 space-y-1.5 font-mono text-[10px] leading-[1.4] text-[#80dcdd]">
            <li v-for="detail in appliance.details" :key="detail" class="before:mr-1.5 before:content-['•']">{{ detail }}</li>
          </ul>
          <a :href="`mailto:${site.contact.email}?subject=${encodeURIComponent(appliance.subject)}`" class="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-6 text-[11px] font-semibold text-[#7de9e1] hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7de9e1]">{{ appliance.action }} <ArrowRight class="size-3.5" aria-hidden="true" /></a>
        </article>
      </div>

      <div class="mt-10 flex flex-col gap-5 rounded-[4px] border border-[#2a5a85] bg-[#123f74] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div class="flex items-start gap-3">
          <div class="flex size-9 shrink-0 items-center justify-center bg-[#105d67] text-[#a0f0e9]"><ShieldCheck class="size-4" aria-hidden="true" /></div>
          <div>
            <h3 class="text-[14px] font-semibold text-white">Strict Hardware Lifecycle &amp; Firmware Integrity Guarantee</h3>
            <p class="mt-1 max-w-[900px] text-[12px] leading-[1.5] text-[#b7ccdf]">Every security hardware undergoes SHA-256 boot code checksum verification and burn-in staging in our Yangon facility before handoff.</p>
          </div>
        </div>
        <a :href="`mailto:${site.contact.email}?subject=Security%20hardware%20consultation`" class="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-[2px] bg-[#93eff1] px-5 py-3 text-[11px] font-semibold text-[#06364a] transition-colors hover:bg-[#b8f7f7] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:self-auto"><MessageSquareText class="size-3.5" aria-hidden="true" />Request Security Consultation</a>
      </div>
    </div>
  </section>
</template>
