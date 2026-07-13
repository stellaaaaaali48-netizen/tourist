(function () {
  const params = new URLSearchParams(location.search);
  const spotId = params.get('id');
  const tab = params.get('tab') || 'detail';
  const spot = SPOTS_DATA[spotId];

  if (!spot) {
    document.body.innerHTML = '<p style="padding:40px;text-align:center">未找到该景点，<a href="index.html">返回地图</a></p>';
    return;
  }

  document.title = `${spot.name} · 赛里木湖智慧导览`;

  document.getElementById('spotName').textContent = spot.name;
  document.getElementById('spotHero').src = spot.image;
  document.getElementById('spotHero').alt = spot.name;
  document.getElementById('spotTag').textContent = spot.tag;
  document.getElementById('spotTitle').textContent = spot.name;
  document.getElementById('spotSubtitle').textContent = spot.nameEn;

  function renderDetail() {
    const d = spot.detail;
    document.getElementById('panel-detail').innerHTML = `
      <div class="info-card"><h3>景点介绍</h3><p>${d.intro}</p></div>
      <div class="info-card"><h3>历史文化</h3><p>${d.history}</p></div>
      <div class="info-card">
        <h3>实用信息</h3>
        <dl>
          <dt>开放时间</dt><dd>${d.openTime}</dd>
          <dt>建议时长</dt><dd>${d.duration}</dd>
          <dt>门票</dt><dd>${d.ticket}</dd>
        </dl>
      </div>`;
  }

  function renderPhoto() {
    const el = document.getElementById('panel-photo');
    if (!spot.photos.length) { el.innerHTML = '<p class="empty-tip">暂无打卡机位信息</p>'; return; }
    el.innerHTML = spot.photos.map(p => `
      <div class="list-card">
        <h4>📸 ${p.name}</h4>
        <p>${p.tip}</p>
        <div class="meta"><span>⏰ 最佳时段：${p.bestTime}</span></div>
      </div>`).join('');
  }

  function renderFood() {
    const el = document.getElementById('panel-food');
    if (!spot.foods.length) { el.innerHTML = '<p class="empty-tip">该景点暂无餐饮推荐，建议前往东门或毡房村</p>'; return; }
    el.innerHTML = spot.foods.map(f => `
      <div class="list-card">
        <h4>${f.name}</h4>
        <p>📍 ${f.shop} · ${f.desc}</p>
        <div class="price">${f.price}</div>
      </div>`).join('');
  }

  function renderTraffic() {
    const t = spot.traffic;
    document.getElementById('panel-traffic').innerHTML = `
      <div class="traffic-status traffic-status--${spot.crowd}">
        <span class="traffic-status__icon">${spot.crowd === 'high' ? '🔴' : spot.crowd === 'medium' ? '🟡' : '🟢'}</span>
        <div>
          <div class="traffic-status__label">${spot.crowdLabel}</div>
          <p style="font-size:12px;color:#727781;margin-top:4px">预计排队 ${spot.waitMin} 分钟 · 停车 ${spot.parking}</p>
        </div>
      </div>
      <div class="info-card">
        <h3>路况信息</h3>
        <dl>
          <dt>环湖公路</dt><dd>${t.road}</dd>
          <dt>路段说明</dt><dd>${t.ringRoad}</dd>
          <dt>出行建议</dt><dd>${t.suggest}</dd>
        </dl>
      </div>`;
  }

  let navMapInstance = null;
  function renderNav() {
    const n = spot.nav;
    document.getElementById('navInfo').innerHTML = `
      <h3>导航至 ${spot.name}</h3>
      <div class="nav-route">
        <div class="nav-route__item"><span>距东门</span><strong>${n.fromGate}</strong></div>
        <div class="nav-route__item"><span>下一站推荐</span><strong>${n.nextSpot}</strong></div>
        <div class="nav-route__item"><span>距离 / 时间</span><strong>${n.nextDist} · ${n.nextTime}</strong></div>
      </div>
      <a class="nav-btn" href="https://uri.amap.com/marker?position=${spot.lng},${spot.lat}&name=${encodeURIComponent(spot.name)}" target="_blank">
        一键开启导航（高德地图）
      </a>`;

    if (navMapInstance) navMapInstance.remove();
    navMapInstance = L.map('navMap').setView([spot.lat, spot.lng], 13);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Esri', maxZoom: 18,
    }).addTo(navMapInstance);
    L.marker([spot.lat, spot.lng]).addTo(navMapInstance).bindPopup(spot.name).openPopup();
    Object.values(SPOTS_DATA).forEach(s => {
      if (s.id !== spot.id) {
        L.circleMarker([s.lat, s.lng], {
          radius: 5, color: CROWD_COLORS[s.crowd], fillColor: CROWD_COLORS[s.crowd], fillOpacity: 0.8,
        }).addTo(navMapInstance).bindPopup(s.name);
      }
    });
  }

  function switchTab(name) {
    document.querySelectorAll('.spot-tabs__btn').forEach(b =>
      b.classList.toggle('spot-tabs__btn--active', b.dataset.tab === name));
    document.querySelectorAll('.spot-panel').forEach(p =>
      p.classList.toggle('spot-panel--active', p.id === `panel-${name}`));
    if (name === 'nav') setTimeout(renderNav, 100);
  }

  document.getElementById('spotTabs').addEventListener('click', e => {
    const btn = e.target.closest('.spot-tabs__btn');
    if (btn) switchTab(btn.dataset.tab);
  });

  renderDetail();
  renderPhoto();
  renderFood();
  renderTraffic();
  switchTab(tab);
})();
