<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import L from 'leaflet'
import spots from '../data/spots.json'
import site from '../data/site.json'
import { assetUrl } from '../utils/asset'

const CROWD_COLORS = site.crowdColors
const route = useRoute()

const spot = computed(() => spots.find((s) => s.id === route.params.id) || null)

const tabs = [
  { key: 'detail', label: '景点详情', icon: 'info', desc: '介绍与实用信息' },
  { key: 'photo', label: '打卡机位', icon: 'photo_camera', desc: '最佳拍摄点位' },
  { key: 'food', label: '美食推荐', icon: 'restaurant', desc: '周边特色餐饮' },
  { key: 'traffic', label: '拥堵情况', icon: 'traffic', desc: '实时客流路况' },
  { key: 'nav', label: '导航系统', icon: 'near_me', desc: '路线与一键导航' },
]

const activeTab = ref(route.query.tab || 'detail')
const navMapEl = ref(null)
let navMap = null

const activeTabMeta = computed(() => tabs.find((t) => t.key === activeTab.value) || tabs[0])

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

  <div v-else class="spot-page">
    <header class="spot-header">
      <router-link to="/" class="spot-header__back">
        <span class="material-symbols-outlined">arrow_back</span>
        <span>返回地图</span>
      </router-link>
      <div class="spot-header__center">
        <h1>{{ spot.name }}</h1>
        <span class="spot-header__en">{{ spot.nameEn }}</span>
      </div>
      <span class="spot-header__crowd" :class="`spot-header__crowd--${spot.crowd}`">
        {{ spot.crowdLabel }}
      </span>
    </header>

    <div class="spot-layout">
      <!-- 纵向侧栏导航 -->
      <aside class="spot-side">
        <div class="spot-side__hero">
          <img :src="assetUrl(spot.image)" :alt="spot.name" />
          <div class="spot-side__hero-mask">
            <span class="spot-side__tag">{{ spot.tag }}</span>
            <h2>{{ spot.name }}</h2>
            <p>{{ spot.nameEn }}</p>
          </div>
        </div>

        <nav class="spot-sidenav">
          <button
            v-for="t in tabs"
            :key="t.key"
            type="button"
            class="spot-sidenav__item"
            :class="{ 'spot-sidenav__item--active': activeTab === t.key }"
            @click="switchTab(t.key)"
          >
            <span class="spot-sidenav__icon material-symbols-outlined">{{ t.icon }}</span>
            <span class="spot-sidenav__text">
              <strong>{{ t.label }}</strong>
              <small>{{ t.desc }}</small>
            </span>
          </button>
        </nav>
      </aside>

      <!-- 右侧内容区 -->
      <main class="spot-content">
        <div class="spot-content__head">
          <div>
            <p class="spot-content__eyebrow">当前栏目</p>
            <h2>{{ activeTabMeta.label }}</h2>
            <p class="spot-content__desc">{{ activeTabMeta.desc }} · {{ spot.name }}</p>
          </div>
        </div>

        <!-- 景点详情 -->
        <section v-show="activeTab === 'detail'" class="spot-panel spot-panel--active">
          <div class="info-card">
            <div class="info-card__head">
              <span class="material-symbols-outlined">menu_book</span>
              <h3>景点介绍</h3>
            </div>
            <p>{{ spot.detail.intro }}</p>
          </div>
          <div class="info-card">
            <div class="info-card__head">
              <span class="material-symbols-outlined">history_edu</span>
              <h3>历史文化</h3>
            </div>
            <p>{{ spot.detail.history }}</p>
          </div>
          <div class="info-card">
            <div class="info-card__head">
              <span class="material-symbols-outlined">schedule</span>
              <h3>实用信息</h3>
            </div>
            <dl>
              <dt>开放时间</dt><dd>{{ spot.detail.openTime }}</dd>
              <dt>建议时长</dt><dd>{{ spot.detail.duration }}</dd>
              <dt>门票</dt><dd>{{ spot.detail.ticket }}</dd>
            </dl>
          </div>
        </section>

        <!-- 打卡机位 -->
        <section v-show="activeTab === 'photo'" class="spot-panel spot-panel--active">
          <p v-if="!spot.photos.length" class="empty-tip">暂无打卡机位信息</p>
          <div v-for="p in spot.photos" :key="p.name" class="list-card">
            <div class="list-card__icon material-symbols-outlined">photo_camera</div>
            <div class="list-card__body">
              <h4>{{ p.name }}</h4>
              <p>{{ p.tip }}</p>
              <div class="meta">
                <span class="material-symbols-outlined">schedule</span>
                最佳时段：{{ p.bestTime }}
              </div>
            </div>
          </div>
        </section>

        <!-- 美食推荐 -->
        <section v-show="activeTab === 'food'" class="spot-panel spot-panel--active">
          <p v-if="!spot.foods.length" class="empty-tip">该景点暂无餐饮推荐，建议前往东门或毡房村</p>
          <div v-for="f in spot.foods" :key="f.name" class="list-card">
            <div class="list-card__icon material-symbols-outlined">restaurant</div>
            <div class="list-card__body">
              <h4>{{ f.name }}</h4>
              <p>{{ f.shop }} · {{ f.desc }}</p>
              <div class="price">{{ f.price }}</div>
            </div>
          </div>
        </section>

        <!-- 拥堵情况 -->
        <section v-show="activeTab === 'traffic'" class="spot-panel spot-panel--active">
          <div class="traffic-status" :class="`traffic-status--${spot.crowd}`">
            <span class="traffic-status__icon">{{ crowdIcon }}</span>
            <div>
              <div class="traffic-status__label">{{ spot.crowdLabel }}</div>
              <p class="traffic-status__meta">
                预计排队 {{ spot.waitMin }} 分钟 · 停车 {{ spot.parking }}
              </p>
            </div>
          </div>
          <div class="info-card">
            <div class="info-card__head">
              <span class="material-symbols-outlined">directions_car</span>
              <h3>路况信息</h3>
            </div>
            <dl>
              <dt>环湖公路</dt><dd>{{ spot.traffic.road }}</dd>
              <dt>路段说明</dt><dd>{{ spot.traffic.ringRoad }}</dd>
              <dt>出行建议</dt><dd>{{ spot.traffic.suggest }}</dd>
            </dl>
          </div>
        </section>

        <!-- 导航系统 -->
        <section v-show="activeTab === 'nav'" class="spot-panel spot-panel--active">
          <div ref="navMapEl" class="nav-map"></div>
          <div class="nav-info">
            <h3>导航至 {{ spot.name }}</h3>
            <div class="nav-route">
              <div class="nav-route__item"><span>距东门</span><strong>{{ spot.nav.fromGate }}</strong></div>
              <div class="nav-route__item"><span>下一站推荐</span><strong>{{ spot.nav.nextSpot }}</strong></div>
              <div class="nav-route__item"><span>距离 / 时间</span><strong>{{ spot.nav.nextDist }} · {{ spot.nav.nextTime }}</strong></div>
            </div>
            <a class="nav-btn" :href="amapUrl" target="_blank">
              <span class="material-symbols-outlined">navigation</span>
              一键开启导航（高德地图）
            </a>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>
