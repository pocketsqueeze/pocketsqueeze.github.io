// Moving pictures load and play only while on screen. A tap stops or starts one
const films = Array.from(document.querySelectorAll('video')), start = film => { if (!film.dataset.stopped) film.play().catch(() => {}) }
const watcher = new IntersectionObserver(entries => entries.forEach(entry => { entry.target.dataset.seen = entry.isIntersecting ? '1' : ''; if (entry.isIntersecting) start(entry.target); else entry.target.pause() }), { rootMargin: '150px 100px' })
films.forEach(film => { watcher.observe(film); if (!film.closest('a')) film.addEventListener('click', () => { if (film.paused) { film.dataset.stopped = ''; start(film) } else { film.dataset.stopped = '1'; film.pause() } }) })
// An iPhone in Low Power Mode lets them play only after a touch
addEventListener('touchend', () => films.forEach(film => { if (film.dataset.seen && film.paused) start(film) }), { once: true })
