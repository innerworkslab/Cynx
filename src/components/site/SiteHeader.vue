<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Mail, MapPin, Menu, Phone, X } from '@lucide/vue'
import { site } from '@/config/site'

defineProps<{ showTopBar?: boolean }>()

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
  <header class="relative z-30 border-b border-[#e6ebf3] bg-white">
    <div v-if="showTopBar" class="bg-[#0a2d57] text-[#dbe8f7]">
      <div class="mx-auto flex min-h-8 w-full max-w-[1360px] items-center justify-between gap-4 px-5 text-[11px] sm:px-8 lg:px-10">
        <div class="flex min-w-0 items-center gap-4 sm:gap-6">
          <a :href="site.contact.phoneHref" class="hidden items-center gap-1.5 hover:text-white sm:inline-flex"><Phone class="size-3 text-sky-300" aria-hidden="true" />{{ site.contact.phone }}</a>
          <a :href="`mailto:${site.contact.email}`" class="inline-flex min-w-0 items-center gap-1.5 hover:text-white"><Mail class="size-3 shrink-0 text-sky-300" aria-hidden="true" /><span class="truncate">{{ site.contact.email }}</span></a>
          <span class="hidden items-center gap-1.5 md:inline-flex"><MapPin class="size-3 text-sky-300" aria-hidden="true" />{{ site.contact.location }}</span>
        </div>
        <span class="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#9ee9f8]"><span class="size-1.5 rounded-full bg-[#65d7e6]" aria-hidden="true"></span>SOC ACTIVE</span>
      </div>
    </div>
    <div class="mx-auto flex min-h-[76px] w-full max-w-[1360px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
      <a class="flex shrink-0 flex-col justify-center leading-none text-[#113c70]" href="/" :aria-label="site.name + ' home'" @click="menuOpen = false">
        <strong class="text-[22px] font-extrabold tracking-[-0.075em]">CyNetX</strong>
        <span class="mt-0.5 font-mono text-[7px] font-bold tracking-[0.19em]">ENTERPRISE</span>
        <span class="font-mono text-[7px] font-bold tracking-[0.19em]">SYSTEMS</span>
      </a>

      <nav aria-label="Primary navigation" class="hidden items-center gap-0.5 lg:flex">
        <a v-for="item in site.navigation" :key="item.href" :href="item.href"
          :aria-current="item.href === currentPage ? 'page' : undefined"
          class="rounded-[2px] px-3 py-2.5 text-[13px] font-medium text-[#1b2b41] transition-colors duration-200 hover:bg-[#eef3ff] hover:text-[#123d75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]"
          :class="item.href === currentPage ? 'bg-[#e8eefc] font-semibold text-[#123d75]' : ''"
          @click="menuOpen = false">{{ item.label }}</a>
      </nav>

      <a href="/contact/#contact-inquiry" class="hidden min-h-10 shrink-0 items-center justify-center rounded-[2px] bg-[#123d75] px-5 text-[12px] font-semibold text-white transition-colors duration-200 hover:bg-[#0b2e59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4] lg:inline-flex">
        Request a Consultation
      </a>

      <button type="button" class="inline-flex size-10 items-center justify-center rounded-md text-[#12315a] transition-colors hover:bg-[#eaf0ff] focus-visible:outline-2 focus-visible:outline-[#4a90d4] lg:hidden"
        :aria-expanded="menuOpen" aria-controls="mobile-navigation" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="menuOpen = !menuOpen">
        <X v-if="menuOpen" class="size-5" aria-hidden="true" />
        <Menu v-else class="size-5" aria-hidden="true" />
      </button>
    </div>
    <nav v-if="menuOpen" id="mobile-navigation" aria-label="Mobile navigation" class="border-t border-[#e4ebf7] px-5 pb-5 pt-3 lg:hidden">
      <div class="mx-auto flex max-w-[1360px] flex-col">
        <a v-for="item in site.navigation" :key="item.href" :href="item.href" :aria-current="item.href === currentPage ? 'page' : undefined"
          class="rounded-md px-3 py-3 text-sm font-medium text-[#173353] transition-colors hover:bg-[#eaf0ff]"
          :class="item.href === currentPage ? 'bg-[#eaf0ff] font-semibold text-[#123c70]' : ''" @click="menuOpen = false">{{ item.label }}</a>
        <a class="mt-3 inline-flex min-h-11 items-center justify-center rounded bg-[#123d75] px-4 py-3 text-sm font-semibold text-white" href="/contact/#contact-inquiry" @click="menuOpen = false">Request a Consultation</a>
      </div>
    </nav>
  </header>
</template>
