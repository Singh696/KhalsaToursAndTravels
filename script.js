// ===== KHALSA TOURS & TRAVELS - MAIN SCRIPT =====

document.addEventListener('DOMContentLoaded', () => {

  // ===== PRELOADER =====
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 800);
  });

  // Fallback: hide preloader after 3 seconds even if load event doesn't fire
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 3000);

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add stagger delay for grid children
        const parent = entry.target.parentElement;
        if (parent) {
          const siblings = Array.from(parent.children).filter(child =>
            child.classList.contains('reveal') ||
            child.classList.contains('reveal-left') ||
            child.classList.contains('reveal-right')
          );
          const index = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 0.08}s`;
        }

        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== ANIMATED COUNTERS =====
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => counterObserver.observe(stat));

  function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const isDecimal = element.getAttribute('data-decimal') === 'true';
    const duration = 2000;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = easeOutQuart(frame / totalFrames);
      const current = target * progress;

      if (isDecimal) {
        element.textContent = current.toFixed(1);
      } else {
        element.textContent = Math.round(current).toLocaleString();
      }

      if (frame === totalFrames) {
        clearInterval(counter);
        if (isDecimal) {
          element.textContent = target.toFixed(1);
        } else {
          element.textContent = Math.round(target).toLocaleString();
        }
      }
    }, frameDuration);
  }

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  // ===== BOOKING FORM =====
  const bookingForm = document.getElementById('bookingForm');
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const pickup = document.getElementById('pickup-location').value;
    const destination = document.getElementById('destination-location').value;
    const tripType = document.getElementById('trip-type').value;
    const date = document.getElementById('travel-date').value;

    let message = 'Hello Khalsa Tours & Travels, I want to book a cab.';

    if (pickup) message += `\n📍 Pickup: ${pickup}`;
    if (destination) message += `\n📍 Destination: ${destination}`;
    if (tripType) message += `\n🚗 Trip Type: ${tripType}`;
    if (date) message += `\n📅 Date: ${formatDate(date)}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/917903434532?text=${encodedMessage}`, '_blank');
  });

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value;
    const phone = document.getElementById('contact-phone-input').value;
    const service = document.getElementById('contact-service').value;
    const messageText = document.getElementById('contact-message').value;

    let message = `Hello Khalsa Tours & Travels!\n\n👤 Name: ${name}\n📞 Phone: ${phone}`;

    if (service) message += `\n🚗 Service: ${service}`;
    if (messageText) message += `\n💬 Message: ${messageText}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/917903434532?text=${encodedMessage}`, '_blank');
  });

  // ===== QUOTE FORM =====
  const quoteForm = document.getElementById('quoteForm');
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('quote-name').value;
    const phone = document.getElementById('quote-phone').value;
    const pickup = document.getElementById('quote-pickup').value;
    const destination = document.getElementById('quote-destination').value;
    const date = document.getElementById('quote-date').value;
    const notes = document.getElementById('quote-notes').value;

    let message = `Hello Khalsa Tours & Travels! I need a quote.\n\n👤 Name: ${name}\n📞 Phone: ${phone}`;

    if (pickup) message += `\n📍 Pickup: ${pickup}`;
    if (destination) message += `\n📍 Destination: ${destination}`;
    if (date) message += `\n📅 Date: ${formatDate(date)}`;
    if (notes) message += `\n📝 Notes: ${notes}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/917903434532?text=${encodedMessage}`, '_blank');
    closeQuotePopup();
  });

  // ===== SET MIN DATE FOR DATE INPUTS =====
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.setAttribute('min', today);
  });

  // ===== ACTIVE NAV LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinksAll.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--gold-400)';
      }
    });
  });

  // ===== PARALLAX EFFECT ON HERO =====
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', () => {
    if (heroBg && window.innerWidth > 768) {
      const scrolled = window.pageYOffset;
      heroBg.style.transform = `scale(${1 + scrolled * 0.0002}) translateY(${scrolled * 0.3}px)`;
    }
  });

});

// ===== GLOBAL FUNCTIONS =====

// WhatsApp booking
function openWhatsApp(service) {
  const message = encodeURIComponent(`Hello Khalsa Tours & Travels, I want to book a ${service}.`);
  window.open(`https://wa.me/917903434532?text=${message}`, '_blank');
}

// Lightbox
function openLightbox(element) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const imgSrc = element.querySelector('img').src;

  lightboxImg.src = imgSrc;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeQuotePopup();
  }
});

// Close lightbox on backdrop click
document.getElementById('lightbox').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) {
    closeLightbox();
  }
});

// FAQ Toggle
function toggleFaq(button) {
  const faqItem = button.parentElement;
  const isActive = faqItem.classList.contains('active');

  // Close all FAQ items
  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('active');
    item.querySelector('.faq-answer').style.maxHeight = '0';
  });

  // Open clicked item if it wasn't active
  if (!isActive) {
    faqItem.classList.add('active');
    const answer = faqItem.querySelector('.faq-answer');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

// Quote Popup
function openQuotePopup() {
  document.getElementById('quotePopup').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuotePopup() {
  document.getElementById('quotePopup').classList.remove('active');
  document.body.style.overflow = '';
}

// Close quote popup on backdrop click
document.getElementById('quotePopup').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) {
    closeQuotePopup();
  }
});

// Format date helper
function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

// ===== PERFORMANCE: Lazy load images with native loading =====
if ('loading' in HTMLImageElement.prototype) {
  // Browser supports native lazy loading
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.decoding = 'async';
  });
}
