// Wait for the page to load before running anything
document.addEventListener('DOMContentLoaded', () => {

  // Dark/light mode - remember the choice for the next visit
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const storedTheme = localStorage.getItem('jain_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const currentTheme = storedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcons(currentTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('jain_theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });

  // Swap the moon and sun icon on the theme button
  function updateThemeIcons(theme) {
    themeToggleBtns.forEach(btn => {
      btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
      btn.setAttribute('title', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    });
  }

  // Mobile menu open and close
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = navMenu.classList.toggle('active');
      mobileToggle.innerHTML = isExpanded ? '✕' : '☰';
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileToggle.innerHTML = '☰';
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Hero carousel on the home page
  const carouselTrack = document.querySelector('.carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.querySelector('.carousel-btn-prev');
  const nextBtn = document.querySelector('.carousel-btn-next');
  const indicators = document.querySelectorAll('.indicator-dot');
  let currentSlideIndex = 0;
  let carouselInterval = null;

  if (carouselTrack && slides.length > 0) {
    const totalSlides = slides.length;

    // Move to a slide, wrapping around at both ends
    function goToSlide(index) {
      if (index < 0) {
        currentSlideIndex = totalSlides - 1;
      } else if (index >= totalSlides) {
        currentSlideIndex = 0;
      } else {
        currentSlideIndex = index;
      }

      carouselTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;

      slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === currentSlideIndex);
        slide.setAttribute('aria-hidden', idx === currentSlideIndex ? 'false' : 'true');
      });

      indicators.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlideIndex);
      });
    }

    function nextSlide() {
      goToSlide(currentSlideIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentSlideIndex - 1);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });

    indicators.forEach((dot) => {
      dot.addEventListener('click', () => {
        const targetIndex = parseInt(dot.getAttribute('data-slide') || '0', 10);
        goToSlide(targetIndex);
        resetAutoplay();
      });
    });

    // Change slide every 5 seconds, pause while hovering
    function startAutoplay() {
      carouselInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
      if (carouselInterval) clearInterval(carouselInterval);
      startAutoplay();
    }

    startAutoplay();

    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', () => clearInterval(carouselInterval));
      carouselContainer.addEventListener('mouseleave', startAutoplay);
    }
  }

  // Filter buttons on the Events and Gallery pages
  const filterButtons = document.querySelectorAll('.filter-btn');
  const filterableItems = document.querySelectorAll('[data-category]');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedFilter = btn.getAttribute('data-filter') || 'all';

      filterableItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (selectedFilter === 'all' || itemCategory === selectedFilter) {
          item.style.display = '';
          item.classList.add('fade-in');
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Gallery lightbox - click a photo to see it bigger
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.querySelector('.modal-backdrop');
  const modalImg = document.querySelector('.modal-img');
  const modalTitle = document.querySelector('.modal-caption-title');
  const modalDesc = document.querySelector('.modal-caption-desc');
  const modalClose = document.querySelector('.modal-close');

  if (modal && galleryItems.length > 0) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('.gallery-title')?.textContent || 'Gallery Image';
        const desc = item.querySelector('.gallery-category')?.textContent || 'Jain Online Event';

        if (img && modalImg) {
          modalImg.src = img.src;
          modalImg.alt = title;
        }
        if (modalTitle) modalTitle.textContent = title;
        if (modalDesc) modalDesc.textContent = desc;

        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    // Close the lightbox with the button, backdrop click or Esc key
    const closeModal = () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    };

    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  // Contact form handling
  const contactForm = document.getElementById('contactForm');
  const formSuccessAlert = document.getElementById('formSuccessAlert');

  // If the link has ?event= in it, pre-select that event in the form
  const urlParams = new URLSearchParams(window.location.search);
  const eventParam = urlParams.get('event');
  const interestSelect = document.getElementById('interestSelect');
  if (interestSelect && eventParam) {
    const paramLower = eventParam.toLowerCase();
    Array.from(interestSelect.options).forEach(opt => {
      if (opt.value.toLowerCase().includes(paramLower)) {
        interestSelect.value = opt.value;
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('fullName')?.value.trim();
      const email = document.getElementById('emailAddress')?.value.trim();
      const phone = document.getElementById('phoneNum')?.value.trim();
      const program = document.getElementById('interestSelect')?.value;

      if (!name || !email || !phone || !program) {
        alert('Please fill out all required fields marked with *');
        return;
      }

      // Basic email check before accepting the form
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Phone number should be exactly 10 digits
      const phoneDigits = phone.replace(/[\s-]/g, '');
      if (!/^\d{10}$/.test(phoneDigits)) {
        alert('Please enter a valid 10-digit phone number.');
        return;
      }

      if (formSuccessAlert) {
        formSuccessAlert.style.display = 'block';
        formSuccessAlert.innerHTML = `
          <strong>✓ Thank you, ${name}!</strong><br>
          Your inquiry for <em>${program}</em> has been recorded. Our Admissions and Event Desk will contact you within 24 hours at <strong>${email}</strong>.
        `;
        contactForm.reset();

        formSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  // Newsletter form in the footer
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      if (input && input.value) {
        alert(`Thank you for subscribing with ${input.value}! You will receive event updates and deadline alerts.`);
        form.reset();
      }
    });
  });
});
