<script setup lang="ts">
import { ImageIcon } from '@lucide/vue'

defineProps<{ src?: string; alt: string }>()
</script>

<template>
  <figure class="relative isolate mt-5 flex min-h-[220px] overflow-hidden rounded-[5px] bg-[#0b294e] sm:min-h-[250px] lg:min-h-[260px]">
    <img v-if="src" :src="src" :alt="alt" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
    <div v-if="src" class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07182e]/75 via-[#07182e]/10 to-transparent" aria-hidden="true"></div>
    <div v-else class="pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" style="background: radial-gradient(circle at 67% 36%, rgba(39,117,179,.75), transparent 38%), linear-gradient(125deg, transparent 25%, rgba(69,143,192,.13) 25%, rgba(69,143,192,.13) 26%, transparent 26%, transparent 51%, rgba(69,143,192,.13) 51%, rgba(69,143,192,.13) 52%, transparent 52%); background-size: auto, 42px 42px;"></div>
    <div v-if="!src" class="relative flex flex-1 flex-col items-center justify-center gap-3 px-6 pb-10 text-center text-[#c4d7ec]">
      <span class="flex size-12 items-center justify-center rounded-lg border border-white/20 bg-white/10"><ImageIcon class="size-6" aria-hidden="true" /></span>
      <span class="font-mono text-[10px] font-semibold uppercase tracking-[0.17em]">Team image coming soon</span>
    </div>
    <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07182e] to-transparent px-5 pb-4 pt-8 font-mono text-[10px] font-medium tracking-[0.04em] text-white sm:px-6">
      Field-Ready Implementation by CyNetX Certified Systems Specialists
    </figcaption>
  </figure>
</template>
