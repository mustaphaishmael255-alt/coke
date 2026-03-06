// Contact Page JavaScript

// Constants
const validKeys = new Set(['Enter', 'Space']);

// Contact form submissions
let contactSubmissions = [];

// Main Functions

function handleContactSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const submission = {
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    subject: formData.get('subject'),
    message: formData.get('message'),
    consent: formData.get('consent') === 'on',
    submittedAt: new Date().toISOString()
  };

  // Validate form
  if (!validateContactForm(submission)) {
    return;
  }

  // Add submission
  contactSubmissions.push(submission);
  
  // Show success message
  showSuccessMessage(`Thank you ${submission.firstName}! Your message has been sent successfully. We'll respond within 24 hours.`);
  
  // Reset form
  e.target.reset();
  
  // Log for demo purposes
  console.log('New contact submission:', submission);
  console.log('All submissions:', contactSubmissions);
}

function validateContactForm(submission) {
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(submission.email)) {
    showError('Please enter a valid email address');
    return false;
  }

  // Validate message length
  if (submission.message.length < 10) {
    showError('Please enter a message with at least 10 characters');
    return false;
  }

  // Validate consent
  if (!submission.consent) {
    showError('Please agree to be contacted regarding your inquiry');
    return false;
  }

  return true;
}

function showSuccessMessage(message) {
  // Remove existing messages
  removeMessages();
  
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message show';
  successDiv.textContent = message;
  
  const form = document.getElementById('contactForm');
  form.parentNode.appendChild(successDiv);
  
  // Auto-hide after 5 seconds
  setTimeout(() => {
    successDiv.remove();
  }, 5000);
}

function showError(message) {
  // Remove existing messages
  removeMessages();
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message show';
  errorDiv.textContent = message;
  
  const form = document.getElementById('contactForm');
  form.parentNode.appendChild(errorDiv);
  
  // Auto-hide after 5 seconds
  setTimeout(() => {
    errorDiv.remove();
  }, 5000);
}

function removeMessages() {
  const messages = document.querySelectorAll('.success-message, .error-message');
  messages.forEach(msg => msg.remove());
}

function toggleFAQ(item) {
  const wasActive = item.classList.contains('active');
  
  // Close all FAQ items
  document.querySelectorAll('.faq-item').forEach(faqItem => {
    faqItem.classList.remove('active');
  });
  
  // Open clicked item if it wasn't active
  if (!wasActive) {
    item.classList.add('active');
  }
}

function toggleMenu(e) {
  if (e.type !== 'click' && !isKeyValid(e.code)) {
    return false;
  }

  const hamburgerMenu = document.querySelector('.toggleMenu');
  const navigation = document.querySelector('.navbar');

  hamburgerMenu.classList.toggle('active');
  navigation.classList.toggle('active');
  
  hamburgerMenu.classList.add('rotate');

  setTimeout(() => {
    hamburgerMenu.classList.remove('rotate');
  }, 1000);

  toggleAnchorMenuEvent();
  e.target.blur();
}

function setPositionNavMarker(e) {
  const marker = document.querySelector('.navbar #marker');
  const elementOffsetWidth = e.target.offsetWidth;
  const elementOffsetLeft = e.target.offsetLeft;

  marker.style.width = elementOffsetWidth + 'px';
  marker.style.left = elementOffsetLeft + 'px';

  if (e.type === 'mouseenter') {
    document.activeElement.blur();
  }
}

// Helper Functions

function isKeyValid(key) {
  return validKeys.has(key);
}

function preventDefaultBehavior(event, key) {
  const nodeName = event.target.nodeName;
  
  if (nodeName === "A" && key === "Space") {
    event.preventDefault();
  }
  else if (nodeName !== "BUTTON" && key === "Space") {
    event.preventDefault();
  }
  else if (nodeName !== "BUTTON" && key === "Enter") {
    event.preventDefault();
  }

  return;
}

function toggleAnchorMenuEvent() {
  const hamburgerMenu = document.querySelector('.toggleMenu');
  const navLinks = document.querySelectorAll('.navbar a');

  const isMenuToggled = hamburgerMenu.classList.contains('toggleMenu');

  for (let i = 0; i < navLinks.length; i++) {
    const navLink = navLinks[i];

    if (isMenuToggled) {
      navLink.addEventListener('click', toggleMenu);
      navLink.addEventListener('keydown', (event) => {
        preventDefaultBehavior(event, event.code);
        toggleMenu(event);
      });
    } 
    else {
      navLink.removeEventListener('click', toggleMenu);
      navLink.removeEventListener('keydown', (event) => {
        preventDefaultBehavior(event, event.code);
        toggleMenu(event);
      });
    }
  }

  return;
}

function addEventListeners() {
  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }

  // FAQ items
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      toggleFAQ(faqItem);
    });

    question.addEventListener('keydown', (event) => {
      if (isKeyValid(event.code)) {
        event.preventDefault();
        const faqItem = question.parentElement;
        toggleFAQ(faqItem);
      }
    });
  });

  // Hamburger menu
  const hamburgerMenu = document.querySelector('.toggleMenu');
  hamburgerMenu.addEventListener('click', toggleMenu);
  hamburgerMenu.addEventListener('keydown', (event) => {
    preventDefaultBehavior(event, event.code);
    toggleMenu(event);
  });

  // Navigation marker
  const navLinks = document.querySelectorAll('.navbar a');
  navLinks.forEach(link => {
    link.addEventListener('focus', setPositionNavMarker);
    link.addEventListener('mouseenter', setPositionNavMarker);
  });
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  addEventListeners();
  
  // Set initial marker position on active link
  const activeLink = document.querySelector('.navbar a.active');
  if (activeLink) {
    const marker = document.querySelector('.navbar #marker');
    marker.style.width = activeLink.offsetWidth + 'px';
    marker.style.left = activeLink.offsetLeft + 'px';
  }
});
