(function () {
  function closePopup(popup) {
    popup.hidden = true;
    document.body.classList.remove('sf-popup-open');
  }

  function openPopup() {
    var popup = document.createElement('div');
    popup.className = 'sf-popup';
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');
    popup.setAttribute('aria-labelledby', 'sf-popup-title');

    popup.innerHTML = [
      '<div class="sf-popup__panel">',
      '  <button class="sf-popup__close" type="button" aria-label="Close popup">&times;</button>',
      '  <div class="sf-popup__content">',
      '    <span class="sf-popup__eyebrow">For Muay Thai camps in Thailand</span>',
      '    <h2 class="sf-popup__title" id="sf-popup-title">Register your camp</h2>',
      '    <p class="sf-popup__copy">Add your camp details, packages, rooms, photos, airport pickup, and booking information so we can prepare your profile for international trainees.</p>',
      '    <div class="sf-popup__actions">',
      '      <a class="sf-popup__button" href="./muaythai-camp-registration-form-emailjs.html">Register your camp</a>',
      '      <button class="sf-popup__secondary" type="button">Maybe later</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    document.body.appendChild(popup);
    document.body.classList.add('sf-popup-open');

    popup.querySelector('.sf-popup__close').addEventListener('click', function () {
      closePopup(popup);
    });

    popup.querySelector('.sf-popup__button').addEventListener('click', function () {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'register_camp_click', {
          event_category: 'lead',
          event_label: 'homepage_popup'
        });
      }
    });

    popup.querySelector('.sf-popup__secondary').addEventListener('click', function () {
      closePopup(popup);
    });

    popup.addEventListener('click', function (event) {
      if (event.target === popup) closePopup(popup);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !popup.hidden) closePopup(popup);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', openPopup);
  } else {
    openPopup();
  }
})();
