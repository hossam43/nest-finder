// =============================================
// NESTFINDER — compare-bundle.js
// Property comparison (no ES module syntax)
// =============================================

(function() {
'use strict';

const compareState = {
  selected: [],
  max: 3,
};

const toggleCompare = (id) => {
  const idx = compareState.selected.indexOf(id);
  if (idx === -1) {
    if (compareState.selected.length >= compareState.max) {
      if (window.showToast) window.showToast(`Max ${compareState.max} properties to compare`);
      return false;
    }
    compareState.selected.push(id);
    if (window.showToast) window.showToast('Added to comparison ✓');
  } else {
    compareState.selected.splice(idx, 1);
    if (window.showToast) window.showToast('Removed from comparison');
  }
  updateCompareBar();
  return true;
};

const isInCompare = (id) => compareState.selected.includes(id);

const updateCompareBar = () => {
  const bar      = document.getElementById('compareBar');
  const slots    = document.getElementById('compareBarSlots');
  const countEl  = document.getElementById('compareBarCount');
  const navBtn   = document.getElementById('compareNavBtn');
  const navCount = document.getElementById('compareNavCount');
  if (!bar) return;

  if (compareState.selected.length === 0) {
    bar.classList.add('hidden');
    if (navBtn) navBtn.classList.add('hidden');
    return;
  }

  bar.classList.remove('hidden');
  if (navBtn) { navBtn.classList.remove('hidden'); }
  if (countEl) countEl.textContent = compareState.selected.length;
  if (navCount) navCount.textContent = compareState.selected.length;

  const props = compareState.selected.map(id => PROPERTIES.find(p => p.id === id)).filter(Boolean);

  if (slots) {
    slots.innerHTML = props.map(p => `
      <div class="compare-slot">
        <img src="${p.image}" alt="${p.title}" class="compare-slot-img" />
        <div class="compare-slot-info">
          <span class="compare-slot-title">${p.title.length > 28 ? p.title.slice(0,28)+'…' : p.title}</span>
          <span class="compare-slot-price">$${p.price}/night</span>
        </div>
        <button class="compare-slot-remove" data-remove-id="${p.id}">×</button>
      </div>
    `).join('');

    for (let i = props.length; i < compareState.max; i++) {
      slots.innerHTML += `<div class="compare-slot empty"><span>+ Add property</span></div>`;
    }

    slots.querySelectorAll('.compare-slot-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCompare(parseInt(btn.dataset.removeId));
        updateCompareCheckboxes();
      });
    });
  }

  updateCompareCheckboxes();
};

const updateCompareCheckboxes = () => {
  document.querySelectorAll('.compare-checkbox').forEach(cb => {
    const id = parseInt(cb.dataset.compareId);
    cb.classList.toggle('checked', isInCompare(id));
  });
};

const openCompareModal = () => {
  const modal = document.getElementById('compareModal');
  const body  = document.getElementById('compareBody');
  if (!modal || !body) return;

  const props = compareState.selected.map(id => PROPERTIES.find(p => p.id === id)).filter(Boolean);
  if (props.length < 2) {
    if (window.showToast) window.showToast('Select at least 2 properties to compare');
    return;
  }

  renderCompareTable(props, body);
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (window.lucide) window.lucide.createIcons();
};

const closeCompareModal = () => {
  const modal = document.getElementById('compareModal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
};

const renderCompareTable = (props, container) => {
  const rows = [
    { label: 'Photo',       render: p => `<img src="${p.image}" alt="${p.title}" class="compare-prop-img" />` },
    { label: 'Name',        render: p => `<strong>${p.title}</strong>` },
    { label: 'Type',        render: p => `<span class="compare-tag">${p.type}</span>` },
    { label: 'Location',    render: p => `${p.district}, ${p.city}` },
    { label: 'Price/night', render: p => `<span class="compare-price">$${p.price}</span>`, key: 'price', best: 'min' },
    { label: 'Bedrooms',    render: p => `🛏 ${p.bedrooms}`,   key: 'bedrooms',  best: 'max' },
    { label: 'Bathrooms',   render: p => `🚿 ${p.bathrooms}`,  key: 'bathrooms', best: 'max' },
    { label: 'Area',        render: p => `📐 ${p.sqm}m²`,      key: 'sqm',       best: 'max' },
    { label: 'Rating',      render: p => `⭐ ${p.rating} <small>(${p.reviews} reviews)</small>`, key: 'rating', best: 'max' },
    { label: 'Amenities',   render: p => p.amenities.map(a => `<span class="compare-amenity">${a}</span>`).join('') },
    { label: 'Superhost',   render: p => p.owner.superhost ? '<span style="color:var(--clr-success)">✅ Yes</span>' : '—' },
  ];

  const bestValues = {};
  rows.forEach(row => {
    if (!row.best || !row.key) return;
    const vals = props.map(p => +p[row.key]);
    bestValues[row.key] = row.best === 'max' ? Math.max(...vals) : Math.min(...vals);
  });

  container.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th class="compare-row-label"></th>
            ${props.map((p, i) => `
              <th class="compare-col-header">
                <div class="compare-col-title">Property ${i+1}</div>
                <button class="compare-remove-col" data-col-id="${p.id}" title="Remove">×</button>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows.map(row => `
            <tr class="compare-row">
              <td class="compare-row-label">${row.label}</td>
              ${props.map(p => {
                const isBest = row.best && row.key && +p[row.key] === bestValues[row.key];
                return `<td class="compare-cell${isBest ? ' compare-best' : ''}">${row.render(p)}</td>`;
              }).join('')}
            </tr>
          `).join('')}
          <tr class="compare-row">
            <td class="compare-row-label"></td>
            ${props.map(p => `
              <td class="compare-cell">
                <button class="compare-book-btn" data-book-id="${p.id}">View Property →</button>
              </td>
            `).join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;

  container.querySelectorAll('.compare-remove-col').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleCompare(parseInt(btn.dataset.colId));
      const remaining = compareState.selected.map(id => PROPERTIES.find(p => p.id === id)).filter(Boolean);
      if (remaining.length < 2) { closeCompareModal(); return; }
      renderCompareTable(remaining, container);
      updateCompareCheckboxes();
    });
  });

  container.querySelectorAll('.compare-book-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const prop = PROPERTIES.find(p => p.id === parseInt(btn.dataset.bookId));
      if (prop && window.openModal) { closeCompareModal(); window.openModal(prop); }
    });
  });
};

const initCompare = () => {
  document.getElementById('compareBarBtn')?.addEventListener('click', openCompareModal);
  document.getElementById('compareBarClear')?.addEventListener('click', () => {
    compareState.selected = [];
    updateCompareBar();
    updateCompareCheckboxes();
  });
  document.getElementById('compareNavBtn')?.addEventListener('click', openCompareModal);
  document.getElementById('compareClose')?.addEventListener('click', closeCompareModal);
  document.getElementById('compareModal')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('compareModal')) closeCompareModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const m = document.getElementById('compareModal');
      if (m && !m.classList.contains('hidden')) closeCompareModal();
    }
  });
};

// Expose to window
window.toggleCompare         = toggleCompare;
window.isInCompare           = isInCompare;
window.initCompare           = initCompare;
window.openCompareModal      = openCompareModal;
window.updateCompareCheckboxes = updateCompareCheckboxes;

// Auto-init
document.addEventListener('DOMContentLoaded', initCompare);

})();
