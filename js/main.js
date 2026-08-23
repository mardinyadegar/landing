document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var header = document.querySelector(".site-header");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      header.classList.toggle("open");
    });
  }

  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var button = form.querySelector("button[type=submit]");
      var original = button.textContent;
      button.textContent = "Message sent — thank you!";
      button.disabled = true;
      form.reset();
      setTimeout(function () {
        button.textContent = original;
        button.disabled = false;
      }, 3500);
    });
  }
});
