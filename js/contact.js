/* ==========================================================================
   contact.js — sirf contact.html ke liye
   1. Climbers Online counter halka sa upar-neeche hota hai
   2. Contact form submit feedback
   ========================================================================== */
(function () {
  var counterEl = document.getElementById('visitor-count');
  var count = 1428;
  if (counterEl) {
    setInterval(function () {
      var delta = Math.random() > 0.5 ? 1 : -1;
      count = Math.max(1410, count + delta);
      counterEl.textContent = count.toLocaleString();
    }, 5000);
  }

  var contactForm = document.getElementById('contact-form');
  var formFeedback = document.getElementById('form-feedback');
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      formFeedback.classList.remove('hidden');
      contactForm.reset();
    });
  }
})();
