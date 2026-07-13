<script setup>
import { useRoute } from 'vue-router'
import site from '../data/site.json'

const route = useRoute()
const isActive = (to) => route.path === to
</script>

<template>
  <aside class="h-full w-64 fixed left-0 top-0 bg-surface/70 backdrop-blur-xl border-r border-white/40 flex flex-col py-8 z-50">
    <div class="px-6 mb-10">
      <h1 class="font-headline-lg text-headline-lg font-bold text-primary">赛里木湖</h1>
    </div>
    <nav class="flex-1 space-y-2">
      <router-link
        v-for="item in site.nav"
        :key="item.to"
        :to="item.to"
        class="flex items-center px-6 py-3 transition-colors duration-150"
        :class="isActive(item.to) ? 'nav-active' : 'text-on-surface-variant hover:bg-primary/10'"
      >
        <span class="material-symbols-outlined mr-3">{{ item.icon }}</span>
        <span class="font-body-md">{{ item.label }}</span>
      </router-link>
    </nav>
  </aside>
</template>
