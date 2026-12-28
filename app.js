'use strict';
const $ = selector => document.querySelector(selector);
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const safe = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const menu = $('#menu');
function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('#nav').classList.toggle('open', open);
}
menu.onclick = () => showMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) showMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    menu.focus();
  }
});

const featured = projects.slice(0, 6);
const filters = $('#filters');
const search = $('input[type=search]');
const collection = $('#collection');
const dialog = $('dialog');
let archive = false;
let area = 'All';
let openedHere = false;
let lastFocus;
const view = $('#switch-view');
const expand = $('#expand');

function projectLinks(p) {
  return ['repo', 'demo'].map(key => {
    const url = links[p.id]?.[key]?.trim();
    if (!url || !URL.canParse(url) || new URL(url).protocol !== 'https:') return '';
    const label = key === 'repo' ? 'Repository' : 'Live demo';
    return `<a class="external" href="${safe(url)}" target="_blank" rel="noopener noreferrer" aria-label="${label} for ${safe(p.title)}">${label} ${icon('up')}</a>`;
  }).join('');
}
function tags(stack) {
  return `<ul class="tags">${stack.map(t => `<li>${safe(t)}</li>`).join('')}</ul>`;
}
function card(p) {
  const buttons = projectLinks(p);
  return `<article class="project">
    ${archive ? '' : `<div class="cover"><img src="assets/${p.id}.svg?v=4529e42" alt="" width="600" height="318"></div>`}
    <div class="body">
      <div class="category">${safe(p.area)}</div>
      <h3><a href="#project/${p.id}">${safe(p.title)}${icon('up')}</a></h3>
      <p>${safe(p.summary)}</p>
      ${tags(p.stack.slice(0,3))}
      ${buttons ? `<div class="out">${buttons}</div>` : ''}
    </div>
  </article>`;
}
function render() {
  const terms = search.value.trim().toLowerCase().split(/\s+/);
  const result = archive ? projects.filter(p => {
    const text = [p.title, p.area, p.context, ...p.stack, p.summary, ...p.notes].join(' ').toLowerCase();
    return (area === 'All' || p.area === area) && terms.every(term => text.includes(term));
  }) : featured;
  for (const button of filters.children) button.setAttribute('aria-pressed', String(button.textContent === area));
  $('#work-title').textContent = archive ? 'All projects' : 'Selected projects';
  $('#library').hidden = !archive;
  view.hidden = false;
  view.classList.toggle('return', archive);
  view.innerHTML = archive ? icon('arrow')+' Selected projects' : `All ${projects.length} projects ${icon('arrow')}`;
  expand.hidden = archive;
  expand.innerHTML = `View all ${projects.length} projects ${icon('arrow')}`;
  collection.classList.toggle('archive', archive);
  $('#count').textContent = `${result.length} of ${projects.length} projects`;
  $('#empty').hidden = result.length > 0;
  collection.innerHTML = result.map(card).join('');
}
function switchView(all) {
  archive = all;
  area = 'All';
  search.value = '';
  render();
  $('#projects').scrollIntoView();
  (archive && matchMedia('(pointer:fine)').matches ? search : view).focus({preventScroll:true});
}
for (const label of ['All', ...new Set(projects.map(p => p.area))]) {
  const b = document.createElement('button');
  b.textContent = label;
  b.onclick = () => { area = label; render(); };
  filters.append(b);
}
view.onclick = () => switchView(!archive);
expand.onclick = () => switchView(true);
$('#reset').onclick = () => switchView(true);
search.oninput = render;
render();

// Project fragments work in job applications, on static hosts and in local previews.
function route() {
  const p = projects.find(item => location.hash === '#project/' + item.id);
  if (!p) {
    openedHere = false;
    if (dialog.open) {
      dialog.close();
      lastFocus?.focus({preventScroll:true});
    }
    return;
  }
  $('#context').textContent = p.context;
  const buttons = projectLinks(p);
  $('#detail').innerHTML = `<h2 id="detail-title">${safe(p.title)}</h2>
    <p class="summary">${safe(p.summary)}</p>
    ${p.notes.map(note => `<p>${safe(note)}</p>`).join('')}
    ${tags(p.stack)}
    ${buttons ? `<div class="out">${buttons}</div>` : ''}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
document.addEventListener('click', e => {
  const item = e.target.closest('a[href^="#project/"]');
  if (!item || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  openedHere = true;
  lastFocus = item;
});
function closeProject() {
  if (openedHere) history.back();
  else {
    history.replaceState(null, '', '#projects');
    route();
    $('#projects').scrollIntoView();
    view.focus({preventScroll:true});
  }
}
$('#close').onclick = closeProject;
dialog.oncancel = e => { e.preventDefault(); closeProject(); };
dialog.onclick = e => {
  const box = dialog.getBoundingClientRect();
  if (e.target === dialog && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) closeProject();
};
window.addEventListener('hashchange', route);
route();

$('#copy').onclick = async () => {
  const email = $('.email a');
  try {
    await navigator.clipboard.writeText(email.textContent);
    $('#notice').textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#notice').textContent = 'Email selected';
  }
  setTimeout(() => { $('#notice').textContent = ''; }, 2500);
};
