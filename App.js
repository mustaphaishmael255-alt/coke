//Constants Config
const imageAlt = {
  'coke001.png': 'Classic Coca-Cola can',
  'coke002.png': 'Diet Coca-Cola can',
  'coke003.png': 'Coca-Cola Zero can',
}

const backgroundColors = {
  'coke001.png': 'var(--bg-primary-color)',
  'coke002.png': 'var(--bg-secondary-color)',
  'coke003.png': 'var(--bg-tertiary-color)',
}

const validKeys = new Set;
validKeys.add('Enter');
validKeys.add('Space');

//Mains Functions

function imageSlider(e) {
  if(e.type !== 'click' && !isKeyValid(e.code)) {
    return false;
  }

  const thumbnailImageName = e.target.getAttribute('src');
  const images = document.getElementsByClassName('coke');

  for(let i = 0; i < images.length; i ++) {
    images[i].setAttribute('src', thumbnailImageName);
    images[i].setAttribute('alt', imageAlt[thumbnailImageName]);
  }

  if(e.type === 'click') {
    e.target.blur();
  } 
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

function setPositionNavMarker(e) {
  const marker = document.querySelector('.navbar #marker');
  const elementOffsetWidth = e.target.offsetWidth;
  const elementOffsetLeft = e.target.offsetLeft;

  marker.style.width = elementOffsetWidth + 'px';
  marker.style.left = elementOffsetLeft + 'px';

  if(e.type === 'mouseenter') {
    document.activeElement.blur();
  }
}

function setInitialMarkerPosition() {
  const activeLink = document.querySelector('.navbar a.active');
  if (activeLink) {
    const marker = document.querySelector('.navbar #marker');
    const elementOffsetWidth = activeLink.offsetWidth;
    const elementOffsetLeft = activeLink.offsetLeft;

    marker.style.width = elementOffsetWidth + 'px';
    marker.style.left = elementOffsetLeft + 'px';
  }
}

function toggleMenu(e) {
  if(e.type !== 'click' && !isKeyValid(e.code)) {
    return false;
  }

  const hamburgerMenu = document.querySelector('.toggleMenu');
  const navigation = document.querySelector('.navbar')

  hamburgerMenu.classList.toggle('active');
  navigation.classList.toggle('active');
  
  hamburgerMenu.classList.add('rotate');

  setTimeout(() => {
    hamburgerMenu.classList.remove('rotate');
  }, 1000)

  e.target.blur();
}

//Helpers

function isKeyValid(key) {
  return validKeys.has(key);
}

function preventDefaultBehavior(event, key) {
  const nodeName = event.target.nodeName;
  
  if(nodeName === "A" && key === "Space") {
    event.preventDefault();
  }
  else if(nodeName !== "BUTTON" && key === "Space") {
    event.preventDefault();
  }
  else if(nodeName !== "BUTTON" && key === "Enter") {
    event.preventDefault();
  }

  return;
}

function addEventListeners() {
  const hamburgerMenu = document.querySelector('.toggleMenu');
  const navLinks = document.querySelectorAll('.navbar a')
  const thumbnails = document.querySelectorAll('.thumbnails img');

  // Set initial marker position after DOM is ready
  setTimeout(() => {
    setInitialMarkerPosition();
  }, 100);

  hamburgerMenu.addEventListener('click', toggleMenu);
  hamburgerMenu.addEventListener('keydown', (event) => {
    preventDefaultBehavior(event, event.code);
    toggleMenu(event);
  });

  for(let i = 0; i < navLinks.length; i++) {
    const navLink = navLinks[i];
    navLink.addEventListener('focus', setPositionNavMarker);
    navLink.addEventListener('mouseenter', setPositionNavMarker);
  }

  for(let i = 0; i < thumbnails.length; i ++) {
    const thumbnail = thumbnails[i];
    thumbnail.addEventListener('click', imageSlider);
    thumbnail.addEventListener('click', changeBackgroundColor);

    thumbnail.addEventListener('keydown', (event) => {
      preventDefaultBehavior(event, event.code);
      imageSlider(event);
    });
    thumbnail.addEventListener('keydown', (event) => {
      preventDefaultBehavior(event, event.code);
      changeBackgroundColor(event);
    });
  }
}

//Initialize App

addEventListeners();
