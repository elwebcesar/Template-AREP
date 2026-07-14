window.App = window.App || {}

window.App.mountPasswordToggle = function (containerSelector) {
  var containers = document.querySelectorAll(containerSelector)
  containers.forEach(function (container) {
    var input = container.querySelector("[data-password-input]")
    var btn = container.querySelector("[data-password-btn]")
    var icon = container.querySelector("[data-password-icon]")
    if (!input || !btn) return

    btn.addEventListener("click", function () {
      var isPassword = input.type === "password"
      input.type = isPassword ? "text" : "password"
      if (icon) {
        icon.setAttribute("icon", isPassword ? "mdi:eye-off-outline" : "mdi:eye-outline")
      }
    })
  })
}
