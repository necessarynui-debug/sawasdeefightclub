// =============================================
// Sawasdee Fight Club — Data Loader
// ตอนนี้โหลดจากไฟล์ local (camps-data.js)
// เมื่อพร้อมใช้ Supabase ค่อยเปลี่ยนทีหลัง
// =============================================

(function() {
  var script = document.createElement('script');
  script.src = './assets/camps-data.js';
  script.onload = function() {
    window.MUAY_THAI_CAMPS = window.MUAY_THAI_CAMPS || [];
    document.dispatchEvent(new Event('campsLoaded'));
  };
  document.head.appendChild(script);
})();
