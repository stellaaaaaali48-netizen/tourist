<script setup>
import PageShell from '../components/PageShell.vue'
import foods from '../data/foods.json'
import { assetUrl } from '../utils/asset'

const badgeClass = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  tertiary: 'bg-tertiary',
  'primary-container': 'bg-primary-container',
}
</script>

<template>
  <PageShell>
    <template #title>湖畔精选 - 美食推荐</template>

    <div class="space-y-8">
      <div class="flex items-center justify-between">
        <h3 class="font-headline-lg text-headline-lg flex items-center gap-3">
          <span class="material-symbols-outlined text-primary">restaurant_menu</span> 哈萨克美食
        </h3>
        <div class="flex gap-4">
          <select class="bg-white/50 border-none rounded-lg text-sm text-on-surface-variant focus:ring-1 focus:ring-primary/30 py-2 pl-4 pr-10">
            <option>按评分排序</option>
            <option>按价格排序</option>
            <option>按距离排序</option>
          </select>
          <span class="text-primary font-label-sm cursor-pointer hover:underline self-center">查看全部</span>
        </div>
      </div>

      <!-- 主推卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div
          v-for="f in foods.featured"
          :key="f.name"
          class="glass-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group flex flex-col h-full"
        >
          <div class="h-48 overflow-hidden image-zoom relative flex-shrink-0">
            <img class="w-full h-full object-cover transition-transform duration-500" :src="assetUrl(f.image)" :alt="f.name" />
            <div
              v-if="f.badge"
              class="absolute top-3 left-3 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
              :class="badgeClass[f.badgeColor]"
            >
              {{ f.badge }}
            </div>
          </div>
          <div class="p-6 flex flex-col flex-1">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-title-md text-on-surface text-lg">{{ f.name }}</h4>
              <div class="flex items-center text-primary">
                <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: 'FILL' 1;">star</span>
                <span class="font-label-sm ml-1">{{ f.rating }}</span>
              </div>
            </div>
            <p class="text-on-surface-variant text-sm mb-4 line-clamp-2">{{ f.desc }}</p>
            <div class="mt-auto pt-4 border-t border-white/20 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="text-[10px] text-outline uppercase">{{ f.priceLabel }}</span>
                <span class="font-label-sm text-primary font-bold">{{ f.price }}</span>
              </div>
              <span class="font-label-sm text-on-surface-variant flex items-center">
                <span class="material-symbols-outlined text-[14px] mr-1">location_on</span> {{ f.distance }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 次要行 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="f in foods.secondary"
          :key="f.name"
          class="glass-card p-6 rounded-xl flex items-center gap-6 group hover:shadow-md transition-shadow"
        >
          <div class="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 image-zoom">
            <img class="w-full h-full object-cover transition-transform" :src="assetUrl(f.image)" :alt="f.name" />
          </div>
          <div class="flex-1">
            <h5 class="font-title-md text-on-surface text-lg mb-1">{{ f.name }}</h5>
            <p class="text-on-surface-variant text-sm line-clamp-2">{{ f.desc }}</p>
            <div class="flex items-center gap-3 mt-2">
              <span class="text-primary font-bold">{{ f.price }}</span>
              <span class="text-[10px] text-outline px-2 py-0.5 border border-outline/30 rounded-full">{{ f.tag }}</span>
            </div>
          </div>
          <button class="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
            <span class="material-symbols-outlined">add_shopping_cart</span>
          </button>
        </div>
      </div>
    </div>
  </PageShell>
</template>
