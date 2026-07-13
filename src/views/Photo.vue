<script setup>
import PageShell from '../components/PageShell.vue'
import photoSpots from '../data/photoSpots.json'

// 明确写出完整类名，便于 Tailwind 内容扫描生成对应样式
const tagClass = {
  primary: 'bg-primary/10 text-primary',
  yellow: 'bg-yellow-500/10 text-yellow-700',
  green: 'bg-green-500/10 text-green-700',
  outline: 'bg-white/50 text-outline',
}
const badgeClass = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  tertiary: 'bg-tertiary',
  'primary-container': 'bg-primary-container',
}
</script>

<template>
  <PageShell search-placeholder="搜索机位...">
    <template #title>精选机位 - 拍照打卡</template>

    <div class="flex items-center justify-between mb-8">
      <h3 class="font-headline-lg text-headline-lg flex items-center gap-3">
        <span class="material-symbols-outlined text-primary">photo_library</span> 热门打卡点
      </h3>
      <select class="bg-white/50 border-none rounded-lg text-sm text-on-surface-variant py-2 pl-4 pr-10">
        <option>按热度排序</option>
        <option>按拥挤度排序</option>
        <option>按距离排序</option>
      </select>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <div
        v-for="p in photoSpots"
        :key="p.name"
        class="glass-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
      >
        <div class="h-56 overflow-hidden image-zoom relative">
          <img class="w-full h-full object-cover transition-transform duration-500" :src="p.image" :alt="p.name" />
          <div
            v-if="p.badge"
            class="absolute top-3 left-3 text-white px-3 py-1 rounded-full text-[10px] font-bold"
            :class="badgeClass[p.badgeColor]"
          >
            {{ p.badge }}
          </div>
          <div
            v-if="p.likes"
            class="absolute bottom-3 right-3 bg-black/50 text-white px-2 py-1 rounded text-[10px] flex items-center gap-1"
          >
            <span class="material-symbols-outlined text-[12px]">favorite</span> {{ p.likes }}
          </div>
        </div>
        <div class="p-6 flex-1 flex flex-col">
          <h4 class="font-title-md text-lg mb-1">{{ p.name }}</h4>
          <p class="text-on-surface-variant text-sm mb-3">{{ p.desc }}</p>
          <div class="flex flex-wrap gap-2 mb-4">
            <span
              v-for="(t, i) in p.tags"
              :key="i"
              class="text-[10px] px-2 py-0.5 rounded-full"
              :class="tagClass[t.color]"
            >
              {{ t.text }}
            </span>
          </div>
          <div class="mt-auto flex justify-between items-center pt-3 border-t border-white/20">
            <span class="text-sm text-on-surface-variant flex items-center">
              <span class="material-symbols-outlined text-[14px] mr-1">location_on</span> {{ p.distance }}
            </span>
            <button class="text-primary text-sm font-label-sm hover:underline">导航前往 →</button>
          </div>
        </div>
      </div>
    </div>
  </PageShell>
</template>
