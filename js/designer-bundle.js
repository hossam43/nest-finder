// =============================================
// NESTFINDER — designer-bundle.js
// Dream Apartment Designer (Konva.js 2D)
// No ES module syntax — direct browser global
// =============================================

(function() {
'use strict';

const ROOM_TYPES = [
  { id: 'living',   label: 'Living Room', emoji: '🛋️', color: '#3b82f6', defaultW: 6,   defaultH: 5   },
  { id: 'bedroom',  label: 'Bedroom',     emoji: '🛏️', color: '#8b5cf6', defaultW: 4,   defaultH: 4   },
  { id: 'kitchen',  label: 'Kitchen',     emoji: '🍳', color: '#f59e0b', defaultW: 3,   defaultH: 3   },
  { id: 'bathroom', label: 'Bathroom',    emoji: '🚿', color: '#06b6d4', defaultW: 2,   defaultH: 2   },
  { id: 'dining',   label: 'Dining Room', emoji: '🪑', color: '#10b981', defaultW: 4,   defaultH: 3   },
  { id: 'office',   label: 'Home Office', emoji: '💻', color: '#ef4444', defaultW: 3,   defaultH: 3   },
  { id: 'balcony',  label: 'Balcony',     emoji: '🌿', color: '#84cc16', defaultW: 4,   defaultH: 1.5 },
  { id: 'storage',  label: 'Storage',     emoji: '📦', color: '#94a3b8', defaultW: 2,   defaultH: 2   },
  { id: 'hallway',  label: 'Hallway',     emoji: '🚪', color: '#f97316', defaultW: 5,   defaultH: 1.5 },
  { id: 'laundry',  label: 'Laundry',     emoji: '🧺', color: '#ec4899', defaultW: 2,   defaultH: 2   },
];

const PX_PER_M  = 36;
const GRID_SIZE = PX_PER_M;
const MIN_PX    = GRID_SIZE;

const dState = {
  rooms:       [],
  selectedId:  null,
  history:     [],
  showGrid:    true,
  snapToGrid:  true,
  scale:       1,
  stageW:      800,
  stageH:      540,
  initialized: false,
};

let stage = null, gridLayer = null, roomLayer = null;

// ===== UTILS =====
const snap    = v  => dState.snapToGrid ? Math.round(v / GRID_SIZE) * GRID_SIZE : v;
const pxToM   = px => +(px / PX_PER_M).toFixed(1);
const mToPx   = m  => Math.round(m * PX_PER_M);
const getRt   = id => ROOM_TYPES.find(r => r.id === id);
const genId   = () => `r${Date.now().toString(36)}`;
const clamp   = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// ===== PALETTE =====
const renderPalette = () => {
  const el = document.getElementById('paletteRooms');
  if (!el) return;
  el.innerHTML = ROOM_TYPES.map(rt => `
    <button class="palette-room-btn" data-room-type="${rt.id}" title="Add ${rt.label}">
      <span class="palette-room-emoji">${rt.emoji}</span>
      <span class="palette-room-label">${rt.label}</span>
      <span class="palette-room-size">${rt.defaultW}×${rt.defaultH}m</span>
    </button>
  `).join('');
  el.querySelectorAll('.palette-room-btn').forEach(btn => {
    btn.addEventListener('click', () => addRoom(btn.dataset.roomType));
  });
};

// ===== CANVAS =====
const initCanvas = () => {
  if (!window.Konva) { console.warn('Konva not loaded'); return; }
  const el = document.getElementById('designerCanvas');
  if (!el) return;

  const w = el.offsetWidth  || 800;
  const h = el.offsetHeight || 540;
  dState.stageW = w;
  dState.stageH = h;

  if (stage) { stage.destroy(); }

  stage = new Konva.Stage({ container: 'designerCanvas', width: w, height: h });
  gridLayer = new Konva.Layer();
  roomLayer = new Konva.Layer();
  stage.add(gridLayer);
  stage.add(roomLayer);

  drawGrid();

  stage.on('click tap', e => {
    if (e.target === stage) deselectAll();
  });

  dState.initialized = true;
};

// ===== GRID =====
const drawGrid = () => {
  gridLayer.destroyChildren();
  if (!dState.showGrid) { gridLayer.batchDraw(); return; }
  const { stageW: w, stageH: h } = dState;

  for (let x = 0; x <= w; x += GRID_SIZE)
    gridLayer.add(new Konva.Line({ points:[x,0,x,h], stroke:'rgba(255,255,255,0.05)', strokeWidth:1 }));
  for (let y = 0; y <= h; y += GRID_SIZE)
    gridLayer.add(new Konva.Line({ points:[0,y,w,y], stroke:'rgba(255,255,255,0.05)', strokeWidth:1 }));

  // Major every 5
  for (let x = 0; x <= w; x += GRID_SIZE*5)
    gridLayer.add(new Konva.Line({ points:[x,0,x,h], stroke:'rgba(255,255,255,0.1)', strokeWidth:1 }));
  for (let y = 0; y <= h; y += GRID_SIZE*5)
    gridLayer.add(new Konva.Line({ points:[0,y,w,y], stroke:'rgba(255,255,255,0.1)', strokeWidth:1 }));

  gridLayer.batchDraw();
};

// ===== ADD ROOM =====
const addRoom = (typeId) => {
  const rt = getRt(typeId);
  if (!rt || !stage) return;
  saveHistory();

  // Offset each new room slightly so they don't all stack
  const offset = dState.rooms.length * GRID_SIZE;
  const x = snap(clamp(GRID_SIZE * 2 + (offset % (dState.stageW / 2)), 0, dState.stageW - mToPx(rt.defaultW) - GRID_SIZE));
  const y = snap(clamp(GRID_SIZE * 2 + (offset % (dState.stageH / 2)), 0, dState.stageH - mToPx(rt.defaultH) - GRID_SIZE));

  const room = { id: genId(), type: typeId, x, y, w: mToPx(rt.defaultW), h: mToPx(rt.defaultH), label: rt.label };
  dState.rooms.push(room);
  renderRoom(room);
  selectRoom(room.id);
  updateSummary();
};

// ===== RENDER ROOM =====
const renderRoom = (room) => {
  const rt = getRt(room.type);
  if (!rt || !stage) return;

  const group = new Konva.Group({ id: room.id, x: room.x, y: room.y, draggable: true });

  const rect = new Konva.Rect({
    width: room.w, height: room.h,
    fill: rt.color + '28', stroke: rt.color, strokeWidth: 2,
    cornerRadius: 4, name: 'rect',
  });

  const labelTxt = new Konva.Text({
    x: 8, y: 8,
    text: `${rt.emoji} ${room.label}`,
    fontSize: 12, fontFamily: 'DM Sans,sans-serif',
    fill: '#ffffff', fontStyle: 'bold', name: 'lbl', listening: false,
  });

  const dimTxt = new Konva.Text({
    x: 8, y: room.h - 20,
    text: buildDimText(room.w, room.h),
    fontSize: 10, fontFamily: 'DM Sans,sans-serif',
    fill: 'rgba(255,255,255,0.55)', name: 'dim', listening: false,
  });

  group.add(rect, labelTxt, dimTxt);
  addHandles(room, group, rt);

  group.on('dragmove', () => {
    if (dState.snapToGrid) { group.x(snap(group.x())); group.y(snap(group.y())); }
    group.x(clamp(group.x(), 0, dState.stageW - room.w));
    group.y(clamp(group.y(), 0, dState.stageH - room.h));
    const r = dState.rooms.find(r => r.id === room.id);
    if (r) { r.x = group.x(); r.y = group.y(); }
  });
  group.on('dragend', () => {
    const r = dState.rooms.find(r => r.id === room.id);
    if (r) { r.x = group.x(); r.y = group.y(); }
    updateSummary();
  });
  group.on('click tap', e => { e.cancelBubble = true; selectRoom(room.id); });
  group.on('mouseenter', () => { stage.container().style.cursor = 'move'; rect.strokeWidth(3); roomLayer.batchDraw(); });
  group.on('mouseleave', () => {
    stage.container().style.cursor = 'default';
    rect.strokeWidth(dState.selectedId === room.id ? 3 : 2);
    roomLayer.batchDraw();
  });

  roomLayer.add(group);
  roomLayer.batchDraw();
};

const buildDimText = (w, h) => {
  const wm = pxToM(w), hm = pxToM(h);
  return `${wm}×${hm}m · ${+(wm*hm).toFixed(1)}m²`;
};

// ===== RESIZE HANDLES =====
const addHandles = (room, group, rt) => {
  const HS = 10;
  const corners = [
    { name:'se', getX: (w,h) => w-HS/2, getY: (w,h) => h-HS/2, cur:'nwse-resize' },
    { name:'sw', getX: (w,h) => -HS/2,  getY: (w,h) => h-HS/2, cur:'nesw-resize' },
    { name:'ne', getX: (w,h) => w-HS/2, getY: (w,h) => -HS/2,  cur:'nesw-resize' },
    { name:'nw', getX: (w,h) => -HS/2,  getY: (w,h) => -HS/2,  cur:'nwse-resize' },
  ];

  corners.forEach(({ name, getX, getY, cur }) => {
    const handle = new Konva.Rect({
      x: getX(room.w, room.h), y: getY(room.w, room.h),
      width: HS, height: HS,
      fill: rt.color, stroke: '#fff', strokeWidth: 1.5,
      cornerRadius: 2, draggable: true, name: `h-${name}`,
    });

    let ox, oy, ogx, ogy, ow, oh;

    handle.on('mouseenter', () => { stage.container().style.cursor = cur; });
    handle.on('mouseleave', () => { stage.container().style.cursor = 'default'; });
    handle.on('dragstart', () => {
      ox = handle.x(); oy = handle.y();
      ogx = group.x(); ogy = group.y();
      ow = group.findOne('.rect').width();
      oh = group.findOne('.rect').height();
    });
    handle.on('dragmove', () => {
      const dx = handle.x() - ox, dy = handle.y() - oy;
      let nw = ow, nh = oh, ngx = ogx, ngy = ogy;

      if (name === 'se') { nw = Math.max(MIN_PX, ow+dx); nh = Math.max(MIN_PX, oh+dy); }
      if (name === 'sw') { nw = Math.max(MIN_PX, ow-dx); nh = Math.max(MIN_PX, oh+dy); ngx = ogx+(ow-nw); }
      if (name === 'ne') { nw = Math.max(MIN_PX, ow+dx); nh = Math.max(MIN_PX, oh-dy); ngy = ogy+(oh-nh); }
      if (name === 'nw') { nw = Math.max(MIN_PX, ow-dx); nh = Math.max(MIN_PX, oh-dy); ngx = ogx+(ow-nw); ngy = ogy+(oh-nh); }

      if (dState.snapToGrid) { nw=Math.max(GRID_SIZE,snap(nw)); nh=Math.max(GRID_SIZE,snap(nh)); ngx=snap(ngx); ngy=snap(ngy); }

      group.x(ngx); group.y(ngy);
      const r2 = group.findOne('.rect');
      r2.width(nw); r2.height(nh);

      const dt = group.findOne('.dim');
      dt.text(buildDimText(nw, nh));
      dt.y(nh - 20);

      // Reposition all handles
      corners.forEach(c => {
        const h2 = group.findOne(`.h-${c.name}`);
        if (h2) { h2.x(c.getX(nw,nh)); h2.y(c.getY(nw,nh)); }
      });

      // Lock current handle
      handle.x(getX(nw,nh)); handle.y(getY(nw,nh));

      const rd = dState.rooms.find(r => r.id === room.id);
      if (rd) { rd.w=nw; rd.h=nh; rd.x=ngx; rd.y=ngy; }
      updatePropsPanel(room.id);
      roomLayer.batchDraw();
    });
    handle.on('dragend', updateSummary);
    handle.on('click tap', e => e.cancelBubble = true);

    group.add(handle);
  });
};

// ===== SELECT =====
const selectRoom = (id) => {
  dState.selectedId = id;
  roomLayer.getChildren().forEach(g => {
    const r = g.findOne('.rect');
    if (!r) return;
    const isSel = g.id() === id;
    r.strokeWidth(isSel ? 3 : 2);
    r.shadowEnabled(isSel);
    if (isSel) {
      const rd = dState.rooms.find(rd => rd.id === id);
      const rt = rd ? getRt(rd.type) : null;
      r.shadowColor(rt ? rt.color : '#fff');
      r.shadowBlur(16); r.shadowOpacity(0.6);
    }
  });
  roomLayer.batchDraw();
  updatePropsPanel(id);
};

const deselectAll = () => {
  dState.selectedId = null;
  roomLayer.getChildren().forEach(g => {
    const r = g.findOne('.rect');
    if (r) { r.strokeWidth(2); r.shadowEnabled(false); }
  });
  roomLayer.batchDraw();
  showPropsEmpty();
};

// ===== DELETE =====
const deleteRoom = (id) => {
  saveHistory();
  dState.rooms = dState.rooms.filter(r => r.id !== id);
  const g = roomLayer.findOne('#' + id);
  if (g) { g.destroy(); roomLayer.batchDraw(); }
  dState.selectedId = null;
  showPropsEmpty();
  updateSummary();
};

// ===== PROPS PANEL =====
const showPropsEmpty = () => {
  document.getElementById('propsEmpty')?.classList.remove('hidden');
  document.getElementById('propsForm')?.classList.add('hidden');
};

const updatePropsPanel = (id) => {
  const room = dState.rooms.find(r => r.id === id);
  if (!room) return showPropsEmpty();
  const rt = getRt(room.type);
  document.getElementById('propsEmpty')?.classList.add('hidden');
  document.getElementById('propsForm')?.classList.remove('hidden');
  const wm = pxToM(room.w), hm = pxToM(room.h);
  const rtEl = document.getElementById('propsRoomType');
  if (rtEl) rtEl.innerHTML = `<span style="background:${rt.color}22;color:${rt.color};padding:3px 10px;border-radius:99px;font-size:1.3rem;font-weight:700">${rt.emoji} ${rt.label}</span>`;
  const wEl = document.getElementById('propsWidth');  if (wEl) wEl.value = wm;
  const lEl = document.getElementById('propsLength'); if (lEl) lEl.value = hm;
  const lbEl = document.getElementById('propsLabel'); if (lbEl) lbEl.value = room.label;
  const aEl = document.getElementById('propsArea');   if (aEl) aEl.textContent = `${+(wm*hm).toFixed(1)} m²`;
};

// ===== SUMMARY =====
const updateSummary = () => {
  const sumEl = document.getElementById('designerSummary');
  const totEl = document.getElementById('totalAreaNum');
  if (!sumEl || !totEl) return;
  if (dState.rooms.length === 0) {
    sumEl.innerHTML = '<p class="summary-empty">Add rooms to see your layout summary</p>';
    totEl.textContent = '0'; return;
  }

  const counts = {};
  let total = 0;
  dState.rooms.forEach(r => {
    if (!counts[r.type]) counts[r.type] = { n:0, area:0 };
    counts[r.type].n++;
    counts[r.type].area += pxToM(r.w) * pxToM(r.h);
    total += pxToM(r.w) * pxToM(r.h);
  });

  sumEl.innerHTML = Object.entries(counts).map(([tid, d]) => {
    const rt = getRt(tid);
    return `<div class="summary-row">
      <span style="color:${rt.color}">${rt.emoji}</span>
      <span class="summary-name">${d.n > 1 ? d.n+'× ' : ''}${rt.label}</span>
      <span class="summary-area">${+d.area.toFixed(1)}m²</span>
    </div>`;
  }).join('');

  totEl.textContent = +total.toFixed(1);
};

// ===== UNDO =====
const saveHistory = () => {
  dState.history.push(JSON.stringify(dState.rooms.map(r => ({...r}))));
  if (dState.history.length > 30) dState.history.shift();
};

const undoAction = () => {
  if (!dState.history.length) return;
  dState.rooms = JSON.parse(dState.history.pop());
  roomLayer.destroyChildren();
  dState.selectedId = null;
  dState.rooms.forEach(renderRoom);
  roomLayer.batchDraw();
  updateSummary();
  showPropsEmpty();
};

// ===== MATCH SEARCH =====
const getDesignerFilters = () => {
  if (!dState.rooms.length) return null;
  const counts = {}; let total = 0;
  dState.rooms.forEach(r => {
    counts[r.type] = (counts[r.type] || 0) + 1;
    total += pxToM(r.w) * pxToM(r.h);
  });
  return {
    minBeds:    counts.bedroom  || 0,
    minBaths:   counts.bathroom || 0,
    minArea:    Math.floor(total * 0.65),
    maxArea:    Math.ceil(total  * 1.55),
    totalArea:  +total.toFixed(1),
    roomCounts: counts,
  };
};

const findMatches = () => {
  const f = getDesignerFilters();
  if (!f) return [];
  return PROPERTIES.filter(p =>
    p.bedrooms  >= f.minBeds &&
    p.bathrooms >= f.minBaths &&
    p.sqm       >= f.minArea &&
    p.sqm       <= f.maxArea
  ).sort((a,b) => {
    const sa = 1/(Math.abs(a.sqm - f.totalArea)+1);
    const sb = 1/(Math.abs(b.sqm - f.totalArea)+1);
    return sb - sa;
  });
};

const renderMatches = (matches) => {
  const el = document.getElementById('designerMatches');
  if (!el) return;
  if (!matches.length) {
    el.innerHTML = '<span class="matches-label">No exact matches — try adjusting your layout</span>'; return;
  }
  el.innerHTML = `
    <span class="matches-label">✦ ${matches.length} matching propert${matches.length===1?'y':'ies'} found</span>
    <div class="matches-cards">
      ${matches.slice(0,4).map(p => `
        <div class="match-card" data-mid="${p.id}">
          <img src="${p.image}" alt="${p.title}" class="match-img" />
          <div class="match-info">
            <div class="match-title">${p.title}</div>
            <div class="match-meta">🛏 ${p.bedrooms} · 📐 ${p.sqm}m² · $${p.price}/night</div>
            <div class="match-score"><span class="match-badge">Match</span> ${p.rating}⭐</div>
          </div>
        </div>
      `).join('')}
    </div>
    ${matches.length > 4 ? `<span class="matches-more">+${matches.length-4} more matches — click Find Matches to apply to search</span>` : ''}
  `;
  el.querySelectorAll('.match-card').forEach(card => {
    card.addEventListener('click', () => {
      const p = PROPERTIES.find(p => p.id === parseInt(card.dataset.mid));
      if (p && window.openModal) { closeDesigner(); window.openModal(p); }
    });
  });
};

// ===== OPEN / CLOSE =====
const openDesigner = () => {
  const modal = document.getElementById('designerModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    if (!dState.initialized) {
      initCanvas();
    } else {
      const el = document.getElementById('designerCanvas');
      if (el) {
        const w = el.offsetWidth, h = el.offsetHeight;
        if (w && h && (w !== dState.stageW || h !== dState.stageH)) {
          dState.stageW = w; dState.stageH = h;
          stage.width(w); stage.height(h);
          drawGrid();
        }
      }
    }
    if (window.lucide) window.lucide.createIcons();
  }, 60);
};

const closeDesigner = () => {
  document.getElementById('designerModal')?.classList.add('hidden');
  document.body.style.overflow = '';
};

// ===== ZOOM =====
const setZoom = (z) => {
  dState.scale = Math.min(2.5, Math.max(0.3, z));
  stage.scale({ x: dState.scale, y: dState.scale });
  stage.batchDraw();
  const el = document.getElementById('zoomLabel');
  if (el) el.textContent = `${Math.round(dState.scale*100)}%`;
};

// ===== BIND EVENTS =====
const initDesigner = () => {
  renderPalette();

  document.getElementById('designerNavBtn')?.addEventListener('click', openDesigner);
  document.getElementById('designerClose')?.addEventListener('click', closeDesigner);
  document.getElementById('designerModal')?.addEventListener('click', e => {
    if (e.target === document.getElementById('designerModal')) closeDesigner();
  });

  document.getElementById('designerSearchBtn')?.addEventListener('click', () => {
    if (!dState.rooms.length) { if(window.showToast) window.showToast('Add some rooms first! 🏠'); return; }
    const matches = findMatches();
    renderMatches(matches);
    if (window.applyDesignerSearch) window.applyDesignerSearch(getDesignerFilters());
    if (window.showToast) window.showToast(`✦ Found ${matches.length} matching propert${matches.length===1?'y':'ies'}!`);
  });

  document.getElementById('designerClearBtn')?.addEventListener('click', () => {
    saveHistory();
    dState.rooms = [];
    if (roomLayer) { roomLayer.destroyChildren(); roomLayer.batchDraw(); }
    dState.selectedId = null;
    updateSummary();
    showPropsEmpty();
    const el = document.getElementById('designerMatches');
    if (el) el.innerHTML = '<span class="matches-label">Design something above to find matching properties ✦</span>';
  });

  document.getElementById('undoBtn')?.addEventListener('click', undoAction);

  const gridBtn = document.getElementById('gridToggleBtn');
  if (gridBtn) {
    gridBtn.classList.add('active');
    gridBtn.addEventListener('click', () => {
      dState.showGrid = !dState.showGrid;
      gridBtn.classList.toggle('active', dState.showGrid);
      drawGrid();
    });
  }

  const snapBtn = document.getElementById('snapToggleBtn');
  if (snapBtn) {
    snapBtn.classList.add('active');
    snapBtn.addEventListener('click', () => {
      dState.snapToGrid = !dState.snapToGrid;
      snapBtn.classList.toggle('active', dState.snapToGrid);
    });
  }

  document.getElementById('zoomInBtn')?.addEventListener('click',  () => setZoom(dState.scale + 0.1));
  document.getElementById('zoomOutBtn')?.addEventListener('click', () => setZoom(dState.scale - 0.1));
  document.getElementById('zoomFitBtn')?.addEventListener('click', () => setZoom(1));

  document.getElementById('designerCanvas')?.addEventListener('wheel', e => {
    e.preventDefault();
    if (stage) setZoom(dState.scale - e.deltaY * 0.001);
  }, { passive: false });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    const modal = document.getElementById('designerModal');
    if (!modal || modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') { closeDesigner(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') { undoAction(); return; }
    if ((e.key === 'Delete' || e.key === 'Backspace') && dState.selectedId) {
      if (['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) return;
      deleteRoom(dState.selectedId);
    }
  });

  // Props panel
  document.getElementById('propsWidth')?.addEventListener('input', e => {
    const id = dState.selectedId; if (!id) return;
    const v = parseFloat(e.target.value); if (isNaN(v)||v<1) return;
    const nw = mToPx(v);
    const rd = dState.rooms.find(r=>r.id===id); if (rd) rd.w = nw;
    const g = roomLayer?.findOne('#'+id); if (!g) return;
    const r = g.findOne('.rect'); const h = r.height();
    r.width(nw);
    const d = g.findOne('.dim'); d.text(buildDimText(nw,h));
    ['se','sw','ne','nw'].forEach(n => {
      const hEl = g.findOne(`.h-${n}`);
      if (!hEl) return;
      const HS=10;
      if (n==='se'||n==='ne') hEl.x(nw-HS/2);
      if (n==='sw'||n==='nw') hEl.x(-HS/2);
    });
    roomLayer.batchDraw();
    updatePropsPanel(id); updateSummary();
  });

  document.getElementById('propsLength')?.addEventListener('input', e => {
    const id = dState.selectedId; if (!id) return;
    const v = parseFloat(e.target.value); if (isNaN(v)||v<1) return;
    const nh = mToPx(v);
    const rd = dState.rooms.find(r=>r.id===id); if (rd) rd.h = nh;
    const g = roomLayer?.findOne('#'+id); if (!g) return;
    const r = g.findOne('.rect'); const w = r.width();
    r.height(nh);
    const d = g.findOne('.dim'); d.text(buildDimText(w,nh)); d.y(nh-20);
    ['se','sw','ne','nw'].forEach(n => {
      const hEl = g.findOne(`.h-${n}`);
      if (!hEl) return;
      const HS=10;
      if (n==='se'||n==='sw') hEl.y(nh-HS/2);
      if (n==='ne'||n==='nw') hEl.y(-HS/2);
    });
    roomLayer.batchDraw();
    updatePropsPanel(id); updateSummary();
  });

  document.getElementById('propsLabel')?.addEventListener('input', e => {
    const id = dState.selectedId; if (!id) return;
    const rd = dState.rooms.find(r=>r.id===id); if (!rd) return;
    rd.label = e.target.value;
    const g = roomLayer?.findOne('#'+id); if (!g) return;
    const rt = getRt(rd.type);
    const lbl = g.findOne('.lbl');
    if (lbl) { lbl.text(`${rt.emoji} ${rd.label}`); roomLayer.batchDraw(); }
  });

  document.getElementById('propsDeleteBtn')?.addEventListener('click', () => {
    if (dState.selectedId) deleteRoom(dState.selectedId);
  });
};

// Expose
window.initDesigner    = initDesigner;
window.openDesigner    = openDesigner;
window.closeDesigner   = closeDesigner;
window.getDesignerFilters = getDesignerFilters;

document.addEventListener('DOMContentLoaded', initDesigner);

})();
