window.App = window.App || {}

window.App.mountSidebarToggle = function (config) {
  var btn = document.querySelector(config.toggleBtn)
  var menuEl = document.querySelector(config.menu)
  var mainEl = document.querySelector(config.main)
  if (!btn || !menuEl || !mainEl) return

  btn.addEventListener("click", function (e) {
    e.preventDefault()
    if (window.innerWidth < config.breakpoint) {
      menuEl.classList.remove("slider-respon")
    }
    mainEl.classList.toggle("active")
    menuEl.classList.toggle("-translate-x-full")
  })

  function displayMenuSmallScreen() {
    if (window.innerWidth < config.breakpoint) {
      menuEl.classList.add("-translate-x-full")
      mainEl.classList.add("active")
    }
  }

  displayMenuSmallScreen()
  window.addEventListener("resize", displayMenuSmallScreen)
}
