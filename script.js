const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const dropdowns = [...document.querySelectorAll('.dropdown-toggle')];
function closeDropdowns(except) {
  dropdowns.forEach(button => {
    if (button === except) return;
    button.setAttribute('aria-expanded', 'false');
    document.getElementById(button.getAttribute('aria-controls')).hidden = true;
  });
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
  if (open) closeDropdowns();
});
dropdowns.forEach(button => button.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') === 'true';
  closeDropdowns(button);
  button.setAttribute('aria-expanded', String(!open));
  document.getElementById(button.getAttribute('aria-controls')).hidden = open;
}));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
    closeDropdowns();
  }
});
document.addEventListener('click', event => { if (!event.target.closest('#navigation')) closeDropdowns(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const active = dropdowns.find(button => button.getAttribute('aria-expanded') === 'true');
    closeDropdowns();
    if (active) active.focus();
  }
});
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.nav-group').forEach(group => {
    const button = group.querySelector('.dropdown-toggle');
    const menu = document.getElementById(button.getAttribute('aria-controls'));
    group.addEventListener('mouseenter', () => {
      closeDropdowns(button);
      button.setAttribute('aria-expanded', 'true');
      menu.hidden = false;
    });
    group.addEventListener('mouseleave', () => {
      button.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
    });
  });
}
const track = document.querySelector('#people-track');
if (track) {
  const previous = document.querySelector('.carousel-prev');
  const next = document.querySelector('.carousel-next');
  const updateControls = () => {
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  };
  const move = direction => {
    const tile = track.querySelector('.person-tile');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({left: direction * (tile.getBoundingClientRect().width + gap), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateControls, {passive:true});
  window.addEventListener('resize', updateControls);
  updateControls();
}
const filters = [...document.querySelectorAll('.portfolio-filters button')];
if (filters.length) {
  const cards = [...document.querySelectorAll('.portfolio-card')];
  const empty = document.querySelector('.portfolio-empty');
  const applyFilter = value => {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === value)));
    cards.forEach(card => { card.hidden = value !== 'all' && !card.dataset.category.split(' ').includes(value); });
    empty.hidden = cards.some(card => !card.hidden);
  };
  const syncFilter = () => {
    const value = location.hash.slice(1);
    applyFilter(filters.some(button => button.dataset.filter === value) ? value : 'all');
  };
  filters.forEach(button => button.addEventListener('click', () => {
    const value = button.dataset.filter;
    if (value === 'all') { history.replaceState(null, '', location.pathname + location.search); applyFilter('all'); }
    else if (location.hash === '#' + value) applyFilter(value);
    else location.hash = value;
  }));
  window.addEventListener('hashchange', syncFilter);
  syncFilter();
}
const newsFilters = [...document.querySelectorAll('[data-news-filter]')];
if (newsFilters.length) {
  const newsCards = [...document.querySelectorAll('[data-news-category]')];
  const newsEmpty = document.querySelector('.news-empty');
  newsFilters.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.newsFilter;
    newsFilters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    newsCards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.newsCategory !== selected; });
    newsEmpty.hidden = newsCards.some(card => !card.hidden);
  }));
}
const publicationFilter = document.querySelector('#publication-filter');
if (publicationFilter) {
  const sections = [...document.querySelectorAll('.publication-category')];
  const selectCategory = value => {
    const valid = value === 'all' || sections.some(section => section.id === value);
    publicationFilter.value = valid ? value : 'all';
    sections.forEach(section => { section.hidden = publicationFilter.value !== 'all' && section.id !== publicationFilter.value; });
  };
  publicationFilter.addEventListener('change', () => {
    const value = publicationFilter.value;
    if (value === 'all') { history.replaceState(null, '', location.pathname + location.search); selectCategory('all'); }
    else if (location.hash === '#' + value) selectCategory(value);
    else location.hash = value;
  });
  window.addEventListener('hashchange', () => selectCategory(location.hash.slice(1)));
  selectCategory(location.hash.slice(1));
}
