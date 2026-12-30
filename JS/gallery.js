/* ==========================================================================
   gallery.js — sirf gallery.html ke liye
   Category filter tabs + lightbox modal (prev / next / keyboard)
   ========================================================================== */
(function () {
  /* ---------- Category filter tabs ---------- */
  var filterTabs = document.querySelectorAll('.filter-tab');
  var galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = tab.getAttribute('data-filter');

      filterTabs.forEach(function (t) {
        t.classList.remove('active');
      });
      tab.classList.add('active');

      galleryItems.forEach(function (item) {
        var category = item.getAttribute('data-category');
        if (filter === 'All' || category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ---------- Lightbox modal ---------- */
  var modal = document.getElementById('lightbox-modal');
  var modalImg = document.getElementById('lightbox-img');
  var modalVideo = document.getElementById('lightbox-video');
  var modalTitle = document.getElementById('lightbox-title');
  var modalLocation = document.getElementById('lightbox-location');
  var modalCredit = document.getElementById('lightbox-credit');
  var modalCategory = document.getElementById('lightbox-category');
  var modalVideoBadge = document.getElementById('lightbox-video-badge');
  var closeBtn = document.getElementById('lightbox-close');
  var prevBtn = document.getElementById('lightbox-prev');
  var nextBtn = document.getElementById('lightbox-next');
  if (!modal) return;

  var currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    var item = galleryItems[currentIndex];
    var img = item.querySelector('img');
    modalImg.src = img.src;
    modalTitle.textContent = item.getAttribute('data-title');
    modalLocation.textContent = item.getAttribute('data-location');
    modalCredit.textContent = item.getAttribute('data-credit');
    modalCategory.textContent = item.getAttribute('data-category');

    /* video item: asli video play hoti hai, image item: photo dikhti hai */
    modalVideoBadge.classList.add('hidden');
    modalVideoBadge.classList.remove('is-open');
    if (item.getAttribute('data-type') === 'video' && modalVideo && item.getAttribute('data-video')) {
      modalImg.classList.add('hidden');
      modalVideo.classList.remove('hidden');
      modalVideo.poster = img.src;
      modalVideo.src = item.getAttribute('data-video');
      modalVideo.play().catch(function () {});
    } else if (modalVideo) {
      modalVideo.pause();
      modalVideo.classList.add('hidden');
      modalImg.classList.remove('hidden');
    }

    modal.classList.remove('hidden');
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (modalVideo) modalVideo.pause();
    modal.classList.add('hidden');
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener('click', function () { openLightbox(index); });
  });

  closeBtn.addEventListener('click', closeLightbox);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeLightbox();
  });

  prevBtn.addEventListener('click', function () {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
  });

  nextBtn.addEventListener('click', function () {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    openLightbox(currentIndex);
  });

  document.addEventListener('keydown', function (e) {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'ArrowRight') nextBtn.click();
  });

  /* ---------- Featured reel player (playlist) ---------- */
  var reelPlayer = document.getElementById('reel-player');
  var reelItems = document.querySelectorAll('.reel-item');
  var reelTitle = document.getElementById('reel-title');
  var reelMeta = document.getElementById('reel-meta');
  reelItems.forEach(function (btn) {
    btn.addEventListener('click', function () {
      reelItems.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');
      reelPlayer.poster = btn.dataset.poster;
      reelPlayer.src = btn.dataset.src;
      reelPlayer.play().catch(function () {});
      if (reelTitle) reelTitle.textContent = btn.dataset.title;
      if (reelMeta) reelMeta.textContent = btn.dataset.meta;
    });
  });
})();
