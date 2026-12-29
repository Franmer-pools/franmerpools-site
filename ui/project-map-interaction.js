// Артём 29.12.2026: у карты нет счётчика и списков, только точки. Числа по карте и 1С не показывать.
// Посёлков в данных карты и в подписи точки нет: конфиденциальность клиентов. В подписи только модель, год и покрытие.
(() => {
  const records = window.FranmerProjectLocations;
  if (!Array.isArray(records) || !window.L) return;
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const regionOptions = [['moscow-area','Москва и Московская область'],['moscow','Москва'],['oblast','Московская область'],['other','Другие регионы'],['all','Все опубликованные объекты']];
  const cities = [...new Set(records.map((record) => record.city).filter(Boolean))].sort((a,b) => a.localeCompare(b,'ru'));
  const models = [...new Set(records.map((record) => record.model).filter(Boolean))].sort((a,b) => a.localeCompare(b,'ru'));
  const choices = (arr) => arr.map(([value,label]) => `<option value="${esc(value)}">${esc(label)}</option>`).join('');
  const regionHTML = choices(regionOptions) + '<optgroup label="Города Московской области">' + choices(cities.map((city) => [`city:${city}`,city])) + '</optgroup>';
  const modelHTML = '<option value="">Все модели</option>' + choices(models.map((model) => [model,model]));
  const info = (record) => `<strong>${esc(record.model)}</strong><br>${esc(record.year)}<br>Покрытие: ${esc(record.coating)}`;
  const within = (record, region) => region === 'all' || region === 'moscow-area' && ['moscow','oblast'].includes(record.region) || region.startsWith('city:') && record.city === region.slice(5) || record.region === region;
  const views = [];
  const create = (container, filters, desktop) => {
    if (!container || !filters) return;
    const region = document.createElement('select');
    region.className = 'project-map-region';
    region.setAttribute('aria-label','Регион карты');
    region.innerHTML = regionHTML;
    const model = document.createElement('select');
    model.className = 'project-map-model';
    model.setAttribute('aria-label','Модель чаши');
    model.innerHTML = modelHTML;
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'project-map-reset';
    reset.textContent = 'Сбросить фильтр';
    const mapNode = document.createElement('div');
    mapNode.className = 'project-map-live';
    container.append(mapNode);
    const group = (text, select) => {
      const label = document.createElement('label');
      const caption = document.createElement('span');
      caption.textContent = text;
      label.append(caption, select);
      return label;
    };
    reset.innerHTML = 'Сбросить фильтр <i aria-hidden="true"></i>';
    filters.append(group('Регион карты:', region), group('Модель чаши:', model), reset);
    let map, layer, filtered = [];
    const draw = () => {
      if (!map) return;
      layer.clearLayers();
      const zoom = map.getZoom();
      const bins = new Map();
      filtered.forEach((record) => { const xy = map.project([record.lat,record.lng],zoom); const key = `${Math.floor(xy.x / 42)}:${Math.floor(xy.y / 42)}`; if (!bins.has(key)) bins.set(key,[]); bins.get(key).push(record); });
      bins.forEach((group) => {
        if (group.length === 1 || zoom >= 13) {
          group.forEach((record) => L.circleMarker([record.lat,record.lng], { radius:5, color:'#fff', weight:1.5, fillColor:'#3750d7', fillOpacity:.95 }).bindPopup(info(record)).addTo(layer));
        } else {
          const lat = group.reduce((sum,r) => sum+r.lat,0)/group.length;
          const lng = group.reduce((sum,r) => sum+r.lng,0)/group.length;
          const icon = L.divIcon({ className:'project-map-cluster', html:`<span>${group.length > 99 ? '99+' : group.length}</span>`, iconSize:[36,36] });
          L.marker([lat,lng],{icon,keyboard:true,title:'Приблизить группу объектов'}).addTo(layer).on('click',() => map.setView([lat,lng],Math.min(zoom+2,14)));
        }
      });
    };
    const apply = () => {
      filtered = records.filter((record) => within(record,region.value) && (!model.value || record.model === model.value));
      if (!map) return;
      if (region.value === 'moscow-area' && !model.value) map.setView([55.75,37.6],desktop ? 8 : 7);
      else if (filtered.length) map.fitBounds(L.latLngBounds(filtered.map((record) => [record.lat,record.lng])),{padding:[24,24],maxZoom:11});
      draw();
    };
    region.addEventListener('change',apply); model.addEventListener('change',apply);
    reset.addEventListener('click',() => { region.value='moscow-area'; model.value=''; apply(); });
    const init = () => {
      if (map) return;
      map = L.map(mapNode,{scrollWheelZoom:false,dragging:desktop,touchZoom:false,minZoom:3,maxZoom:16,preferCanvas:true,attributionControl:false});
      const engage = () => {
        if (desktop) map.scrollWheelZoom.enable();
        else { map.dragging.enable(); map.touchZoom.enable(); }
        mapNode.classList.add('map-engaged');
      };
      const disengage = () => {
        map.scrollWheelZoom.disable();
        if (!desktop) { map.dragging.disable(); map.touchZoom.disable(); }
        mapNode.classList.remove('map-engaged');
      };
      map.on('click', engage);
      mapNode.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') disengage(); });
      document.addEventListener('pointerdown', event => { if (!mapNode.contains(event.target)) disengage(); }, true);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
      layer = L.layerGroup().addTo(map);
      map.on('zoomend',draw);
      apply();
      new ResizeObserver(() => map.invalidateSize({pan:false})).observe(mapNode);
    };
    const observer = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) { init(); observer.disconnect(); } }, {rootMargin:'150px'});
    observer.observe(mapNode);
    views.push({region,model,reset,mapNode,desktop});
    apply();
  };
  const mobile = document.querySelector('.installed-map');
  const mobileFilters = document.querySelector('.installed-filters');
  if (mobile && mobileFilters) { mobileFilters.innerHTML = ''; create(mobile,mobileFilters,false); }
  const canvas = document.getElementById('figma-desktop');
  if (canvas && matchMedia('(min-width:1200px)').matches) {
    const mapImage = canvas.querySelector('[data-node-id="446:319"]');
    if (mapImage) {
      const controls = document.createElement('div');
      controls.className = 'project-map-desktop-filters';
      canvas.append(controls);
      ['447:331','447:336','447:337','447:338'].forEach((id) => canvas.querySelector(`[data-node-id="${id}"]`)?.style.setProperty('visibility','hidden','important'));
      for (const node of canvas.querySelectorAll('[data-node-id]')) {
        const text = node.textContent.replace(/\s+/g, ' ').trim().toLowerCase();
        if (['регион карты:', 'модель чаши:', 'сбросить фильтр'].includes(text)) node.style.setProperty('display','none','important');
      }
      create(mapImage,controls,true);
    }
  }
  // Ссылка /#installed с других страниц и с главной: прокрутить к карте (блок появляется после загрузки скриптов).
  const toMap = () => (matchMedia('(min-width:1200px)').matches && document.getElementById('installed-desktop') || document.getElementById('installed'))?.scrollIntoView({block:'start'});
  if (location.hash === '#installed') {
    requestAnimationFrame(toMap);
    if (document.readyState !== 'complete') addEventListener('load',() => setTimeout(toMap,300),{once:true});
  }
  document.addEventListener('click',(event) => { if (event.target.closest?.('a[href="/#installed"]')) { event.preventDefault(); history.replaceState(null,'','#installed'); toMap(); } });
})();
