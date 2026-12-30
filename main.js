const root = document.documentElement;
const nav = document.getElementById('nav');
const menu = document.getElementById('menu');
const theme = document.getElementById('theme');
const language = document.getElementById('language');
const portrait = document.getElementById('portrait');
const frame = document.querySelector('.frame');
const sections = [...nav.querySelectorAll('a')].map(a => [a, document.querySelector(a.hash)]);
[menu, language, theme].forEach(button => { button.hidden = false; });

function refresh() {
  const zh = root.lang === 'zh-CN';
  const dark = root.dataset.theme === 'dark';
  const themeText = dark ? (zh ? '浅色模式' : 'Light mode') : (zh ? '深色模式' : 'Dark mode');
  theme.title = themeText;
  theme.setAttribute('aria-label', themeText);
  menu.setAttribute('aria-label', zh ? '菜单' : 'Menu');
  nav.setAttribute('aria-label', zh ? '主导航' : 'Main');
  language.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
  frame.setAttribute('aria-label', zh ? '查看完整毕业照' : 'View graduation photo');
  portrait.setAttribute('aria-label', zh ? '毕业照' : 'Graduation photo');
  portrait.querySelector('button').setAttribute('aria-label', zh ? '关闭' : 'Close');
  document.querySelectorAll('.frame img, dialog img').forEach(img => {
    img.alt = zh ? '任亦菲的毕业照' : 'Yifei Ren at graduation';
  });
  document.title = zh ? '任亦菲 · Yifei Ren' : 'Yifei Ren · 任亦菲';
  requestAnimationFrame(highlight);
}

function closeMenu() { menu.setAttribute('aria-expanded','false'); }
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target) && !theme.contains(e.target)) closeMenu();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('focusin', e => { if (!e.target.closest('header')) closeMenu(); });

language.addEventListener('click', () => {
  root.lang = root.lang === 'en' ? 'zh-CN' : 'en';
  try { localStorage.setItem('yifei-language',root.lang); } catch {}
  refresh();
});
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('yifei-theme',root.dataset.theme); } catch {}
  refresh();
});
frame.addEventListener('click', () => {
  if (!portrait.querySelector('img')) portrait.append(frame.querySelector('img').cloneNode());
  portrait.showModal();
});
portrait.addEventListener('click', e => {
  if (e.target === portrait || e.target.closest('button')) portrait.close();
});

function highlight() {
  const atBottom = scrollY + innerHeight >= root.scrollHeight - 2;
  let current = sections[0];
  for (const pair of sections) {
    if (pair[1].getBoundingClientRect().top <= 95) current = pair;
  }
  if (atBottom && scrollY > 0) {
    current = sections.find(([a, section]) => a.hash === location.hash && section.getBoundingClientRect().top >= 57) || sections.at(-1);
  }
  for (const pair of sections) {
    if (pair === current) pair[0].setAttribute('aria-current','location');
    else pair[0].removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive:true});
window.addEventListener('hashchange', highlight);
window.addEventListener('resize', highlight);
refresh();
