<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import L from 'leaflet'
import spots from '../data/spots.json'
import site from '../data/site.json'

const CROWD_COLORS = site.crowdColors
const route = useRoute()

const spot = computed(() => spots.find((s) => s.id === route.params.id) || null)

const tabs = [
  { key: 'detail', label: '景点详情' },
  { key: 'photo', label: '打卡机位' },
  { key: 'food', label: '美食推荐' },
  { key: 'traffic', label: '拥堵情况' },
  { key: 'nav', label: '导航系统' },
]

const activeTab = ref(route.query.tab || 'detail')
const navMapEl = ref(null)
let navMap = null

const crowdIcon = computed(() => {
  if (!spot.value) return ''
  return spot.value.crowd === 'high' ? '🔴' : spot.value.crowd === 'medium' ? '🟡' : '🟢'
})

const amapUrl = computed(() => {
  if (!spot.value) return '#'
  return `https://uri.amap.com/marker?position=${spot.value.lng},${spot.value.lat}&name=${encodeURIComponent(spot.value.name)}`
})

function pinIcon(color) {
  return L.divIcon({
    className: 'leaflet-pin-wrap',
    html: `<div class="leaflet-pin leaflet-pin--active" style="--pin-color:${color}"><span class="leaflet-pin__dot"></span></div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  })
}

function renderNavMap() {
  if (!spot.value || !navMapEl.value) return
  if (navMap) {
    navMap.remove()
    navMap = null
  }
  navMap = L.map(navMapEl.value).setView([spot.value.lat, spot.value.lng], 13)
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Esri',
    maxZoom: 18,
  }).addTo(navMap)
  L.marker([spot.value.lat, spot.value.lng], { icon: pinIcon(CROWD_COLORS[spot.value.crowd]) })
    .addTo(navMap)
    .bindPopup(spot.value.name)
    .openPopup()
  spots.forEach((s) => {
    if (s.id !== spot.value.id) {
      L.circleMarker([s.lat, s.lng], {
        radius: 5,
        color: CROWD_COLORS[s.crowd],
        fillColor: CROWD_COLORS[s.crowd],
        fillOpacity: 0.8,
      })
        .addTo(navMap)
        .bindPopup(s.name)
    }
  })
  setTimeout(() => navMap && navMap.invalidateSize(), 60)
}

function switchTab(name) {
  activeTab.value = name
  if (name === 'nav') nextTick(renderNavMap)
}

watch(activeTab, (t) => {
  if (t === 'nav') nextTick(renderNavMap)
})

onMounted(() => {
  if (spot.value) document.title = `${spot.value.name} · 赛里木湖智慧导览`
  if (activeTab.value === 'nav') nextTick(renderNavMap)
})

onBeforeUnmount(() => {
  if (navMap) navMap.remove()
})
</script>

<template>
  <div v-if="!spot" class="empty-tip">
    未找到该景点，<router-link to="/">返回地图</router-link>
  </div>

  <template v-else>
    <header class="spot-header">
      <router-link to="/" class="spot-header__back">
        <span class="material-symbols-outlined">arrow_back</span> 返回地图
      </router-link>
      <h1>{{ spot.name }}</h1>
    </header>

    <div class="spot-hero">
      <img :src="spot.image" :alt="spot.name" />
      <div class="spot-hero__overlay">
        <span class="spot-hero__tag">{{ spot.tag }}</span>
        <h2>{{ spot.name }}</h2>
        <p>{{ spot.nameEn }}</p>
      </div>
    </div>

    <nav class="spot-tabs">
      <button
        v-for="t in tabs"
        :key="t.key"
        class="spot-tabs__btn"
        :class="{ 'spot-tabs__btn--active': activeTab === t.key }"
        @click="switchTab(t.key)"
      >
        {{ t.label }}
      </button>
    </nav>

    <main class="spot-main">
      <!-- 景点详情 -->
      <section class="spot-panel" :class="{ 'spot-panel--active': activeTab === 'detail' }">
        <div class="info-card"><h3>景点介绍</h3><p>{{ spot.detail.intro }}</p></div>
        <div class="info-card"><h3>历史文化</h3><p>{{ spot.detail.history }}</p></div>
        <div class="info-card">
          <h3>实用信息</h3>
          <dl>
            <dt>开放时间</dt><dd>{{ spot.detail.openTime }}</dd>
            <dt>建议时长</dt><dd>{{ spot.detail.duration }}</dd>
            <dt>门票</dt><dd>{{ spot.detail.ticket }}</dd>
          </dl>
        </div>
      </section>

      <!-- 打卡机位 -->
      <section class="spot-panel" :class="{ 'spot-panel--active': activeTab === 'photo' }">
        <p v-if="!spot.photos.length" class="empty-tip">暂无打卡机位信息</p>
        <div v-for="p in spot.photos" :key="p.name" class="list-card">
          <h4>📸 {{ p.name }}</h4>
          <p>{{ p.tip }}</p>
          <div class="meta"><span>⏰ 最佳时段：{{ p.bestTime }}</span></div>
        </div>
      </section>

      <!-- 美食推荐 -->
      <section class="spot-panel" :class="{ 'spot-panel--active': activeTab === 'food' }">
        <p v-if="!spot.foods.length" class="empty-tip">该景点暂无餐饮推荐，建议前往东门或毡房村</p>
        <div v-for="f in spot.foods" :key="f.name" class="list-card">
          <h4>{{ f.name }}</h4>
          <p>📍 {{ f.shop }} · {{ f.desc }}</p>
          <div class="price">{{ f.price }}</div>
        </div>
      </section>

      <!-- 拥堵情况 -->
      <section class="spot-panel" :class="{ 'spot-panel--active': activeTab === 'traffic' }">
        <div class="traffic-status" :class="`traffic-status--${spot.crowd}`">
          <span class="traffic-status__icon">{{ crowdIcon }}</span>
          <div>
            <div class="traffic-status__label">{{ spot.crowdLabel }}</div>
            <p style="font-size:12px;color:#727781;margin-top:4px">
              预计排队 {{ spot.waitMin }} 分钟 · 停车 {{ spot.parking }}
            </p>
          </div>
        </div>
        <div class="info-card">
          <h3>路况信息</h3>
          <dl>
            <dt>环湖公路</dt><dd>{{ spot.traffic.road }}</dd>
            <dt>路段说明</dt><dd>{{ spot.traffic.ringRoad }}</dd>
            <dt>出行建议</dt><dd>{{ spot.traffic.suggest }}</dd>
          </dl>
        </div>
      </section>

      <!-- 导航系统 -->
      <section class="spot-panel" :class="{ 'spot-panel--active': activeTab === 'nav' }">
        <div ref="navMapEl" class="nav-map"></div>
        <div class="nav-info">
          <h3>导航至 {{ spot.name }}</h3>
          <div class="nav-route">
            <div class="nav-route__item"><span>距东门</span><strong>{{ spot.nav.fromGate }}</strong></div>
            <div class="nav-route__item"><span>下一站推荐</span><strong>{{ spot.nav.nextSpot }}</strong></div>
            <div class="nav-route__item"><span>距离 / 时间</span><strong>{{ spot.nav.nextDist }} · {{ spot.nav.nextTime }}</strong></div>
          </div>
          <a class="nav-btn" :href="amapUrl" target="_blank">一键开启导航（高德地图）</a>
        </div>
      </section>
    </main>
  </template>
</template>
