<script setup lang="ts">
import { ArrowRight, BadgeCheck, Clock3, ShieldCheck } from '@lucide/vue'
import { reactive } from 'vue'
import { site } from '@/config/site'

const assurances = [
  {
    icon: BadgeCheck,
    title: 'Certified Staging',
    description: 'Pre-configured, firmware-patched, and burn-in tested before dispatch.',
  },
  {
    icon: ShieldCheck,
    title: 'OEM Warranty',
    description: 'Full authorized manufacturer replacement warranties with local RMA depot.',
  },
  {
    icon: Clock3,
    title: '24/7 Yangon SLA',
    description: 'Direct escalation desk with on-site technician response guarantees.',
  },
]

const requirements = [
  'Enterprise Servers & SAN/NAS Storage',
  'Enterprise Networking Devices',
  'Advanced Security Appliances',
  'Call Center & Telephony Equipment',
  'Infrastructure & Cabling Products',
  'Multiple Product Categories',
]

const inquiry = reactive({
  contactName: '',
  organization: '',
  email: '',
  phone: '',
  requirement: requirements[0],
  scope: '',
})

function submitInquiry() {
  const body = [
    `Corporate name and designation: ${inquiry.contactName.trim()}`,
    `Enterprise organization: ${inquiry.organization.trim()}`,
    `Business email: ${inquiry.email.trim()}`,
    `Direct phone: ${inquiry.phone.trim() || 'Not provided'}`,
    `Primary product requirement: ${inquiry.requirement}`,
    '',
    'Deployment scope / bill of materials:',
    inquiry.scope.trim(),
  ].join('\n')

  const subject = `Architecture consultation and quote — ${inquiry.organization.trim()}`
  window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
</script>

<template>
  <section id="product-consultation" aria-labelledby="product-consultation-title" class="scroll-mt-20 bg-[radial-gradient(circle_at_55%_38%,#1d5792_0%,#104276_43%,#082b58_100%)] py-20 text-white sm:py-24 lg:py-28">
    <div class="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(370px,0.85fr)] lg:gap-16 lg:px-12">
      <div class="min-w-0">
        <p class="inline-flex items-center gap-2 bg-[#063e38] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#a1efd6]"><span class="size-1.5 rounded-full bg-[#7fe1c6]" aria-hidden="true"></span>Full Lifecycle Assurance</p>
        <h2 id="product-consultation-title" class="mt-7 max-w-[740px] text-[clamp(2.3rem,3.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.045em]">More Than Technology Supply</h2>
        <p class="mt-5 max-w-[750px] text-[15px] leading-[1.7] text-[#b9cce5] sm:text-[16px]">CyNetX combines enterprise technology products with engineering expertise, professional technical support and after-sales services. Every hardware deployment is backed by certified engineers, pre-configuration staging, on-site commissioning, and guaranteed SLA support.</p>
        <div class="mt-9 grid gap-3 sm:grid-cols-3">
          <div v-for="assurance in assurances" :key="assurance.title" class="min-w-0 bg-[#0a3364]/80 px-4 py-5">
            <component :is="assurance.icon" class="size-5 text-[#83e5e9]" :stroke-width="1.8" aria-hidden="true" />
            <h3 class="mt-3 text-[16px] font-semibold leading-[1.2] text-white">{{ assurance.title }}</h3>
            <p class="mt-2 text-[12px] leading-[1.5] text-[#a9c2dc]">{{ assurance.description }}</p>
          </div>
        </div>
      </div>

      <form class="rounded-[5px] bg-white px-5 py-6 text-[#15345d] shadow-[0_16px_35px_rgba(1,22,49,0.16)] sm:px-7 sm:py-8" @submit.prevent="submitInquiry">
        <h3 class="text-[20px] font-bold leading-[1.2] tracking-[-0.03em]">Request Hardware Consultation</h3>
        <p class="mt-2 text-[12px] leading-[1.5] text-[#586678]">Connect with a CyNetX Systems Architect to review bills of material, staging requirements, and official enterprise procurement quotes.</p>

        <div class="mt-6 space-y-4">
          <div>
            <label for="product-contact-name" class="mb-1.5 block text-[12px] font-semibold">Corporate Name &amp; Designation <span class="text-[#b63c50]">*</span></label>
            <input id="product-contact-name" v-model.trim="inquiry.contactName" name="contactName" type="text" autocomplete="name" required placeholder="e.g., U Tin Maung / Chief Information Officer" class="min-h-11 w-full rounded-[2px] border border-transparent bg-[#edf2fc] px-3 py-2.5 text-[13px] text-[#15345d] placeholder:text-[#8a99ad] focus:border-[#1764a5] focus:outline-none" />
          </div>
          <div>
            <label for="product-organization" class="mb-1.5 block text-[12px] font-semibold">Enterprise Organization <span class="text-[#b63c50]">*</span></label>
            <input id="product-organization" v-model.trim="inquiry.organization" name="organization" type="text" autocomplete="organization" required placeholder="e.g., Myanmar Apex Financial Group" class="min-h-11 w-full rounded-[2px] border border-transparent bg-[#edf2fc] px-3 py-2.5 text-[13px] text-[#15345d] placeholder:text-[#8a99ad] focus:border-[#1764a5] focus:outline-none" />
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <div>
              <label for="product-email" class="mb-1.5 block text-[12px] font-semibold">Business Email <span class="text-[#b63c50]">*</span></label>
              <input id="product-email" v-model.trim="inquiry.email" name="email" type="email" autocomplete="email" required placeholder="name@enterprise.com" class="min-h-11 w-full rounded-[2px] border border-transparent bg-[#edf2fc] px-3 py-2.5 text-[13px] text-[#15345d] placeholder:text-[#8a99ad] focus:border-[#1764a5] focus:outline-none" />
            </div>
            <div>
              <label for="product-phone" class="mb-1.5 block text-[12px] font-semibold">Direct Phone</label>
              <input id="product-phone" v-model.trim="inquiry.phone" name="phone" type="tel" autocomplete="tel" placeholder="+95 9..." class="min-h-11 w-full rounded-[2px] border border-transparent bg-[#edf2fc] px-3 py-2.5 text-[13px] text-[#15345d] placeholder:text-[#8a99ad] focus:border-[#1764a5] focus:outline-none" />
            </div>
          </div>
          <div>
            <label for="product-requirement" class="mb-1.5 block text-[12px] font-semibold">Primary Product Requirement <span class="text-[#b63c50]">*</span></label>
            <select id="product-requirement" v-model="inquiry.requirement" name="requirement" required class="min-h-11 w-full rounded-[2px] border border-transparent bg-[#edf2fc] px-3 py-2.5 text-[13px] text-[#15345d] focus:border-[#1764a5] focus:outline-none">
              <option v-for="requirement in requirements" :key="requirement" :value="requirement">{{ requirement }}</option>
            </select>
          </div>
          <div>
            <label for="product-scope" class="mb-1.5 block text-[12px] font-semibold">Deployment Scope / Bill of Materials <span class="text-[#b63c50]">*</span></label>
            <textarea id="product-scope" v-model.trim="inquiry.scope" name="scope" required rows="4" placeholder="Specify node counts, throughput requirements, rack footprints, or specific vendor models..." class="w-full resize-y rounded-[2px] border border-transparent bg-[#edf2fc] px-3 py-2.5 text-[13px] text-[#15345d] placeholder:text-[#8a99ad] focus:border-[#1764a5] focus:outline-none"></textarea>
          </div>
        </div>

        <button type="submit" class="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-[#0a376b] px-4 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#15528e] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1764a5]"><ArrowRight class="size-4" aria-hidden="true" />Request Architecture Consultation &amp; Quote</button>
        <p class="mt-2 text-center text-[11px] text-[#64748b]">Opens your email app to send the request.</p>
      </form>
    </div>
  </section>
</template>
