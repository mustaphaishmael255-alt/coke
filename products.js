// Products Page JavaScript

// Constants
const validKeys = new Set(['Enter', 'Space']);

// Background color configuration (same as home page)
const backgroundColors = {
  'assets/coke001.png': 'var(--bg-primary-color)',
  'assets/coke002.png': 'var(--bg-secondary-color)',
  'assets/coke003.png': 'var(--bg-tertiary-color)',
}

// Shopping Cart State
let cart = [];

// Product Data
const products = [
  {
    id: 1,
    name: 'Coca-Cola Classic',
    category: 'classic',
    price: 1.99,
    size: '330ml',
    image: 'coke001.png',
    description: 'The original refreshing taste loved worldwide'
  },
  {
    id: 2,
    name: 'Coca-Cola Diet',
    category: 'diet',
    price: 1.99,
    size: '330ml',
    image: 'coke002.png',
    description: 'Great taste without the calories'
  },
  {
    id: 3,
    name: 'Coca-Cola Zero',
    category: 'diet',
    price: 1.99,
    size: '330ml',
    image: 'coke003.png',
    description: 'Real Coca-Cola taste, zero sugar'
  },
  {
    id: 4,
    name: 'Coca-Cola Cherry',
    category: 'flavored',
    price: 2.29,
    size: '330ml',
    image: 'coke001.png',
    description: 'Classic taste with a cherry twist'
  },
  {
    id: 5,
    name: 'Coca-Cola Vanilla',
    category: 'flavored',
    price: 2.29,
    size: '330ml',
    image: 'coke001.png',
    description: 'Smooth vanilla flavor with classic taste'
  },
  {
    id: 6,
    name: 'Coca-Cola Light',
    category: 'classic',
    price: 2.49,
    size: '500ml',
    image: 'coke001.png',
    description: 'Light and refreshing taste'
  }
];

// Main Functions

function filterProducts(category) {
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach((card, index) => {
    const cardCategory = card.getAttribute('data-category');
    
    if (category === 'all' || cardCategory === category) {
      card.classList.remove('hidden');
      // Add staggered animation
      setTimeout(() => {
        card.style.animation = 'fadeInUp 0.6s ease forwards';
      }, index * 100);
    } else {
      card.classList.add('hidden');
    }
  });

  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-category') === category) {
      btn.classList.add('active');
    }
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
  showAddedToCartFeedback(productId);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
}

function updateCart() {
  const cartItems = document.querySelector('.cart-items');
  const cartTotal = document.querySelector('.cart-total span');
  const checkoutBtn = document.querySelector('.checkout-btn');

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    cartTotal.textContent = 'Total: $0.00';
    checkoutBtn.disabled = true;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-details">${item.size} x ${item.quantity}</div>
        </div>
        <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        <button class="remove-from-cart" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    checkoutBtn.disabled = false;
  }
}

function showAddedToCartFeedback(productId) {
  const button = document.querySelector(`[onclick="addToCart(${productId})"]`);
  if (!button) return;

  const originalText = button.textContent;
  button.textContent = 'Added!';
  button.classList.add('added');

  setTimeout(() => {
    button.textContent = originalText;
    button.classList.remove('added');
  }, 2000);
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
  // Filter buttons
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');
      filterProducts(category);
    });

    btn.addEventListener('keydown', (event) => {
      if (isKeyValid(event.code)) {
        event.preventDefault();
        const category = btn.getAttribute('data-category');
        filterProducts(category);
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

  // Product images for background color change
  const productImages = document.querySelectorAll('.product-image img');
  productImages.forEach(img => {
    img.addEventListener('click', changeBackgroundColor);
    img.addEventListener('keydown', (event) => {
      preventDefaultBehavior(event, event.code);
      changeBackgroundColor(event);
    });
    // Make images focusable
    img.setAttribute('tabindex', '0');
  });

  // Initialize cart display
  updateCart();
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

// Make functions globally accessible for inline event handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
