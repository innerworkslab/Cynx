<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from '@lucide/vue'
import { site } from '@/config/site'

withDefaults(defineProps<{ showTopBar?: boolean }>(), { showTopBar: true })

const menuOpen = ref(false)
const mobileSubmenu = ref<string | null>(null)
const desktopOpenIndex = ref<number | null>(null)
const headerElement = ref<HTMLElement | null>(null)
const currentPage = ref('/')

function updateCurrentPage() {
  const path = window.location.pathname.replace(/\/$/, '')
  currentPage.value = path === '' ? '/' : `${path}/`
}

updateCurrentPage()

function closeMenus() {
  menuOpen.value = false
  mobileSubmenu.value = null
  desktopOpenIndex.value = null
}

function toggleMobileMenu() {
  menuOpen.value = !menuOpen.value
  if (!menuOpen.value) mobileSubmenu.value = null
}

function onDesktopFocusOut(event: FocusEvent, index: number) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null) && desktopOpenIndex.value === index) {
    desktopOpenIndex.value = null
  }
}

function onDesktopMouseLeave(event: MouseEvent, index: number) {
  if (!(event.currentTarget as HTMLElement).contains(document.activeElement) && desktopOpenIndex.value === index) {
    desktopOpenIndex.value = null
  }
}

function onEscape() {
  if (desktopOpenIndex.value !== null) {
    document.getElementById(`desktop-nav-toggle-${desktopOpenIndex.value}`)?.focus()
    desktopOpenIndex.value = null
  } else if (mobileSubmenu.value) {
    document.getElementById(`mobile-nav-toggle-${mobileSubmenu.value}`)?.focus()
    mobileSubmenu.value = null
  } else if (menuOpen.value) {
    document.getElementById('mobile-menu-toggle')?.focus()
    menuOpen.value = false
  }
}

function onOutsidePointerDown(event: PointerEvent) {
  if (!headerElement.value?.contains(event.target as Node)) closeMenus()
}

onMounted(() => {
  window.addEventListener('hashchange', updateCurrentPage)
  document.addEventListener('pointerdown', onOutsidePointerDown)
})
onUnmounted(() => {
  window.removeEventListener('hashchange', updateCurrentPage)
  document.removeEventListener('pointerdown', onOutsidePointerDown)
})
</script>

<template>
  <header ref="headerElement" class="sticky top-0 z-50 border-b border-[#e6ebf3] bg-white shadow-[0_4px_18px_rgba(12,45,85,0.07)]" @keydown.esc.stop.prevent="onEscape">
    <div v-if="showTopBar" class="bg-[#0a2d57] text-[#dbe8f7]">
      <div class="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-2 text-[11px] lg:flex lg:min-h-9 lg:gap-5 lg:py-1 site-container">
        <div class="flex min-w-0 items-center gap-5">
          <a :href="site.contact.phoneHref" class="inline-flex shrink-0 items-center gap-1.5 hover:text-white"><Phone class="size-3 text-sky-300" aria-hidden="true" />{{ site.contact.phone }}</a>
          <a :href="`mailto:${site.contact.email}`" class="hidden min-w-0 items-center gap-1.5 hover:text-white xl:inline-flex"><Mail class="size-3 shrink-0 text-sky-300" aria-hidden="true" /><span class="truncate">{{ site.contact.email }}</span></a>
        </div>
        <span class="col-span-2 row-start-2 inline-flex min-w-0 items-start gap-1.5 leading-[1.35] lg:flex-1 lg:items-center"><MapPin class="mt-0.5 size-3 shrink-0 text-sky-300 lg:mt-0" aria-hidden="true" />{{ site.contact.location }}</span>
        <span class="col-start-2 row-start-1 inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#9ee9f8] lg:ml-auto"><span class="size-1.5 rounded-full bg-[#65d7e6]" aria-hidden="true"></span>SOC ACTIVE</span>
      </div>
    </div>
    <div class="flex min-h-[76px] items-center justify-between gap-5 site-container">
      <a class="flex shrink-0 flex-col justify-center leading-none text-[#113c70]" href="/" :aria-label="site.name + ' home'" @click="closeMenus">
        <strong class="text-[22px] font-extrabold tracking-[-0.075em]">CyNetX</strong>
        <span class="mt-0.5 font-mono text-[7px] font-bold tracking-[0.19em]">ENTERPRISE</span>
        <span class="font-mono text-[7px] font-bold tracking-[0.19em]">SYSTEMS</span>
      </a>

      <nav aria-label="Primary navigation" class="hidden items-center gap-1 lg:flex">
        <div v-for="(item, index) in site.navigation" :key="item.href" class="relative"
          @mouseenter="desktopOpenIndex = index" @mouseleave="onDesktopMouseLeave($event, index)"
          @focusin="desktopOpenIndex = index" @focusout="onDesktopFocusOut($event, index)">
          <div class="flex items-center rounded-[3px] transition-colors duration-200 hover:bg-[#eef3ff]"
            :class="item.href === currentPage || desktopOpenIndex === index ? 'bg-[#e8eefc] text-[#123d75]' : 'text-[#1b2b41]'">
            <a :href="item.href" :aria-current="item.href === currentPage ? 'page' : undefined"
              class="rounded-l-[3px] py-2.5 pl-3 pr-1 text-[13px] font-medium hover:text-[#123d75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]"
              :class="item.href === currentPage ? 'font-semibold' : ''" @click="closeMenus">{{ item.label }}</a>
            <button :id="`desktop-nav-toggle-${index}`" type="button" :aria-label="`${item.label} sections`"
              :aria-expanded="desktopOpenIndex === index" :aria-controls="`desktop-nav-panel-${index}`"
              class="flex size-8 items-center justify-center rounded-r-[3px] hover:text-[#123d75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4]"
              @click="desktopOpenIndex = desktopOpenIndex === index ? null : index">
              <ChevronDown class="size-3.5 transition-transform duration-200" :class="desktopOpenIndex === index ? 'rotate-180' : ''" aria-hidden="true" />
            </button>
          </div>
          <Transition name="nav-dropdown">
            <div v-show="desktopOpenIndex === index" :id="`desktop-nav-panel-${index}`" class="absolute left-1/2 top-full w-[310px] -translate-x-1/2 pt-3">
              <div class="overflow-hidden rounded-[6px] border border-[#e0e9f5] bg-white p-2 shadow-[0_18px_40px_rgba(12,45,85,0.16)]">
                <p class="px-3 pb-1.5 pt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#52739b]">Explore {{ item.label }}</p>
                <a v-for="child in item.children" :key="child.href" :href="child.href"
                  class="block rounded-[3px] px-3 py-2.5 text-[13px] font-medium leading-[1.35] text-[#17365f] transition-colors duration-200 hover:bg-[#edf3ff] hover:text-[#0d548f] focus-visible:bg-[#edf3ff] focus-visible:outline-2 focus-visible:outline-[#4a90d4]"
                  @click="closeMenus">{{ child.label }}</a>
              </div>
            </div>
          </Transition>
        </div>
      </nav>

      <a href="/contact/#contact-inquiry" class="hidden min-h-10 shrink-0 items-center justify-center rounded-[2px] bg-[#123d75] px-5 text-[12px] font-semibold text-white transition-colors duration-200 hover:bg-[#0b2e59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a90d4] lg:inline-flex">
        Request a Consultation
      </a>

      <button id="mobile-menu-toggle" type="button" class="inline-flex size-10 items-center justify-center rounded-md text-[#12315a] transition-colors hover:bg-[#eaf0ff] focus-visible:outline-2 focus-visible:outline-[#4a90d4] lg:hidden"
        :aria-expanded="menuOpen" aria-controls="mobile-navigation" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="toggleMobileMenu">
        <X v-if="menuOpen" class="size-5" aria-hidden="true" />
        <Menu v-else class="size-5" aria-hidden="true" />
      </button>
    </div>
    <Transition name="nav-mobile">
      <nav v-if="menuOpen" id="mobile-navigation" aria-label="Mobile navigation" class="max-h-[min(75vh,680px)] overflow-y-auto border-t border-[#e4ebf7] bg-white px-5 pb-5 pt-3 lg:hidden">
        <div class="mx-auto flex max-w-[1360px] flex-col gap-1">
          <div v-for="item in site.navigation" :key="item.href" class="rounded-[4px]" :class="item.href === currentPage ? 'bg-[#f4f7fe]' : ''">
            <div class="flex items-center">
              <a :href="item.href" :aria-current="item.href === currentPage ? 'page' : undefined"
                class="flex min-h-11 flex-1 items-center rounded-l-[4px] px-3 text-[15px] font-medium text-[#173353] hover:bg-[#eaf0ff] focus-visible:outline-2 focus-visible:outline-[#4a90d4]"
                :class="item.href === currentPage ? 'font-semibold text-[#123c70]' : ''" @click="closeMenus">{{ item.label }}</a>
              <button :id="`mobile-nav-toggle-${item.href}`" type="button" :aria-label="`${item.label} sections`"
                :aria-expanded="mobileSubmenu === item.href" :aria-controls="`mobile-nav-panel-${item.href}`"
                class="flex size-11 shrink-0 items-center justify-center rounded-r-[4px] text-[#225a91] hover:bg-[#eaf0ff] focus-visible:outline-2 focus-visible:outline-[#4a90d4]"
                @click="mobileSubmenu = mobileSubmenu === item.href ? null : item.href">
                <ChevronDown class="size-4 transition-transform duration-300" :class="mobileSubmenu === item.href ? 'rotate-180' : ''" aria-hidden="true" />
              </button>
            </div>
            <div :id="`mobile-nav-panel-${item.href}`" class="nav-accordion" :class="mobileSubmenu === item.href ? 'is-open' : ''" :inert="mobileSubmenu !== item.href" :aria-hidden="mobileSubmenu !== item.href">
              <div class="overflow-hidden">
                <div class="border-l-2 border-[#9cdbe9] pb-2 pl-3 ml-3">
                  <a v-for="child in item.children" :key="child.href" :href="child.href" class="block rounded-[3px] px-3 py-2.5 text-[14px] leading-[1.35] text-[#254c78] hover:bg-[#eaf0ff] focus-visible:outline-2 focus-visible:outline-[#4a90d4]" @click="closeMenus">{{ child.label }}</a>
                </div>
              </div>
            </div>
          </div>
          <a class="mt-3 inline-flex min-h-11 items-center justify-center rounded bg-[#123d75] px-4 py-3 text-sm font-semibold text-white" href="/contact/#contact-inquiry" @click="closeMenus">Request a Consultation</a>
        </div>
      </nav>
    </Transition>
  </header>
</template>
