<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'

const menuOpen = ref(false)
const currentPage = ref('/')

function updateCurrentPage() {
  const path = window.location.pathname.replace(/\/$/, '')
  currentPage.value = path === ''
    ? window.location.hash === '#industries' ? '/#industries' : '/'
    : `${path}/`
}

updateCurrentPage()
onMounted(() => window.addEventListener('hashchange', updateCurrentPage))
onUnmounted(() => window.removeEventListener('hashchange', updateCurrentPage))
</script>

<template>
  <header class="relative z-30 w-full">
    <div class="bg-[#0b2344] text-slate-200">
      <div class="mx-auto flex min-h-8 w-full max-w-[1440px] items-center justify-between gap-4 px-5 text-[11px] sm:px-8 lg:px-12">
        <div class="flex min-w-0 items-center gap-4 sm:gap-6">
          <a class="hidden items-center gap-1.5 transition-colors hover:text-white sm:inline-flex" :href="site.contact.phoneHref">
            <Phone class="size-3 text-sky-300" aria-hidden="true" />
            <span>{{ site.contact.phone }}</span>
          </a>
          <a class="inline-flex min-w-0 items-center gap-1.5 transition-colors hover:text-white" :href="'mailto:' + site.contact.email">
            <Mail class="size-3 shrink-0 text-sky-300" aria-hidden="true" />
            <span class="truncate">{{ site.contact.email }}</span>
          </a>
          <span class="hidden items-center gap-1.5 md:inline-flex">
            <MapPin class="size-3 text-sky-300" aria-hidden="true" />
            {{ site.contact.location }}
          </span>
        </div>
        <span class="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] text-sky-200">
          <span class="size-1.5 rounded-full bg-sky-300"></span>SOC ACTIVE
        </span>
      </div>
    </div>

    <div class="bg-white shadow-[0_1px_0_rgba(12,35,69,0.08)]">
      <div class="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
        <a class="flex shrink-0 items-center gap-2.5 text-[#102c52]" href="/" :aria-label="site.name + ' home'" @click="menuOpen = false">
          <span class="relative flex size-8 items-center justify-center" aria-hidden="true">
            <span class="absolute h-7 w-1.5 -rotate-45 rounded-full bg-[#123b6b]"></span>
            <span class="absolute left-2.5 h-5 w-1.5 -rotate-45 rounded-full bg-[#43a7dc]"></span>
            <span class="absolute right-2 h-3 w-1.5 -rotate-45 rounded-full bg-[#123b6b]"></span>
          </span>
          <span class="flex flex-col leading-none">
            <strong class="text-[22px] font-bold tracking-[-0.07em]">CyNetX</strong>
            <span class="mt-1 font-mono text-[8px] font-semibold tracking-[0.21em]">ENTERPRISE SYSTEMS</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" class="hidden items-center gap-0.5 lg:flex xl:gap-1">
          <a v-for="item in site.navigation" :key="item.href" :href="item.href"
            :aria-current="item.href === currentPage ? 'page' : undefined"
            class="rounded px-3 py-2 text-[13px] font-medium text-[#15243a] transition-colors hover:bg-[#e9f0ff] hover:text-[#123c70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]"
            :class="item.href === currentPage ? 'bg-[#eaf0ff] font-semibold text-[#123c70]' : ''"
            @click="menuOpen = false">{{ item.label }}</a>
        </nav>

        <Button as-child class="hidden h-10 shrink-0 rounded-[2px] bg-[#123d75] px-4 text-xs font-semibold text-white shadow-none hover:bg-[#0b2d59] lg:inline-flex">
          <a href="/contact/#contact-inquiry">
            <ArrowUpRight class="size-3.5" aria-hidden="true" /> Request a Consultation
          </a>
        </Button>

        <button type="button" class="inline-flex size-10 items-center justify-center rounded-md text-[#12315a] hover:bg-[#eaf0ff] focus-visible:outline-2 focus-visible:outline-[#4a90d4] lg:hidden"
          :aria-expanded="menuOpen" aria-controls="mobile-navigation" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="menuOpen = !menuOpen">
          <X v-if="menuOpen" class="size-5" aria-hidden="true" />
          <Menu v-else class="size-5" aria-hidden="true" />
        </button>
      </div>
      <nav v-if="menuOpen" id="mobile-navigation" aria-label="Mobile navigation" class="border-t border-[#e4ebf7] px-5 pb-5 pt-3 lg:hidden">
        <div class="mx-auto flex max-w-[1440px] flex-col">
          <a v-for="item in site.navigation" :key="item.href" :href="item.href" :aria-current="item.href === currentPage ? 'page' : undefined" class="rounded-md px-3 py-3 text-sm font-medium text-[#173353] hover:bg-[#eaf0ff]" :class="item.href === currentPage ? 'bg-[#eaf0ff] font-semibold text-[#123c70]' : ''" @click="menuOpen = false">{{ item.label }}</a>
          <a class="mt-3 inline-flex items-center justify-center gap-2 rounded bg-[#123d75] px-4 py-3 text-sm font-semibold text-white" href="/contact/#contact-inquiry" @click="menuOpen = false">
            <ArrowUpRight class="size-4" aria-hidden="true" /> Request a Consultation
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>
