/* ==========================================================================
   news.js — sirf news.html ke liye
   Safety checklist progress, checklist download, live date + UTC time
   ========================================================================== */
(function () {
  /* ---------- Interactive checklist progress ---------- */
  var checkboxes = document.querySelectorAll('.guideline-checkbox');
  var progressEl = document.getElementById('checklist-progress');
  function updateProgress() {
    var checked = document.querySelectorAll('.guideline-checkbox:checked').length;
    if (progressEl) progressEl.textContent = checked + ' / ' + checkboxes.length;
  }
  checkboxes.forEach(function (cb) { cb.addEventListener('change', updateProgress); });

  /* ---------- Downloadable safety checklist ---------- */
  var downloadBtn = document.getElementById('download-checklist-btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      var content = [
        'ALPINE ASCENTS — PRE-ASCENT SAFETY CHECKLIST',
        '=============================================',
        '[ ] 1. Physical Preparation: 12-16 weeks Zone 2 & strength conditioning',
        '[ ] 2. Proper Equipment: UIAA/CE certified hardware & cold-tested layers',
        '[ ] 3. Weather Research: 72-hour wind shear & barometric trend check',
        '[ ] 4. Route Planning: Topographic maps, turnaround times & bailout routes',
        '[ ] 5. Emergency Communication: Satellite messenger, VHF radio & spare batteries',
        '[ ] 6. First Aid: Trauma kit, altitude meds & WFR readiness',
        '[ ] 7. Experienced Guides: IFMGA/AMGA certified leadership on glaciated terrain',
        '[ ] 8. Environmental Responsibility: 100% Leave No Trace compliance',
        '',
        '© 2025 ALPINE ASCENTS. Stay safe on the ridge.'
      ].join('\n');
      var blob = new Blob([content], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'alpine-ascents-safety-checklist.txt';
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  /* ---------- Live date & time ticker ---------- */
  function updateTicker() {
    var now = new Date();
    var dateEl = document.getElementById('live-date');
    var timeEl = document.getElementById('live-time');
    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString('en-US', {
        weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
      });
    }
    if (timeEl) {
      timeEl.textContent = now.toLocaleTimeString('en-US', {
        hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
      }) + ' UTC';
    }
  }
  updateTicker();
  setInterval(updateTicker, 1000);
})();
