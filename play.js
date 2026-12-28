// Moving pictures load and play only while on screen. A tap stops or starts one
const films = Array.from(document.querySelectorAll('video')), start = film => { if (!film.dataset.stopped) film.play().catch(() => {}) }
const watcher = new IntersectionObserver(entries => entries.forEach(entry => { entry.target.dataset.seen = entry.isIntersecting ? '1' : ''; if (entry.isIntersecting) start(entry.target); else entry.target.pause() }), { rootMargin: '150px 100px' })
films.forEach(film => { watcher.observe(film); if (!film.closest('a, .turn')) film.addEventListener('click', () => { if (film.paused) { film.dataset.stopped = ''; start(film) } else { film.dataset.stopped = '1'; film.pause() } }) })
// iPhone or iPad pictures: every set has its own pair of buttons, and pressing one changes all the sets. The page moves so that the pressed button stays under the finger
const device_buttons = Array.from(document.querySelectorAll('.devices button'))
const showDevice = device => { document.documentElement.dataset.device = device; device_buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.device === device)); dispatchEvent(new Event('resize')) }
showDevice(document.documentElement.dataset.device === 'iphone' ? 'iphone' : 'ipad')
device_buttons.forEach(button => button.addEventListener('click', () => { const before = button.getBoundingClientRect().top; showDevice(button.dataset.device); scrollBy({ top: button.getBoundingClientRect().top - before, behavior: 'instant' }); try { sessionStorage.setItem('device', button.dataset.device) } catch (error) {} }))
// The phone at the top: the button, or a tap on the phone, turns it on its side for the big meters, and back
const turn = document.querySelector('.turn')
if (turn) {
  const room = turn.querySelector('.turn-room'), phone = turn.querySelector('.turn-phone'), button = turn.querySelector('.turn-button'), label = button.querySelector('span'), upright_label = label.textContent
  const fit = () => phone.style.setProperty('--fit', Math.min(1.15, room.clientWidth / phone.offsetHeight))
  const flip = () => { const lying = turn.classList.toggle('turned'); button.setAttribute('aria-pressed', lying); label.textContent = lying ? 'Turn it back' : upright_label }
  fit(); addEventListener('resize', fit); button.addEventListener('click', flip); phone.addEventListener('click', flip)
}
// An iPhone in Low Power Mode lets them play only after a touch
addEventListener('touchend', () => films.forEach(film => { if (film.dataset.seen && film.paused) start(film) }), { once: true })
