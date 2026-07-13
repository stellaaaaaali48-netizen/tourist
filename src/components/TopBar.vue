<script setup>
import site from '../data/site.json'

defineProps({
  searchPlaceholder: { type: String, default: '搜索目的地...' },
})
</script>

<template>
  <header class="sticky top-0 w-full h-16 flex justify-between items-center px-10 glass-nav border-b border-white/40 z-40">
    <div class="flex items-center gap-8">
      <span class="font-title-md text-title-md font-black text-primary">{{ site.shortBrand }}</span>
      <div class="flex gap-6">
        <span
          v-for="stat in site.statusBar"
          :key="stat.label"
          class="font-label-sm text-on-surface-variant flex items-center gap-1"
        >
          <span class="material-symbols-outlined text-[16px]">{{ stat.icon }}</span>
          {{ stat.label }}: {{ stat.value }}
        </span>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <div class="relative">
        <input
          class="bg-white/40 border-none rounded-full px-4 py-1.5 text-sm focus:ring-2 focus:ring-primary/20 w-48 transition-all"
          :placeholder="searchPlaceholder"
          type="text"
        >
        <span class="material-symbols-outlined absolute right-3 top-1.5 text-primary text-[20px]">search</span>
      </div>
      <button class="text-on-surface-variant hover:text-primary transition-opacity saturate-150">
        <span class="material-symbols-outlined">notifications</span>
      </button>
      <button class="text-on-surface-variant hover:text-primary transition-opacity saturate-150">
        <span class="material-symbols-outlined">settings</span>
      </button>
    </div>
  </header>
</template>
