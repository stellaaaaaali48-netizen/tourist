<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import spots from '../data/spots.json'
import site from '../data/site.json'
import mapLayout from '../data/mapLayout.json'
import { assetUrl } from '../utils/asset'

const CROWD_COLORS = site.crowdColors

const activeId = ref(null)
const cardVisible = ref(false)
const trafficOpen = ref(false)
const searchQuery = ref('')
const gpsText = ref('点击景点查看详情')
const parallax = ref({ x: 0, y: 0 })
const mapReady = ref(false)
const isCoarse = ref(false)

const mapBgUrl = assetUrl(mapLayout.image)

const activeSpot = computed(() => spots.find((s) => s.id === activeId.value) || null)

const mapSpots = computed(() =>
  spots
    .map((spot) => {
      const pos = mapLayout.positions[spot.id]
      if (!pos) return null
      return { ...spot, mapX: pos.x, mapY: pos.y }
    })
    .filter(Boolean),
)

const visibleSpots = computed(() => {
  const q = searchQuery.value.trim()
  if (!q) return mapSpots.value
  return mapSpots.value.filter((s) => s.name.includes(q))
})

const trafficList = computed(() => {
  const order = { high: 0, medium: 1, low: 2 }
  return [...spots].sort((a, b) => order[a.crowd] - order[b.crowd])
})

const hotspots = computed(() =>
  visibleSpots.value
    .filter((s) => s.crowd === 'high' || s.crowd === 'medium')
    .map((s) => ({
      id: s.id,
      x: s.mapX,
      y: s.mapY,
      color: CROWD_COLORS[s.crowd],
      size: s.crowd === 'high' ? 96 : 72,
      opacity: s.crowd === 'high' ? 0.26 : 0.16,
    })),
)

function selectSpot(id) {
  activeId.value = id
  cardVisible.value = true
  const spot = spots.find((s) => s.id === id)
  if (spot) gpsText.value = `已选择 · ${spot.name}`
}

function hideCard() {
  cardVisible.value = false
}

function toggleTraffic() {
  trafficOpen.value = !trafficOpen.value
}

function onTrafficItem(id) {
  selectSpot(id)
  trafficOpen.value = false
}

function locate() {
  if (activeId.value) selectSpot(activeId.value)
  else {
    activeId.value = null
    cardVisible.value = false
    gpsText.value = '点击景点查看详情'
  }
}

function onPointerMove(e) {
  if (isCoarse.value) return
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  const nx = (e.clientX - rect.left) / rect.width - 0.5
  const ny = (e.clientY - rect.top) / rect.height - 0.5
  parallax.value = { x: nx * 10, y: ny * 6 }
}

function onPointerLeave() {
  parallax.value = { x: 0, y: 0 }
}

const sceneStyle = computed(() => ({
  backgroundImage: `url(${mapBgUrl})`,
  transform: isCoarse.value
    ? 'none'
    : `translate3d(${parallax.value.x}px, ${parallax.value.y}px, 0) scale(1.04)`,
}))

function preloadMap() {
  const img = new Image()
  img.onload = () => { mapReady.value = true }
  img.onerror = () => { mapReady.value = true }
  img.src = mapBgUrl
}

onMounted(() => {
  isCoarse.value = window.matchMedia('(pointer: coarse), (max-width: 768px)').matches
  preloadMap()
})

onBeforeUnmount(() => {
  parallax.value = { x: 0, y: 0 }
})
</script>

<template>
  <div
    class="home-page home-page--scenic"
    :class="{ 'home-page--map-ready': mapReady }"
    @pointerleave="onPointerLeave"
    @mousemove="onPointerMove"
  >
    <header class="home-topbar">
      <div class="home-topbar__brand">{{ site.brand }}</div>
      <div class="home-topbar__gps">
        <span class="home-topbar__gps-dot"></span>
        <span>{{ gpsText }}</span>
      </div>
      <div class="home-topbar__search">
        <input v-model="searchQuery" type="search" placeholder="搜索景点…" enterkeyhint="search" />
        <span class="material-symbols-outlined">search</span>
      </div>
      <div class="home-topbar__actions">
        <button type="button" title="拥堵概览" @click="toggleTraffic"><span class="material-symbols-outlined">traffic</span></button>
        <button type="button" title="复位视角" @click="locate"><span class="material-symbols-outlined">my_location</span></button>
      </div>
    </header>

    <div class="scenic-map">
      <div class="scenic-map__scene" :style="sceneStyle">
        <div
          v-for="h in hotspots"
          :key="`glow-${h.id}`"
          class="scenic-glow"
          :style="{
            left: h.x + '%',
            top: h.y + '%',
            width: h.size + 'px',
            height: h.size + 'px',
            background: h.color,
            opacity: h.opacity,
          }"
        />

        <button
          v-for="s in visibleSpots"
          :key="s.id"
          type="button"
          class="scenic-pin"
          :class="{ 'scenic-pin--active': activeId === s.id }"
          :style="{ left: s.mapX + '%', top: s.mapY + '%' }"
          :title="s.name"
          @click.stop="selectSpot(s.id)"
        >
          <span class="scenic-pin__dot" :style="{ '--pin-color': CROWD_COLORS[s.crowd] }" />
          <span class="scenic-pin__label">{{ s.name }}</span>
        </button>
      </div>

      <div class="scenic-map__compass" aria-hidden="true">
        <span class="material-symbols-outlined">explore</span>
        <small>N</small>
      </div>
      <div class="scenic-map__scale" aria-hidden="true">
        <span></span>
        <small>约 10 km</small>
      </div>
    </div>

    <aside class="traffic-panel" :class="{ 'traffic-panel--open': trafficOpen }">
      <div class="traffic-panel__head">
        <h3>实时拥堵情况</h3>
        <button type="button" @click="trafficOpen = false">×</button>
      </div>
      <ul class="traffic-panel__list">
        <li
          v-for="s in trafficList"
          :key="s.id"
          class="traffic-panel__item"
          @click="onTrafficItem(s.id)"
        >
          <span class="traffic-panel__dot" :style="{ background: CROWD_COLORS[s.crowd] }"></span>
          <span class="traffic-panel__name">{{ s.name }}</span>
          <span class="traffic-panel__status">{{ s.crowdLabel }}</span>
          <span class="traffic-panel__wait">{{ s.waitMin ? s.waitMin + '分钟' : '—' }}</span>
        </li>
      </ul>
    </aside>

    <aside class="home-card" :class="{ 'home-card--visible': cardVisible }">
      <button type="button" class="home-card__close" @click="hideCard">×</button>
      <template v-if="activeSpot">
        <div class="home-card__media">
          <img
            :src="assetUrl(activeSpot.image)"
            :alt="activeSpot.name"
            loading="eager"
            decoding="async"
          />
          <span class="home-card__tag">{{ activeSpot.tag }}</span>
        </div>
        <div class="home-card__body">
          <div class="home-card__header">
            <div>
              <h2 class="home-card__title">欢迎来到{{ activeSpot.name }}</h2>
              <p class="home-card__subtitle">{{ activeSpot.nameEn }}</p>
            </div>
            <span class="home-card__crowd" :class="`home-card__crowd--${activeSpot.crowd}`">
              {{ activeSpot.crowdLabel }}
            </span>
          </div>
          <p class="home-card__desc">{{ activeSpot.desc }}</p>
          <div class="home-card__traffic">
            <span class="material-symbols-outlined" style="font-size:14px">traffic</span>
            {{ activeSpot.traffic.road }} · 排队约{{ activeSpot.waitMin }}分钟 · 停车{{ activeSpot.parking }}
          </div>
          <div v-if="activeSpot.nav" class="home-card__next">
            <span>下一站 · {{ activeSpot.nav.nextSpot }}</span>
            <strong>{{ activeSpot.nav.nextTime }} · {{ activeSpot.nav.nextDist }}</strong>
          </div>
          <div class="home-card__actions">
            <router-link class="home-card__action" :to="`/spot/${activeSpot.id}?tab=detail`">
              <span class="material-symbols-outlined">info</span><span>景点详情</span>
            </router-link>
            <router-link class="home-card__action" :to="`/spot/${activeSpot.id}?tab=photo`">
              <span class="material-symbols-outlined">photo_camera</span><span>打卡机位</span>
            </router-link>
            <router-link class="home-card__action" :to="`/spot/${activeSpot.id}?tab=food`">
              <span class="material-symbols-outlined">restaurant</span><span>周边美食</span>
            </router-link>
            <router-link class="home-card__action home-card__action--primary" :to="`/spot/${activeSpot.id}?tab=nav`">
              <span class="material-symbols-outlined">near_me</span><span>一键导航</span>
            </router-link>
          </div>
        </div>
      </template>
    </aside>
  </div>
</template>
