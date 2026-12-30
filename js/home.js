// scroll karne par header solid ho jata hai
(function () {
  var header = document.getElementById('top-nav');
  function check() {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', check, { passive: true });
  check();
})();
