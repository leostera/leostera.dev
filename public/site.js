// Interactive SDLC diagram + sliding pill tab bar (transitions.dev recipe).
const stageEl = document.querySelector('.diagram-stage');
const tabsRoot = document.querySelector('.t-tabs');
const pill = tabsRoot?.querySelector('.t-tabs-pill');
const tabs = Array.from(document.querySelectorAll('.t-tab'));
const nodes = Array.from(document.querySelectorAll('.dg-node'));
const edges = Array.from(document.querySelectorAll('.dg-edge'));
const panels = Array.from(document.querySelectorAll('.detail-panel'));

function movePill(tab, instant) {
  if (!pill || !tab) return;
  if (instant) pill.style.transition = 'none';
  pill.style.transform = `translateX(${tab.offsetLeft}px)`;
  pill.style.width = `${tab.offsetWidth}px`;
  if (instant) {
    pill.offsetWidth; // flush layout before restoring transition
    pill.style.transition = '';
  }
}

function selectStage(id, instant = false) {
  if (!stageEl) return;
  stageEl.dataset.active = id;

  let activeTab = null;
  for (const tab of tabs) {
    const selected = tab.dataset.stage === id;
    tab.setAttribute('aria-selected', String(selected));
    if (selected) activeTab = tab;
  }
  movePill(activeTab, instant);

  for (const node of nodes) {
    node.classList.toggle('is-selected', node.dataset.stage === id);
  }
  for (const edge of edges) {
    const list = (edge.dataset.stages || '').split(' ');
    edge.classList.toggle('is-connected', id !== 'all' && list.includes(id));
  }
  for (const panel of panels) {
    const show = panel.dataset.panel === id;
    panel.hidden = !show;
    panel.classList.toggle('is-active', show);
  }
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectStage(tab.dataset.stage || 'all'));
}

for (const node of nodes) {
  const toggle = () => {
    const id = node.dataset.stage || 'all';
    selectStage(stageEl?.dataset.active === id ? 'all' : id);
  };
  node.addEventListener('click', toggle);
  node.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
}

// Snap pill on load and resize without an initial sweep.
const initial = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
movePill(initial, true);
window.addEventListener('resize', () => {
  const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
  movePill(current, true);
});
