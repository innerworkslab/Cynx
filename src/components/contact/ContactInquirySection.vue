<script setup lang="ts">
import { ArrowRight, LockKeyhole, Mail } from '@lucide/vue'
import { reactive } from 'vue'
import { site } from '@/config/site'
import ContactAssistancePanel from './ContactAssistancePanel.vue'

const domains = [
  'Network Infrastructure & FTTH',
  'Cybersecurity & SOC',
  'Unified Communications & Call Centers',
  'Enterprise Servers & Storage',
  'IT Consultancy & Specialized Deployment',
  'Other / Multiple Technology Areas',
]

const inquiry = reactive({
  fullName: '',
  organization: '',
  phone: '',
  email: '',
  domain: '',
  scope: '',
})

const fieldClass = 'min-h-11 w-full rounded-[2px] border border-transparent bg-[#edf2fc] px-3 py-2.5 text-[13px] text-[#15345d] placeholder:text-[#8a99ad] focus:border-[#1764a5] focus:outline-none'

function submitInquiry() {
  const subject = `Technology inquiry — ${inquiry.organization.trim() || inquiry.fullName.trim()}`
  const body = [
    `Full name: ${inquiry.fullName.trim()}`,
    `Company / organization: ${inquiry.organization.trim() || 'Not provided'}`,
    `Phone number: ${inquiry.phone.trim()}`,
    `Corporate email: ${inquiry.email.trim()}`,
    `Interested technology domain: ${inquiry.domain}`,
    '',
    'Project / requirement scope:',
    inquiry.scope.trim(),
  ].join('\n')

  window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
</script>

<template>
  <section id="contact-inquiry" aria-labelledby="contact-inquiry-title" class="scroll-mt-20 bg-[#f7f8ff] py-20 sm:py-24 lg:py-28">
    <div class="mx-auto grid w-full max-w-[1440px] items-start gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] lg:gap-10 lg:px-12">
      <form class="rounded-[5px] bg-white px-5 py-7 shadow-[0_2px_7px_rgba(25,54,92,0.08)] sm:px-8 sm:py-8" @submit.prevent="submitInquiry">
        <p class="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#225a91]"><Mail class="size-3.5" aria-hidden="true" />Consultation Dispatch</p>
        <h2 id="contact-inquiry-title" class="mt-2 text-[clamp(1.75rem,2.6vw,2.55rem)] font-bold leading-[1.15] tracking-[-0.04em] text-[#15345d]">Send Us an Inquiry</h2>
        <p class="mt-2 max-w-[680px] text-[13px] leading-[1.6] text-[#526174] sm:text-[14px]">Connect directly with our infrastructure architects, cybersecurity specialists, and telecommunications engineering group.</p>

        <div class="mt-7 grid gap-4 sm:grid-cols-2">
          <div>
            <div class="mb-1.5 flex items-center justify-between gap-2">
              <label for="contact-full-name" class="text-[12px] font-semibold text-[#15345d]">Full Name <span class="text-[#b63c50]">*</span></label>
              <span class="font-mono text-[9px] uppercase tracking-[0.05em] text-[#8491a2]">Required</span>
            </div>
            <input id="contact-full-name" v-model.trim="inquiry.fullName" name="fullName" type="text" autocomplete="name" required placeholder="e.g., U Tin Maung / Daw Thida" :class="fieldClass" />
          </div>
          <div>
            <div class="mb-1.5 flex items-center justify-between gap-2">
              <label for="contact-organization" class="text-[12px] font-semibold text-[#15345d]">Company / Organization</label>
              <span class="font-mono text-[9px] uppercase tracking-[0.05em] text-[#8491a2]">Optional</span>
            </div>
            <input id="contact-organization" v-model.trim="inquiry.organization" name="organization" type="text" autocomplete="organization" placeholder="e.g., Apex Financial Group" :class="fieldClass" />
          </div>
          <div>
            <div class="mb-1.5 flex items-center justify-between gap-2">
              <label for="contact-phone" class="text-[12px] font-semibold text-[#15345d]">Phone Number <span class="text-[#b63c50]">*</span></label>
              <span class="font-mono text-[9px] uppercase tracking-[0.05em] text-[#8491a2]">Direct Line</span>
            </div>
            <input id="contact-phone" v-model.trim="inquiry.phone" name="phone" type="tel" autocomplete="tel" required placeholder="+95 9 1234 5678" :class="fieldClass" />
          </div>
          <div>
            <div class="mb-1.5 flex items-center justify-between gap-2">
              <label for="contact-email" class="text-[12px] font-semibold text-[#15345d]">Corporate Email <span class="text-[#b63c50]">*</span></label>
              <span class="font-mono text-[9px] uppercase tracking-[0.05em] text-[#8491a2]">Work Email</span>
            </div>
            <input id="contact-email" v-model.trim="inquiry.email" name="email" type="email" autocomplete="email" required placeholder="name@enterprise-domain.com" :class="fieldClass" />
          </div>
        </div>

        <div class="mt-4">
          <div class="mb-1.5 flex items-center justify-between gap-2">
            <label for="contact-domain" class="text-[12px] font-semibold text-[#15345d]">Interested Technology Domain <span class="text-[#b63c50]">*</span></label>
            <span class="font-mono text-[9px] uppercase tracking-[0.05em] text-[#8491a2]">Specialization</span>
          </div>
          <select id="contact-domain" v-model="inquiry.domain" name="domain" required :class="fieldClass">
            <option value="" disabled>Select Primary Engineering Area...</option>
            <option v-for="domain in domains" :key="domain" :value="domain">{{ domain }}</option>
          </select>
        </div>

        <div class="mt-4">
          <div class="mb-1.5 flex items-center justify-between gap-2">
            <label for="contact-scope" class="text-[12px] font-semibold text-[#15345d]">Project / Requirement Scope <span class="text-[#b63c50]">*</span></label>
            <span class="font-mono text-[9px] uppercase tracking-[0.05em] text-[#8491a2]">Detailed Brief</span>
          </div>
          <textarea id="contact-scope" v-model.trim="inquiry.scope" name="scope" required rows="6" placeholder="Please outline your project scope, target site locations in Myanmar or regional hubs, estimated deployment timeline, and technical constraints..." class="w-full resize-y rounded-[2px] border border-transparent bg-[#edf2fc] px-3 py-3 text-[13px] text-[#15345d] placeholder:text-[#8a99ad] focus:border-[#1764a5] focus:outline-none"></textarea>
        </div>

        <div class="mt-5 flex items-start gap-3 bg-[#eaf0ff] px-4 py-4">
          <LockKeyhole class="mt-0.5 size-4 shrink-0 text-[#1764a5]" aria-hidden="true" />
          <p class="text-[11px] leading-[1.5] text-[#365271]"><strong class="text-[#15345d]">Review Before Sending:</strong> Your inquiry opens in your email app for your review. Please use your approved channel for passwords, credentials, or sensitive documents.</p>
        </div>

        <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] bg-[#0a376b] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#15528e] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1764a5]">Submit Inquiry <ArrowRight class="size-4" aria-hidden="true" /></button>
          <p class="font-mono text-[10px] tracking-[0.04em] text-[#4a6481]"><span class="mr-1 text-[#1764a5]" aria-hidden="true">•</span>Standard SLA: &lt; 2 Business Hours</p>
        </div>
      </form>

      <ContactAssistancePanel />
    </div>
  </section>
</template>
