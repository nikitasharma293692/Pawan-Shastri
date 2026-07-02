/* ==========================================================================
   Shri Seva Jyotish Kendra — Shared Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Sticky navbar shadow on scroll ---- */
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  /* ---- Mobile nav toggle ---- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      toggle.classList.toggle('active');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  /* ---- Scroll reveal animations ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-question');
    if (!q) return;
    q.addEventListener('click', function () {
      var alreadyOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (open) {
        open.classList.remove('open');
        open.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!alreadyOpen) {
        item.classList.add('open');
        var answer = item.querySelector('.faq-answer');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---- Gallery filtering ---- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-item');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var cat = btn.getAttribute('data-filter');
        galleryItems.forEach(function (item) {
          var show = cat === 'all' || item.getAttribute('data-category') === cat;
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---- Lightbox gallery ---- */
  var lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    var lightboxLabel = lightbox.querySelector('.lightbox-label');
    var currentIndex = 0;
    var visibleItems = [];

    function getVisibleItems() {
      return Array.prototype.filter.call(galleryItems, function (item) {
        return item.style.display !== 'none';
      });
    }

    function openLightbox(index) {
      visibleItems = getVisibleItems();
      currentIndex = index;
      updateLightbox();
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function updateLightbox() {
      var item = visibleItems[currentIndex];
      if (!item || !lightboxLabel) return;
      var label = item.getAttribute('data-label') || 'Gallery Image';
      lightboxLabel.textContent = label;
    }

    galleryItems.forEach(function (item, index) {
      item.addEventListener('click', function () {
        visibleItems = getVisibleItems();
        var visIndex = visibleItems.indexOf(item);
        openLightbox(visIndex >= 0 ? visIndex : 0);
      });
    });

    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn = lightbox.querySelector('.lightbox-nav.prev');
    var nextBtn = lightbox.querySelector('.lightbox-nav.next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
    if (prevBtn) prevBtn.addEventListener('click', function () {
      currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
      updateLightbox();
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      currentIndex = (currentIndex + 1) % visibleItems.length;
      updateLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
      if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
    });
  }

  /* ---- Contact form (front-end only — no backend wired yet) ---- */
/* ---- Contact form -> WhatsApp ---- */
var contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name').value;
    var phone = document.getElementById('phone').value;
    var email = document.getElementById('email').value;
    var message = document.getElementById('message').value;

    var whatsappMessage =
`🙏 New Consultation Request

👤 Name: ${name}
📞 Phone: ${phone}
📧 Email: ${email}
📝 Message: ${message}`;

    var whatsappURL =
      'https://wa.me/918930227759?text=' +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, '_blank');

    contactForm.reset();
  });
}

  /* ---- Enquiry buttons jump to contact form with prefilled service ---- */
  document.querySelectorAll('.enquire-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var service = btn.getAttribute('data-service') || '';
      window.location.href = 'contact.html?service=' + encodeURIComponent(service);
    });
  });
  var params = new URLSearchParams(window.location.search);
  var prefService = params.get('service');
  var messageField = document.querySelector('#message');
  if (prefService && messageField) {
    messageField.value = 'I would like to enquire about: ' + prefService + '\n\n';
  }

});
