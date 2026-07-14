window.App = window.App || {}

window.App.mountSidebarDropdown = function (containerSelector) {
  var container = document.querySelector(containerSelector)
  if (!container) return

  container.addEventListener("click", function (e) {
    var toggle = e.target.closest(".sidebar-dropdown-toggle")
    if (!toggle) return

    e.preventDefault()
    var parent = toggle.closest(".group")
    if (!parent) return

    if (parent.classList.contains("selected")) {
      parent.classList.remove("selected")
    } else {
      container.querySelectorAll(".sidebar-dropdown-toggle").forEach(function (item) {
        var group = item.closest(".group")
        if (group) group.classList.remove("selected")
      })
      parent.classList.add("selected")
    }
  })
}
