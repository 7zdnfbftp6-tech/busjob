document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.gnav__toggle');
  var list = document.getElementById('gnav-list');

  if (toggle && list) {
    toggle.addEventListener('click', function () {
      var isOpen = list.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  document.querySelectorAll('.gnav__list .has-child > a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 720) {
        e.preventDefault();
        link.parentElement.classList.toggle('is-open');
      }
    });
  });
});
