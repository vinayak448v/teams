/**
* Template Name: iLanding
* Template URL: https://bootstrapmade.com/ilanding-bootstrap-landing-page-template/
* Updated: Nov 12 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();

// --- CONFIGURATION ---
  const OWNER_WHATSAPP_NUMBER = "919745971333"; // NUMBER
  // ---------------------

  let step = 0;
  let userData = {
    name: "",
    email: "",
    phone: "",
    serviceInterest: ""
  };

  const chatBody = document.getElementById('chatBody');
  const chatWindow = document.getElementById('chatWindow');
  const userInput = document.getElementById('userInput');

  function toggleChat() {
    if (chatWindow.style.display === 'flex') {
      chatWindow.style.display = 'none';
    } else {
      chatWindow.style.display = 'flex';
      if (chatBody.innerHTML.trim() === "") {
        initChat();
      }
    }
  }

  function appendMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender === 'bot' ? 'bot-message' : 'user-message');
    div.innerHTML = text; 
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function initChat() {
    appendMessage("Hello! 👋 Welcome to Teams Aboard.", 'bot');
    setTimeout(() => {
      appendMessage("I can help connect you with our expert counselors. First, what is your <b>Name</b>?", 'bot');
    }, 600);
    step = 1;
  }

  function handleEnter(e) {
    if (e.key === 'Enter') processInput();
  }

  // --- VALIDATION FUNCTIONS ---
  function isValidPhone(phone) {
    // Allows numbers, spaces, +, and dashes. Must be at least 10 characters.
    const phoneRegex = /^[+\d\s-]{10,}$/; 
    return phoneRegex.test(phone);
  }

  function isValidEmail(email) {
    // Basic check: must have letters, an @ symbol, and a dot
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  // ---------------------------

  function processInput(textOverride = null) {
    const text = textOverride || userInput.value.trim();
    if (!text) return;

    // Show user message
    appendMessage(text, 'user');
    userInput.value = '';

    // Logic Flow with Validation
    setTimeout(() => {
      switch(step) {
        case 1: // Name Validation
          if (text.length < 3) {
             appendMessage("Please enter a valid name.", 'bot');
             return; // Stop here, don't move to next step
          }
          userData.name = text;
          appendMessage(`Nice to meet you, ${userData.name}. What is your <b>Phone Number</b>?`, 'bot');
          step = 2;
          break;

        case 2: // Phone Validation
          if (!isValidPhone(text)) {
             appendMessage("That doesn't look like a valid phone number. Please enter at least 10 digits.", 'bot');
             return; // Stop here, ask again
          }
          userData.phone = text;
          appendMessage("Got it. And your <b>Email Address</b>?", 'bot');
          step = 3;
          break;

        case 3: // Email Validation
          if (!isValidEmail(text)) {
             appendMessage("Please enter a valid email address (e.g., name@gmail.com).", 'bot');
             return; // Stop here, ask again
          }
          userData.email = text;
          askService();
          break;

        case 4: 
          userData.serviceInterest = text;
          finishChat();
          break;
      }
    }, 500);
  }

  function askService() {
    step = 4;
    const options = `
      What do you need help with?
      <button class="option-btn" onclick="selectService('Career Counseling')">Career Counseling</button>
      <button class="option-btn" onclick="selectService('University Admissions')">University Admissions</button>
      <button class="option-btn" onclick="selectService('Visa Assistance')">Visa Assistance</button>
      <button class="option-btn" onclick="selectService('Test Preparation')">Test Preparation</button>
      <button class="option-btn" onclick="selectService('Scholarship Help')">Scholarship Help</button>
    `;
    appendMessage(options, 'bot');
  }

  function selectService(service) {
    userData.serviceInterest = service;
    finishChat();
  }

function finishChat() {
    // Create the message text first so we can use it in the link
    const text = `*New Inquiry via Website* %0A%0A` +
                 `👤 *Name:* ${userData.name} %0A` +
                 `📞 *Phone:* ${userData.phone} %0A` +
                 `📧 *Email:* ${userData.email} %0A` +
                 `🛠 *Service:* ${userData.serviceInterest}`;
                 
    const url = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${text}`;

    // Show a clickable link in the chat just in case the popup is blocked
    appendMessage(`Thank you! <br><br> <a href="${url}" target="_blank" style="color:#0d6efd;font-weight:bold;text-decoration:underline;">Click here to send your details on WhatsApp</a>`, 'bot');
    
    // Also try to open it automatically
    setTimeout(() => {
      window.open(url, '_blank');
    }, 1500);
  }

  function connectToWhatsApp() {
    // 3. Construct the message using the data we collected
    // %0A creates a new line in WhatsApp
    const text = `*New Inquiry via Website* %0A%0A` +
                 `👤 *Name:* ${userData.name} %0A` +
                 `📞 *Phone:* ${userData.phone} %0A` +
                 `📧 *Email:* ${userData.email} %0A` +
                 `🛠 *Service:* ${userData.serviceInterest}`;
    
    // 4. Create the WhatsApp link with your number and the text
    const url = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${text}`;
    
    // 5. Open WhatsApp in a new tab
    window.open(url, '_blank');
  }