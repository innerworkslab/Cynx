<script setup lang="ts">
const partners = [
  { name: 'VSTECS', specialty: 'Authorized Channel Partner', description: 'Enterprise hardware distribution, staging logistics, and extended SLA warranty support.' },
  { name: 'CISCO', specialty: 'Enterprise Networking', description: 'Catalyst switching, Meraki access, and enterprise network infrastructure solutions.' },
  { name: 'FORTINET', specialty: 'Security Systems', description: 'FortiGate NGFW, FortiSwitch, FortiAP, and enterprise-scale security architecture integration.' },
  { name: 'DELL TECHNOLOGIES', specialty: 'Servers & Storage', description: 'PowerEdge rack servers, PowerStore storage arrays, and hyper-converged endpoint platforms.' },
  { name: 'HPE', specialty: 'Compute & Network', description: 'ProLiant compute, Aruba campus wireless, and Aruba enterprise network architecture.' },
  { name: 'HUAWEI', specialty: 'Enterprise Systems', description: 'CloudEngine data center switches, OceanStor enterprise storage, and campus networking.' },
  { name: 'HIKVISION', specialty: 'Physical Security', description: 'Industrial IP surveillance cameras, network video recorders, and AI access control terminals.' },
  { name: 'RUIJIE NETWORKS', specialty: 'Enterprise Wi-Fi', description: 'Enterprise Wi-Fi APs, cloud-managed switches, and hospitality gateway appliances.' },
  { name: 'YEASTAR', specialty: 'VoIP & Telephony', description: 'P-Series appliance PBX, VoIP gateways, and enterprise Unified Communications hubs.' },
]
</script>

<template>
  <section id="technology-ecosystem" aria-labelledby="technology-ecosystem-title" class="scroll-mt-20 bg-[#f8faff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div class="mx-auto max-w-[780px] text-center">
        <p class="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#225a91]">Global OEM Alliance</p>
        <h2 id="technology-ecosystem-title" class="mt-3 text-[clamp(2rem,3.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[#17365f]">Technology Ecosystem</h2>
        <p class="mx-auto mt-3 max-w-[760px] text-[14px] leading-[1.6] text-[#485668] sm:text-[15px]">Working with globally recognized OEM partners to deliver verified enterprise hardware and authentic supply chain reliability across Myanmar.</p>
      </div>

      <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="partner in partners" :key="partner.name" class="flex min-h-[145px] min-w-0 flex-col items-center justify-center rounded-[4px] bg-white px-5 py-5 text-center shadow-[0_1px_2px_rgba(26,56,95,0.035)]">
          <h3 class="text-[18px] font-bold leading-[1.15] tracking-[-0.03em] text-[#17365f]">{{ partner.name }}</h3>
          <p class="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#1764a5]">{{ partner.specialty }}</p>
          <p class="mt-2 max-w-[360px] text-[12px] leading-[1.45] text-[#566579]">{{ partner.description }}</p>
        </li>
      </ul>

      <div class="mt-5 flex flex-col gap-4 rounded-[4px] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(26,56,95,0.035)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div class="flex items-start gap-3 sm:items-center">
          <span class="flex size-8 shrink-0 items-center justify-center bg-[#edf3ff] font-mono text-[11px] font-bold text-[#1764a5]" aria-hidden="true">PA</span>
          <div>
            <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h3 class="text-[16px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#17365f]">Palo Alto Networks</h3>
              <span class="bg-[#edf3ff] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.07em] text-[#426590]">Evaluation Stage</span>
            </div>
            <p class="mt-1 text-[11px] leading-[1.5] text-[#566579] sm:text-[12px]">Partnership onboarding process is currently in progress. Strategic technical evaluation and engineering certification underway.</p>
          </div>
        </div>
        <span class="self-start bg-[#eaf0ff] px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-[#315a8a] sm:self-center">Partnership Onboarding in Progress · Strategic Evaluation Underway</span>
      </div>
    </div>
  </section>
</template>
