document.addEventListener("DOMContentLoaded", function () {
  if (window.App.initDatePickers) {
    window.App.initDatePickers()
  }

  if (document.querySelector(".sidebar-toggle")) {
    window.App.mountSidebarToggle({
      toggleBtn: ".sidebar-toggle",
      menu: ".sidebar-menu",
      main: ".main",
      breakpoint: 768,
    })
    window.App.mountSidebarDropdown(".sidebar-menu")
  }
})
