/** 赛里木湖智慧导览 — 交互逻辑（演示原型） */
(function () {
  'use strict';

  const GEOFENCE_RADIUS = 5; // 地图坐标单位
  const SIMULATION_INTERVAL = 3000;

  let userPos = { x: 82, y: 48 };
  let activeAttraction = null;
  let lastArrivalId = null;
  let simIndex = 0;

  const simPath = [
    { x: 82, y: 48 }, { x: 78, y: 44 }, { x: 74, y: 38 },
    { x: 68, y: 32 }, { x: 62, y: 28 }, { x: 55, y: 24 },
    { x: 48, y: 22 }, { x: 42, y: 24 }, { x: 36, y: 26 },
  ];

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  /* ---- 初始化 ---- */
  function init() {
    renderMarkers();
    renderCrowdList();
    renderFood();
    renderPhotos();
    renderRoute();
    bindEvents();
    startLocationSimulation();
    updateCrowdData();
    setInterval(updateCrowdData, 8000);
  }

  /* ---- 地图标记 ---- */
  function renderMarkers() {
    const layer = $('#markersLayer');
    layer.innerHTML = ATTRACTIONS.map((a) => {
      const c = CROWD_LABELS[a.crowd];
      return `
        <g class="map-marker" data-id="${a.id}" transform="translate(${a.x}, ${a.y})">
          <circle class="map-marker__dot" r="2.2" fill="${c.color}"/>
          <text class="map-marker__label" y="-3.5">${a.name.length > 5 ? a.name.slice(0, 4) + '…' : a.name}</text>
        </g>`;
    }).join('');
  }

  function setUserPosition(x, y) {
    userPos = { x, y };
    const layer = $('#userLayer');
    layer.style.display = '';
    layer.setAttribute('transform', `translate(${x}, ${y})`);
    checkGeofence();
  }

  function checkGeofence() {
    for (const a of ATTRACTIONS) {
      const dist = Math.hypot(a.x - userPos.x, a.y - userPos.y);
      if (dist <= GEOFENCE_RADIUS && a.id !== lastArrivalId) {
        lastArrivalId = a.id;
        showArrivalModal(a);
        highlightMarker(a.id);
        return;
      }
    }
  }

  function highlightMarker(id) {
    $$('.map-marker').forEach((m) => m.classList.toggle('map-marker--active', m.dataset.id === id));
    activeAttraction = ATTRACTIONS.find((a) => a.id === id);
  }

  /* ---- 到达弹窗 ---- */
  function showArrivalModal(a) {
    const c = CROWD_LABELS[a.crowd];
    $('#arrivalBody').innerHTML = `
      <h3 class="arrival-modal__title">${a.name}</h3>
      <p class="arrival-modal__intro">${a.intro}</p>
      <div class="arrival-modal__crowd">
        <span style="color:${c.color}">●</span>
        <span>当前客流：<strong>${c.label}</strong>（约 ${a.crowdCount} 人）</span>
      </div>`;
    $('#arrivalModal').showModal();
  }

  /* ---- 底栏详情 ---- */
  function openSheet(a) {
    const c = CROWD_LABELS[a.crowd];
    $('#sheetContent').innerHTML = `
      <span class="sheet-tag">${a.tag}</span>
      <h3 class="sheet-title">${a.name}</h3>
      <div class="sheet-meta">
        <span class="sheet-crowd" style="color:${c.color}">● ${c.label} · ${a.crowdCount}人</span>
        <span>⏱ ${a.duration}</span>
        <span>🕐 ${a.bestTime}</span>
      </div>
      <p class="sheet-intro">${a.intro}</p>
      <p class="sheet-history"><strong>背景</strong> — ${a.history}</p>`;
    $('#bottomSheet').classList.add('bottom-sheet--open');
    highlightMarker(a.id);
  }

  function closeSheet() {
    $('#bottomSheet').classList.remove('bottom-sheet--open');
  }

  /* ---- 客流排行 ---- */
  function renderCrowdList() {
    const sorted = [...ATTRACTIONS].sort((a, b) => b.crowdCount - a.crowdCount).slice(0, 5);
    const max = sorted[0].crowdCount;
    $('#crowdList').innerHTML = sorted.map((a, i) => {
      const c = CROWD_LABELS[a.crowd];
      const pct = (a.crowdCount / max) * 100;
      return `
        <li class="crowd-list__item">
          <span class="crowd-list__rank">${i + 1}</span>
          <span class="crowd-list__name">${a.name}</span>
          <div class="crowd-list__bar-wrap">
            <div class="crowd-list__bar" style="width:${pct}%;background:${c.color}"></div>
          </div>
          <span class="crowd-list__count">${a.crowdCount}人</span>
        </li>`;
    }).join('');
  }

  function updateCrowdData() {
    ATTRACTIONS.forEach((a) => {
      const delta = Math.floor(Math.random() * 40) - 15;
      a.crowdCount = Math.max(50, a.crowdCount + delta);
      if (a.crowdCount > 900) a.crowd = 'high';
      else if (a.crowdCount > 400) a.crowd = 'medium';
      else a.crowd = 'low';
    });
    renderMarkers();
    renderCrowdList();
    if (activeAttraction) {
      const updated = ATTRACTIONS.find((a) => a.id === activeAttraction.id);
      if (updated && $('#bottomSheet').classList.contains('bottom-sheet--open')) openSheet(updated);
    }
  }

  /* ---- 美食 & 拍照 & 行程 ---- */
  function renderFood() {
    $('#foodGrid').innerHTML = FOOD_RECOMMENDATIONS.map((f) => `
      <article class="food-card">
        <span class="food-card__icon">${f.icon}</span>
        <div class="food-card__body">
          <div class="food-card__name">${f.name}</div>
          <div class="food-card__spot">📍 ${f.spot}</div>
          <p class="food-card__desc">${f.desc}</p>
          <div class="food-card__price">${f.price}</div>
        </div>
      </article>`).join('');
  }

  function renderPhotos() {
    $('#photoList').innerHTML = PHOTO_SPOTS.map((p) => {
      const c = CROWD_LABELS[p.crowd];
      return `
        <article class="photo-card">
          <div class="photo-card__rank">${p.rank}</div>
          <span class="photo-card__icon">${p.icon}</span>
          <div class="photo-card__body">
            <div class="photo-card__name">${p.name}</div>
            <p class="photo-card__tip">${p.tip}</p>
            <span class="crowd-tag crowd-tag--${p.crowd}" style="margin-top:6px;display:inline-block">${c.label}</span>
          </div>
        </article>`;
    }).join('');
  }

  function renderRoute() {
    const items = USER_ROUTE.map((r) => {
      const a = ATTRACTIONS.find((x) => x.id === r.id);
      return `<li class="route-timeline__item">
        <div class="route-timeline__time">${r.time}</div>
        <div class="route-timeline__name">${a.name}</div>
      </li>`;
    }).join('');
    $('#routeTimeline').innerHTML = items + `
      <li class="route-timeline__item">
        <div class="route-timeline__time">…</div>
        <div class="route-timeline__name" style="color:var(--text-muted)">后续 8 个低客流景点</div>
      </li>`;
  }

  /* ---- 模拟定位 ---- */
  function startLocationSimulation() {
    setUserPosition(simPath[0].x, simPath[0].y);
    $('#gpsStatus').classList.add('active');
    $('#gpsStatus span:last-child').textContent = '定位成功';

    setInterval(() => {
      simIndex = (simIndex + 1) % simPath.length;
      const p = simPath[simIndex];
      setUserPosition(p.x, p.y);
    }, SIMULATION_INTERVAL);
  }

  /* ---- 事件绑定 ---- */
  function bindEvents() {
    $('#markersLayer').addEventListener('click', (e) => {
      const marker = e.target.closest('.map-marker');
      if (!marker) return;
      const a = ATTRACTIONS.find((x) => x.id === marker.dataset.id);
      if (a) openSheet(a);
    });

    $('#btnLocate').addEventListener('click', () => {
      setUserPosition(userPos.x, userPos.y);
      $('#viewMap').scrollIntoView({ behavior: 'smooth' });
    });

    $('#closeArrival').addEventListener('click', () => $('#arrivalModal').close());
    $('#arrivalLater').addEventListener('click', () => $('#arrivalModal').close());
    $('#arrivalExplore').addEventListener('click', () => {
      $('#arrivalModal').close();
      if (activeAttraction) openSheet(activeAttraction);
    });

    $$('.bottom-nav__item').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.bottom-nav__item').forEach((b) => b.classList.remove('bottom-nav__item--active'));
        btn.classList.add('bottom-nav__item--active');
        $$('.view').forEach((v) => v.classList.remove('view--active'));
        $(`#${btn.dataset.view}`).classList.add('view--active');
        closeSheet();
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.bottom-sheet') && !e.target.closest('.map-marker')) {
        closeSheet();
      }
    });
  }

  init();
})();
