(function () {
  const card = document.getElementById('spotCard');
  const gpsText = document.getElementById('gpsText');
  let activeId = null;
  let markers = {};

  const map = L.map('map', { zoomControl: false }).setView(MAP_CENTER, MAP_ZOOM);
  L.control.zoom({ position: 'bottomright' }).addTo(map);

  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Esri · 赛里木湖卫星实景',
    maxZoom: 18,
  }).addTo(map);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd', maxZoom: 18, opacity: 0.7,
  }).addTo(map);

  function pinIcon(color, active) {
    const s = active ? 36 : 28;
    return L.divIcon({
      className: 'leaflet-pin-wrap',
      html: `<div class="leaflet-pin ${active ? 'leaflet-pin--active' : ''}" style="--pin-color:${color}">
        <span class="leaflet-pin__dot"></span>
      </div>`,
      iconSize: [s, s],
      iconAnchor: [s / 2, s / 2],
    });
  }

  function showCard() { card.classList.add('home-card--visible'); }
  function hideCard() { card.classList.remove('home-card--visible'); }

  Object.values(SPOTS_DATA).forEach(spot => {
    const color = CROWD_COLORS[spot.crowd];
    const marker = L.marker([spot.lat, spot.lng], { icon: pinIcon(color, false) })
      .addTo(map)
      .bindTooltip(spot.name, { direction: 'top', offset: [0, -14], className: 'map-tooltip' });

    marker.on('click', () => selectSpot(spot.id));
    markers[spot.id] = { marker, spot };
  });

  function selectSpot(id) {
    activeId = id;
    const { spot, marker } = markers[id];
    Object.entries(markers).forEach(([sid, m]) => {
      m.marker.setIcon(pinIcon(CROWD_COLORS[m.spot.crowd], sid === id));
    });

    document.getElementById('cardImage').src = spot.image;
    document.getElementById('cardImage').alt = spot.name;
    document.getElementById('cardTag').textContent = spot.tag;
    document.getElementById('cardTitle').textContent = spot.name;
    document.getElementById('cardSubtitle').textContent = spot.nameEn;
    document.getElementById('cardDesc').textContent = spot.desc;
    document.getElementById('cardCrowd').textContent = spot.crowdLabel;
    document.getElementById('cardCrowd').className = `home-card__crowd home-card__crowd--${spot.crowd}`;
    document.getElementById('cardTraffic').innerHTML =
      `<span class="material-symbols-outlined" style="font-size:14px">traffic</span> ${spot.traffic.road} · 排队约${spot.waitMin}分钟 · 停车${spot.parking}`;

    const base = `spot.html?id=${id}`;
    document.getElementById('linkDetail').href = `${base}&tab=detail`;
    document.getElementById('linkPhoto').href = `${base}&tab=photo`;
    document.getElementById('linkFood').href = `${base}&tab=food`;
    document.getElementById('linkNav').href = `${base}&tab=nav`;

    showCard();
    gpsText.textContent = `已选择 · ${spot.name}`;
    map.panTo([spot.lat, spot.lng], { animate: true });
  }

  function renderTrafficPanel() {
    const sorted = Object.values(SPOTS_DATA).sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.crowd] - order[b.crowd];
    });
    document.getElementById('trafficList').innerHTML = sorted.map(s => `
      <li class="traffic-panel__item" data-id="${s.id}">
        <span class="traffic-panel__dot" style="background:${CROWD_COLORS[s.crowd]}"></span>
        <span class="traffic-panel__name">${s.name}</span>
        <span class="traffic-panel__status">${s.crowdLabel}</span>
        <span class="traffic-panel__wait">${s.waitMin ? s.waitMin + '分钟' : '—'}</span>
      </li>`).join('');
  }

  document.getElementById('cardClose').addEventListener('click', hideCard);
  document.getElementById('btnTraffic').addEventListener('click', () =>
    document.getElementById('trafficPanel').classList.toggle('traffic-panel--open'));
  document.getElementById('trafficClose').addEventListener('click', () =>
    document.getElementById('trafficPanel').classList.remove('traffic-panel--open'));

  document.getElementById('trafficList').addEventListener('click', e => {
    const item = e.target.closest('.traffic-panel__item');
    if (item) {
      selectSpot(item.dataset.id);
      document.getElementById('trafficPanel').classList.remove('traffic-panel--open');
    }
  });

  document.getElementById('btnLocate').addEventListener('click', () => {
    if (activeId) selectSpot(activeId);
    else map.setView(MAP_CENTER, MAP_ZOOM);
  });

  document.getElementById('searchInput').addEventListener('input', e => {
    const q = e.target.value.trim();
    Object.values(markers).forEach(({ marker, spot }) => {
      if (!q || spot.name.includes(q)) marker.addTo(map);
      else map.removeLayer(marker);
    });
  });

  renderTrafficPanel();
})();
