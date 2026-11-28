function initializeTabs() {
  const tablist = document.querySelector('.work-tabs');
  if (!tablist) return;

  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  if (!tabs.length || panels.some(panel => !panel)) return;

  function selectTab(index) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
  }

  function selectFromHash() {
    const hash = window.location.hash;
    const index = panels.findIndex(panel => '#' + panel.id === hash);
    if (index !== -1) selectTab(index);
    else if (hash === '#karya') selectTab(0);
  }

  tabs.forEach((tab, index) => {
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;

    tab.addEventListener('click', () => selectTab(index));
    tab.addEventListener('keydown', event => {
      const last = tabs.length - 1;
      let target;
      switch (event.key) {
        case 'ArrowLeft': target = index === 0 ? last : index - 1; break;
        case 'ArrowRight': target = index === last ? 0 : index + 1; break;
        case 'Home': target = 0; break;
        case 'End': target = last; break;
        default: return;
      }
      event.preventDefault();
      selectTab(target);
      tabs[target].focus();
    });
  });

  selectTab(0);
  selectFromHash();
  tablist.hidden = false;
  for (const link of document.querySelectorAll('a[href="#karya"], a[href="/#karya"]')) {
    link.addEventListener('click', () => selectTab(0));
  }
  window.addEventListener('hashchange', selectFromHash);
}

function trackCurrentSection() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const entries = [...header.querySelectorAll('nav a[href^="/#"]')].map(link => ({
    link,
    section: document.getElementById(new URL(link.href).hash.slice(1)),
  })).filter(entry => entry.section);
  if (!entries.length) return;

  const footer = entries.find(entry => entry.section.id === 'kontak');
  let current;
  let frame = 0;

  function update() {
    frame = 0;
    const offset = Math.max(0, header.getBoundingClientRect().bottom) + 42;
    let next;
    let nearest = -Infinity;

    for (const entry of entries) {
      const top = entry.section.getBoundingClientRect().top;
      if (top <= offset && top > nearest) {
        nearest = top;
        next = entry;
      }
    }

    const atEnd = window.scrollY > 1 &&
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atEnd && footer) next = footer;
    if (current === next) return;

    current?.link.removeAttribute('aria-current');
    next?.link.setAttribute('aria-current', 'location');
    current = next;
  }

  function scheduleUpdate() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }

  document.body.dataset.scrollNav = '';
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  document.querySelector('.work-tabs')?.addEventListener('click', scheduleUpdate);
  document.querySelector('.work-tabs')?.addEventListener('keydown', scheduleUpdate);
  update();
}

function initializePhotoPreview() {
  const photo = document.getElementById('foto-profil');
  const picker = document.querySelector('.photo-picker');
  const feedback = document.querySelector('.photo-feedback');
  const input = picker?.querySelector('input');
  const allowedHosts = ['localhost', '127.0.0.1', '[::1]'];
  if (!photo || !input || !feedback || photo.hasAttribute('src') ||
      !allowedHosts.includes(window.location.hostname)) return;

  picker.hidden = false;
  let previewUrl;
  let selection = 0;

  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;

    const request = ++selection;
    const nextUrl = URL.createObjectURL(file);
    const candidate = new Image();
    candidate.src = nextUrl;
    input.value = '';

    try {
      await candidate.decode();
    } catch {
      URL.revokeObjectURL(nextUrl);
      if (request === selection) feedback.textContent = 'Foto tidak bisa dibuka. Coba JPG, PNG, atau WebP lain.';
      return;
    }

    if (request !== selection) {
      URL.revokeObjectURL(nextUrl);
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = nextUrl;
    photo.src = previewUrl;
    photo.hidden = false;
    feedback.textContent = 'Foto terlihat hanya selama pratinjau ini.';
  });
}

function initializeProjectPreview() {
  const dialog = document.querySelector('.preview-dialog');
  if (typeof dialog?.showModal !== 'function') return;

  const preview = dialog.querySelector('.preview-image');
  const title = dialog.querySelector('#preview-title');
  let trigger;

  for (const link of document.querySelectorAll('[data-project-preview]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      const thumbnail = link.querySelector('img');
      const projectTitle = link.closest('.project').querySelector('h3');
      title.textContent = projectTitle.textContent;
      preview.alt = thumbnail.alt;
      preview.width = Number(thumbnail.getAttribute('width'));
      preview.height = Number(thumbnail.getAttribute('height'));
      preview.src = link.href;
      dialog.showModal();
      trigger = link;
      event.preventDefault();
    });
  }

  dialog.addEventListener('close', () => trigger?.focus());
}

function initializeProjectFilter() {
  const filter = document.querySelector('.project-filter');
  if (!filter) return;
  const buttons = [...filter.querySelectorAll('button')];
  const cards = document.querySelectorAll('[data-project-kind]');
  filter.hidden = false;

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const kind = button.dataset.filter;
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      for (const card of cards) card.hidden = kind !== 'all' && card.dataset.projectKind !== kind;
    });
  }
}

initializeTabs();
trackCurrentSection();
initializePhotoPreview();
initializeProjectPreview();
initializeProjectFilter();
