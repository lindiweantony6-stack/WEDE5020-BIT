/* ============================================================
   Lindi's Sweet Bakes — Main JavaScript
   Student: Lindiwe Mthethwa | ST10129141
   Module: WEDE5020
   ============================================================ */

/* -------------------------------------------------------
   1. MOBILE NAVIGATION TOGGLE
------------------------------------------------------- */
(function () {
  const burger = document.querySelector('.nav__burger');
  const navLinks = document.querySelector('.nav__links');

  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      /* Toggle 'open' class on both burger and nav menu */
      burger.classList.toggle('open');
      navLinks.classList.toggle('open');

      /* Update aria-expanded for accessibility */
      const isOpen = navLinks.classList.contains('open');
      burger.setAttribute('aria-expanded', isOpen);
    });

    /* Close menu when a link is clicked (mobile UX) */
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
        burger.setAttribute('aria-expanded', false);
      });
    });
  }
})();


/* -------------------------------------------------------
   2. ACTIVE NAV LINK HIGHLIGHTING
   Marks the current page's nav link as active
------------------------------------------------------- */
(function () {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav__links a');

  navLinks.forEach(function (link) {
    const linkHref = link.getAttribute('href');
    /* Match current page filename to href */
    if (linkHref === currentPath) {
      link.classList.add('active');
    }
  });
})();


/* -------------------------------------------------------
   3. PRODUCT FILTER (products.html only)
   Filters product cards by category using data-category attribute
------------------------------------------------------- */
(function () {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (filterButtons.length === 0) return; /* Exit if not on products page */

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      /* Remove active state from all buttons */
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      /* Set clicked button as active */
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-filter');

      productCards.forEach(function (card) {
        const cardCategory = card.getAttribute('data-category');

        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          /* Show matching card with fade-in effect */
          card.style.display = 'block';
          card.style.opacity = '0';
          /* Small timeout to allow display:block to render before animating */
          setTimeout(function () {
            card.style.transition = 'opacity 0.3s ease';
            card.style.opacity = '1';
          }, 10);
        } else {
          /* Hide non-matching card */
          card.style.display = 'none';
        }
      });
    });
  });
})();


/* -------------------------------------------------------
   4. ENQUIRY FORM VALIDATION (enquiry.html)
   Validates required fields before submission
------------------------------------------------------- */
(function () {
  const enquiryForm = document.getElementById('enquiry-form');
  if (!enquiryForm) return; /* Exit if not on enquiry page */

  enquiryForm.addEventListener('submit', function (e) {
    e.preventDefault(); /* Prevent default browser form submission */

    let isValid = true;

    /* --- Helper: show error for a field --- */
    function showError(field, message) {
      field.classList.add('error');
      const errEl = field.parentElement.querySelector('.form-error-msg');
      if (errEl) {
        errEl.textContent = message;
        errEl.style.display = 'block';
      }
    }

    /* --- Helper: clear error for a field --- */
    function clearError(field) {
      field.classList.remove('error');
      const errEl = field.parentElement.querySelector('.form-error-msg');
      if (errEl) errEl.style.display = 'none';
    }

    /* --- Retrieve required fields --- */
    const fullName    = document.getElementById('full-name');
    const email       = document.getElementById('email');
    const productType = document.getElementById('product-type');
    const quantity    = document.getElementById('quantity');
    const eventDate   = document.getElementById('event-date');

    /* Clear all previous errors */
    [fullName, email, productType, quantity, eventDate].forEach(clearError);

    /* --- Validate: Full Name --- */
    if (!fullName.value.trim()) {
      showError(fullName, 'Please enter your full name.');
      isValid = false;
    }

    /* --- Validate: Email (basic format check) --- */
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      showError(email, 'Please enter your email address.');
      isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      showError(email, 'Please enter a valid email address.');
      isValid = false;
    }

    /* --- Validate: Product Type --- */
    if (!productType.value) {
      showError(productType, 'Please select a product type.');
      isValid = false;
    }

    /* --- Validate: Quantity (must be a positive number) --- */
    if (!quantity.value || parseInt(quantity.value) < 1) {
      showError(quantity, 'Please enter a valid quantity (minimum 1).');
      isValid = false;
    }

    /* --- Validate: Event / Collection Date --- */
    if (!eventDate.value) {
      showError(eventDate, 'Please select an event or collection date.');
      isValid = false;
    } else {
      /* Check that date is not in the past */
      const selectedDate = new Date(eventDate.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        showError(eventDate, 'Please select a future date.');
        isValid = false;
      }
    }

    /* --- If all valid: show success message and reset form --- */
    if (isValid) {
      const successMsg = document.getElementById('form-success');
      if (successMsg) {
        successMsg.style.display = 'block';
        /* Scroll to success message */
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      enquiryForm.reset();

      /* Hide success message after 6 seconds */
      setTimeout(function () {
        if (successMsg) successMsg.style.display = 'none';
      }, 6000);
    }
  });

  /* Clear individual field errors on input */
  enquiryForm.querySelectorAll('input, select, textarea').forEach(function (field) {
    field.addEventListener('input', function () {
      field.classList.remove('error');
      const errEl = field.parentElement.querySelector('.form-error-msg');
      if (errEl) errEl.style.display = 'none';
    });
  });
})();


/* -------------------------------------------------------
   5. CONTACT FORM VALIDATION (contact.html)
   Validates the general contact form
------------------------------------------------------- */
(function () {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return; /* Exit if not on contact page */

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    let isValid = true;

    function showError(field, message) {
      field.classList.add('error');
      const errEl = field.parentElement.querySelector('.form-error-msg');
      if (errEl) {
        errEl.textContent = message;
        errEl.style.display = 'block';
      }
    }

    function clearError(field) {
      field.classList.remove('error');
      const errEl = field.parentElement.querySelector('.form-error-msg');
      if (errEl) errEl.style.display = 'none';
    }

    const contactName    = document.getElementById('contact-name');
    const contactEmail   = document.getElementById('contact-email');
    const contactSubject = document.getElementById('contact-subject');
    const contactMessage = document.getElementById('contact-message');

    [contactName, contactEmail, contactSubject, contactMessage].forEach(clearError);

    /* Name validation */
    if (!contactName.value.trim()) {
      showError(contactName, 'Please enter your name.');
      isValid = false;
    }

    /* Email validation */
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!contactEmail.value.trim()) {
      showError(contactEmail, 'Please enter your email address.');
      isValid = false;
    } else if (!emailRegex.test(contactEmail.value.trim())) {
      showError(contactEmail, 'Please enter a valid email address.');
      isValid = false;
    }

    /* Subject validation */
    if (!contactSubject.value.trim()) {
      showError(contactSubject, 'Please enter a subject.');
      isValid = false;
    }

    /* Message validation */
    if (!contactMessage.value.trim()) {
      showError(contactMessage, 'Please enter your message.');
      isValid = false;
    }

    if (isValid) {
      const successMsg = document.getElementById('contact-success');
      if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      contactForm.reset();

      setTimeout(function () {
        if (successMsg) successMsg.style.display = 'none';
      }, 6000);
    }
  });

  /* Clear errors on input */
  contactForm.querySelectorAll('input, select, textarea').forEach(function (field) {
    field.addEventListener('input', function () {
      field.classList.remove('error');
      const errEl = field.parentElement.querySelector('.form-error-msg');
      if (errEl) errEl.style.display = 'none';
    });
  });
})();
