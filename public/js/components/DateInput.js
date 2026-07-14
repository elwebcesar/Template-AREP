window.App = window.App || {}

window.App.initDatePickers = function () {
  const selector = 'input[type="date"], input[type="datetime-local"]';
  
  document.querySelectorAll(selector).forEach(function (input) {
    input.addEventListener("click", function () {
      try {
        this.showPicker();
      } catch (error) {
        console.warn("El navegador no soporta showPicker()", error);
      }
    });
  });
}
