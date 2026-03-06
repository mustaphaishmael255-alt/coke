// Simplified Navigation Script
console.log('App-simple.js loaded');

document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM Content Loaded');
  
  function setInitialMarkerPosition() {
    console.log('Setting initial marker position');
    
    const activeLink = document.querySelector('.navbar a.active');
    const marker = document.querySelector('.navbar #marker');
    
    console.log('Active link found:', activeLink);
    console.log('Marker found:', marker);
    
    if (activeLink && marker) {
      const elementOffsetWidth = activeLink.offsetWidth;
      const elementOffsetLeft = activeLink.offsetLeft;

      console.log('Setting marker:', {
        width: elementOffsetWidth,
        left: elementOffsetLeft
      });

      marker.style.width = elementOffsetWidth + 'px';
      marker.style.left = elementOffsetLeft + 'px';
      
      console.log('Marker position set successfully');
    } else {
      console.error('Missing elements:', {
        activeLink: !!activeLink,
        marker: !!marker
      });
    }
  }

  function setPositionNavMarker(e) {
    console.log('Setting marker on event');
    
    const marker = document.querySelector('.navbar #marker');
    if (!marker) {
      console.error('Marker not found');
      return;
    }

    const elementOffsetWidth = e.target.offsetWidth;
    const elementOffsetLeft = e.target.offsetLeft;

    marker.style.width = elementOffsetWidth + 'px';
    marker.style.left = elementOffsetLeft + 'px';

    console.log('Marker moved to:', e.target.textContent);
  }

  function addEventListeners() {
    console.log('Adding event listeners');
    
    const navLinks = document.querySelectorAll('.navbar a');
    console.log('Found nav links:', navLinks.length);

    // Set initial marker position
    setTimeout(setInitialMarkerPosition, 200);

    // Add hover and focus events
    navLinks.forEach((navLink, index) => {
      console.log(`Adding events to link ${index}: ${navLink.textContent}`);
      
      navLink.addEventListener('mouseenter', setPositionNavMarker);
      navLink.addEventListener('focus', setPositionNavMarker);
      
      navLink.addEventListener('click', function(e) {
        console.log('Navigation link clicked:', this.href);
        // Don't prevent default - let navigation work
      });
    });

    console.log('Event listeners added successfully');
  }

  // Initialize
  addEventListeners();
  
  console.log('App-simple.js initialization complete');
});
