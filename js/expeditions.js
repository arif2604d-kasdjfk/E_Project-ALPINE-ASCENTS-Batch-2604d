(function () {
  var filterButtons = document.querySelectorAll('.filter-btn');
  var peakCards = document.querySelectorAll('.peak-card');
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.dataset.filter;
      filterButtons.forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');

      peakCards.forEach(function (card) {
        if (filter === 'all' || card.dataset.difficulty === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  var orgSearch = document.getElementById('org-search');
  var orgItems = document.querySelectorAll('.org-item');
  if (orgSearch) {
    orgSearch.addEventListener('input', function (e) {
      var query = e.target.value.toLowerCase().trim();
      orgItems.forEach(function (item) {
        var text = item.dataset.name || '';
        item.classList.toggle('hidden', !text.includes(query));
      });
    });
  }

  var mapMarkers = document.querySelectorAll('.map-marker');
  var mapStatusText = document.getElementById('map-status-text');
  mapMarkers.forEach(function (marker) {
    marker.addEventListener('click', function () {
      mapStatusText.textContent = 'Selected: ' + marker.dataset.marker;
    });
  });

  var showLocationBtn = document.getElementById('show-location-btn');
  var liveLocationEl = document.getElementById('live-location');
  if (showLocationBtn) {
    showLocationBtn.addEventListener('click', function () {
      if ('geolocation' in navigator) {
        mapStatusText.textContent = 'Acquiring your GPS coordinates...';
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            var lat = pos.coords.latitude.toFixed(4);
            var lng = pos.coords.longitude.toFixed(4);
            mapStatusText.textContent = 'Your Location: ' + lat + '° N, ' + lng + '° E';
            if (liveLocationEl) liveLocationEl.textContent = 'User GPS: ' + lat + '°, ' + lng + '°';
          },
          function () {
            mapStatusText.textContent = 'Location access denied. Showing default Himalayan Base Camp coordinates (28.0026° N, 86.8528° E).';
          }
        );
      } else {
        mapStatusText.textContent = 'Geolocation is not supported by your browser.';
      }
    });
  }
})();
