<script setup lang="ts">
import { ImageIcon, Network, Server } from '@lucide/vue'

defineProps<{ src?: string; alt: string; label: string; kind?: 'server' | 'network' }>()
</script>

<template>
  <div class="relative flex min-h-[240px] w-full items-center justify-center overflow-hidden bg-[#e8edf5]">
    <img v-if="src" :src="src" :alt="alt" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
    <div v-else class="flex flex-col items-center gap-3 px-5 text-center text-[#6c7f97]" role="img" :aria-label="`${label} image placeholder`">
      <span class="relative flex size-16 items-center justify-center rounded-[4px] border border-[#cbd7e6] bg-[#f4f7fb] text-[#7790ac]"><Network v-if="kind === 'network'" class="size-8" :stroke-width="1.4" aria-hidden="true" /><Server v-else class="size-8" :stroke-width="1.4" aria-hidden="true" /><ImageIcon class="absolute -right-2 -bottom-2 size-5 bg-[#f4f7fb] p-0.5" aria-hidden="true" /></span>
      <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">{{ label }} image coming soon</span>
    </div>
  </div>
</template>
