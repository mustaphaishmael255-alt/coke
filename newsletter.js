// Newsletter Page JavaScript

// Constants
const validKeys = new Set(['Enter', 'Space']);

// Background color configuration (same as home page)
const backgroundColors = {
  'assets/coke001.png': 'var(--bg-primary-color)',
  'assets/coke002.png': 'var(--bg-secondary-color)',
  'assets/coke003.png': 'var(--bg-tertiary-color)',
}

// Newsletter subscription state
let subscribers = [];

// Main Functions

function handleNewsletterSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const subscriber = {
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    birthdate: formData.get('birthdate'),
    terms: formData.get('terms') === 'on',
    subscribedAt: new Date().toISOString()
  };

  // Validate email
  if (!validateEmail(subscriber.email)) {
    showError('Please enter a valid email address');
    return;
  }

  // Check if already subscribed
  if (isAlreadySubscribed(subscriber.email)) {
    showError('This email is already subscribed to our newsletter');
    return;
  }

  // Add subscriber
  subscribers.push(subscriber);
  
  // Show success message
  showSuccessMessage(`Welcome ${subscriber.firstName}! You've successfully subscribed to our newsletter.`);
  
  // Reset form
  e.target.reset();
  
  // Log for demo purposes
  console.log('New subscriber:', subscriber);
  console.log('All subscribers:', subscribers);
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isAlreadySubscribed(email) {
  return subscribers.some(sub => sub.email === email);
}

function showSuccessMessage(message) {
  // Remove existing messages
  removeMessages();
  
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message show';
  successDiv.textContent = message;
  
  const form = document.getElementById('newsletterForm');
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
  
  const form = document.getElementById('newsletterForm');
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

function changeBackgroundColor(e) {
  if(e.type !== 'click' && !isKeyValid(e.code)) {
    return false;
  }

  const thumbnailImageName = e.target.getAttribute('src');
  const pageWrapper = document.querySelector('.wrapper');

  pageWrapper.style.backgroundColor = backgroundColors[thumbnailImageName];

  if(e.type === 'click') {
    e.target.blur();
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

function addEventListeners() {
  // Newsletter form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
  }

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

  // Form image for background color change
  const formImage = document.querySelector('.form-image img');
  if (formImage) {
    formImage.addEventListener('click', changeBackgroundColor);
    formImage.addEventListener('keydown', (event) => {
      preventDefaultBehavior(event, event.code);
      changeBackgroundColor(event);
    });
    // Make image focusable
    formImage.setAttribute('tabindex', '0');
  }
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
