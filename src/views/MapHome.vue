<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import L from 'leaflet'
import spots from '../data/spots.json'
import site from '../data/site.json'

const CROWD_COLORS = site.crowdColors
const mapEl = ref(null)

let map = null
const markers = {}

const activeId = ref(null)
const cardVisible = ref(false)
const trafficOpen = ref(false)
const searchQuery = ref('')
const gpsText = ref('点击景点查看详情')

const activeSpot = computed(() => spots.find((s) => s.id === activeId.value) || null)

const trafficList = computed(() => {
  const order = { high: 0, medium: 1, low: 2 }
  return [...spots].sort((a, b) => order[a.crowd] - order[b.crowd])
})

function pinIcon(color, active) {
  const s = active ? 36 : 28
  return L.divIcon({
    className: 'leaflet-pin-wrap',
    html: `<div class="leaflet-pin ${active ? 'leaflet-pin--active' : ''}" style="--pin-color:${color}">
      <span class="leaflet-pin__dot"></span>
    </div>`,
    iconSize: [s, s],
    iconAnchor: [s / 2, s / 2],
  })
}

function selectSpot(id) {
  activeId.value = id
  Object.entries(markers).forEach(([sid, m]) => {
    m.marker.setIcon(pinIcon(CROWD_COLORS[m.spot.crowd], sid === id))
  })
  cardVisible.value = true
  const spot = markers[id].spot
  gpsText.value = `已选择 · ${spot.name}`
  map.panTo([spot.lat, spot.lng], { animate: true })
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
  else map.setView(site.map.center, site.map.zoom)
}

watch(searchQuery, (q) => {
  const query = q.trim()
  Object.values(markers).forEach(({ marker, spot }) => {
    if (!query || spot.name.includes(query)) marker.addTo(map)
    else map.removeLayer(marker)
  })
})

onMounted(() => {
  map = L.map(mapEl.value, { zoomControl: false }).setView(site.map.center, site.map.zoom)
  L.control.zoom({ position: 'bottomright' }).addTo(map)

  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Esri · 赛里木湖卫星实景',
    maxZoom: 18,
  }).addTo(map)

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd',
    maxZoom: 18,
    opacity: 0.7,
  }).addTo(map)

  spots.forEach((spot) => {
    const marker = L.marker([spot.lat, spot.lng], { icon: pinIcon(CROWD_COLORS[spot.crowd], false) })
      .addTo(map)
      .bindTooltip(spot.name, { direction: 'top', offset: [0, -14], className: 'map-tooltip' })
    marker.on('click', () => selectSpot(spot.id))
    markers[spot.id] = { marker, spot }
  })
})

onBeforeUnmount(() => {
  if (map) map.remove()
})
</script>

<template>
  <div class="home-page">
    <header class="home-topbar">
      <div class="home-topbar__brand">{{ site.brand }}</div>
      <div class="home-topbar__gps">
        <span class="home-topbar__gps-dot"></span>
        <span>{{ gpsText }}</span>
      </div>
      <div class="home-topbar__search">
        <input v-model="searchQuery" type="text" placeholder="搜索景点…" />
        <span class="material-symbols-outlined">search</span>
      </div>
      <div class="home-topbar__actions">
        <button title="拥堵概览" @click="toggleTraffic"><span class="material-symbols-outlined">traffic</span></button>
        <button title="我的位置" @click="locate"><span class="material-symbols-outlined">my_location</span></button>
      </div>
    </header>

    <div ref="mapEl" class="home-leaflet-map"></div>

    <!-- 拥堵概览面板 -->
    <aside class="traffic-panel" :class="{ 'traffic-panel--open': trafficOpen }">
      <div class="traffic-panel__head">
        <h3>实时拥堵情况</h3>
        <button @click="trafficOpen = false">×</button>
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

    <!-- 紧凑景点卡片 -->
    <aside class="home-card" :class="{ 'home-card--visible': cardVisible }">
      <button class="home-card__close" @click="hideCard">×</button>
      <template v-if="activeSpot">
        <div class="home-card__media">
          <img :src="activeSpot.image" :alt="activeSpot.name" />
          <span class="home-card__tag">{{ activeSpot.tag }}</span>
        </div>
        <div class="home-card__body">
          <div class="home-card__header">
            <div>
              <h2 class="home-card__title">{{ activeSpot.name }}</h2>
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
          <div class="home-card__actions">
            <router-link class="home-card__action" :to="`/spot/${activeSpot.id}?tab=detail`">
              <span class="material-symbols-outlined">info</span><span>景点详情</span>
            </router-link>
            <router-link class="home-card__action" :to="`/spot/${activeSpot.id}?tab=photo`">
              <span class="material-symbols-outlined">photo_camera</span><span>打卡机位</span>
            </router-link>
            <router-link class="home-card__action" :to="`/spot/${activeSpot.id}?tab=food`">
              <span class="material-symbols-outlined">restaurant</span><span>美食推荐</span>
            </router-link>
            <router-link class="home-card__action" :to="`/spot/${activeSpot.id}?tab=nav`">
              <span class="material-symbols-outlined">near_me</span><span>导航系统</span>
            </router-link>
          </div>
        </div>
      </template>
    </aside>
  </div>
</template>
