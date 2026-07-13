<script setup>
import { onMounted, onUpdated } from 'vue'
import SideNav from './SideNav.vue'
import TopBar from './TopBar.vue'

defineProps({
  searchPlaceholder: { type: String, default: '搜索目的地...' },
})

function bindGlassGlow() {
  document.querySelectorAll('.glass-card').forEach((card) => {
    if (card.dataset.glowBound) return
    card.dataset.glowBound = '1'
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
    })
  })
}

onMounted(bindGlassGlow)
onUpdated(bindGlassGlow)
</script>

<template>
  <SideNav />
  <main class="ml-64 min-h-screen">
    <TopBar :search-placeholder="searchPlaceholder" />
    <section class="p-10 max-w-[1600px] mx-auto">
      <div class="mb-12">
        <h2 class="font-headline-xl text-headline-xl text-primary mb-2"><slot name="title" /></h2>
        <div class="h-1 w-24 bg-gradient-to-r from-primary to-secondary-container rounded-full"></div>
      </div>
      <slot />
    </section>
  </main>
</template>
