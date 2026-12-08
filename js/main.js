import { projects } from './projects.js';

const list = document.getElementById('list');
const filters = document.getElementById('filters');
const preview = document.getElementById('preview');

/* Rows */
list.innerHTML = projects
  .map((p, i) => `
    <article class="row" style="--c:${p.color}" data-stack="${p.stack.join(' ')}" data-image="${p.image}">
      <span class="num">0${i + 1}</span>
      <div class="main">
        <h2><a href="${p.live}">${p.title}</a></h2>
        <p>${p.concept}. ${p.about}</p>
      </div>
      <ul class="stack">${p.stack.map((s) => `<li>${s}</li>`).join('')}</ul>
      <div class="links"><a href="${p.live}">Live ↗</a><a href="${p.code}">Code ↗</a></div>
    </article>`)
  .join('');

/* Filter by technology */
const stacks = ['All', ...new Set(projects.flatMap((p) => p.stack))];
filters.innerHTML = stacks.map((s, i) => `<button type="button" class="${i ? '' : 'on'}" data-stack="${s}">${s}</button>`).join('');
filters.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  filters.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
  list.querySelectorAll('.row').forEach((row) => {
    const show = btn.dataset.stack === 'All' || row.dataset.stack.split(' ').includes(btn.dataset.stack);
    row.classList.toggle('hidden', !show);
  });
});

/* Image preview that follows the mouse */
list.addEventListener('mousemove', (e) => {
  const row = e.target.closest('.row');
  if (!row) return;
  preview.style.backgroundImage = `url(${row.dataset.image})`;
  preview.style.left = `${e.clientX}px`;
  preview.style.top = `${e.clientY}px`;
  preview.classList.add('on');
});
list.addEventListener('mouseleave', () => preview.classList.remove('on'));

/* Cards with screenshots for phones and a second view */
document.getElementById('cards').innerHTML = projects
  .map((p) => `
    <a class="card" href="${p.live}" style="--c:${p.color}">
      <img src="${p.image}" alt="${p.title}" loading="lazy">
      <span>${p.title}<small>${p.stack[0]}</small></span>
    </a>`)
  .join('');

/* Reveal on scroll */
const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 });
document.querySelectorAll('.row, .card').forEach((el) => io.observe(el));

document.getElementById('count').textContent = projects.length;
