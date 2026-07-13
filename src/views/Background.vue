<script setup>
import PageShell from '../components/PageShell.vue'
import bg from '../data/background.json'
</script>

<template>
  <PageShell>
    <template #title>景区背景介绍</template>

    <!-- Hero -->
    <div class="glass-card rounded-xl overflow-hidden mb-8 grid grid-cols-1 lg:grid-cols-2">
      <div class="h-72 lg:h-auto overflow-hidden image-zoom">
        <img class="w-full h-full object-cover transition-transform duration-500" :src="bg.hero.image" alt="赛里木湖全景" />
      </div>
      <div class="p-10 flex flex-col justify-center">
        <span class="text-primary font-label-sm mb-2">{{ bg.hero.level }}</span>
        <h3 class="font-headline-lg text-headline-lg text-primary mb-4">{{ bg.hero.title }}</h3>
        <p v-for="(p, i) in bg.hero.paragraphs" :key="i" class="text-on-surface-variant leading-relaxed mb-4">{{ p }}</p>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
      <div v-for="s in bg.stats" :key="s.label" class="glass-card rounded-xl p-6 text-center">
        <div class="text-3xl font-bold text-primary">{{ s.value }}</div>
        <div class="text-sm text-on-surface-variant mt-1">{{ s.label }}</div>
      </div>
    </div>

    <!-- Content Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="c in bg.cards" :key="c.title" class="glass-card rounded-xl p-6">
        <div class="flex items-center gap-3 mb-4">
          <span class="material-symbols-outlined text-primary text-2xl">{{ c.icon }}</span>
          <h4 class="font-title-md text-lg">{{ c.title }}</h4>
        </div>
        <p v-if="c.text" class="text-on-surface-variant text-sm leading-relaxed">{{ c.text }}</p>
        <ul v-if="c.list" class="text-on-surface-variant text-sm space-y-2">
          <li v-for="(li, i) in c.list" :key="i">
            <strong class="text-on-surface">{{ li.strong }}</strong>{{ li.text }}
          </li>
        </ul>
      </div>
    </div>

    <!-- Timeline -->
    <div class="mt-10">
      <h3 class="font-headline-lg text-headline-lg flex items-center gap-3 mb-6">
        <span class="material-symbols-outlined text-primary">timeline</span> 环湖游览建议
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div v-for="t in bg.timeline" :key="t.step" class="glass-card rounded-xl p-5 flex gap-4">
          <div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold flex-shrink-0">
            {{ t.step }}
          </div>
          <div>
            <h5 class="font-title-md mb-1">{{ t.title }}</h5>
            <p class="text-sm text-on-surface-variant">{{ t.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </PageShell>
</template>
