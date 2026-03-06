// Working Navigation Script - Simplified and Reliable
console.log('Navigation script loading...');

// Wait for DOM to be fully loaded
window.addEventListener('load', function() {
    console.log('Page fully loaded');
    
    // Function to set marker position
    function setMarkerPosition(targetLink) {
        const marker = document.querySelector('.navbar #marker');
        if (!marker) {
            console.error('Marker element not found');
            return;
        }
        
        if (!targetLink) {
            console.error('Target link not found');
            return;
        }
        
        // Get position and width
        const linkRect = targetLink.getBoundingClientRect();
        const navRect = targetLink.closest('.navbar').getBoundingClientRect();
        
        // Calculate relative position
        const left = linkRect.left - navRect.left;
        const width = linkRect.width;
        
        // Apply styles
        marker.style.width = width + 'px';
        marker.style.left = left + 'px';
        
        console.log('Marker positioned:', { left, width, text: targetLink.textContent });
    }
    
    // Hamburger menu functionality
    function toggleMenu() {
        const hamburgerMenu = document.querySelector('.toggleMenu');
        const navigation = document.querySelector('.navbar');
        
        if (hamburgerMenu && navigation) {
            hamburgerMenu.classList.toggle('active');
            navigation.classList.toggle('active');
            
            // Add rotation animation
            hamburgerMenu.classList.add('rotate');
            setTimeout(() => {
                hamburgerMenu.classList.remove('rotate');
            }, 1000);
            
            console.log('Menu toggled');
        }
    }
    
    // Initialize navigation
    function initNavigation() {
        console.log('Initializing navigation...');
        
        // Find all navigation links
        const navLinks = document.querySelectorAll('.navbar a');
        console.log('Found navigation links:', navLinks.length);
        
        if (navLinks.length === 0) {
            console.error('No navigation links found');
            return;
        }
        
        // Set initial position to active link
        const activeLink = document.querySelector('.navbar a.active');
        if (activeLink) {
            setTimeout(() => setMarkerPosition(activeLink), 100);
            console.log('Active link found:', activeLink.textContent);
        } else {
            console.warn('No active link found, using first link');
            setTimeout(() => setMarkerPosition(navLinks[0]), 100);
        }
        
        // Add hover events
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                setMarkerPosition(this);
            });
            
            link.addEventListener('mouseleave', function() {
                // Return to active link
                const activeLink = document.querySelector('.navbar a.active');
                if (activeLink) {
                    setMarkerPosition(activeLink);
                }
            });
            
            // Add click event for navigation
            link.addEventListener('click', function(e) {
                console.log('Navigation clicked:', this.href);
                // Let the default navigation happen
            });
        });
        
        // Add hamburger menu events
        const hamburgerMenu = document.querySelector('.toggleMenu');
        if (hamburgerMenu) {
            hamburgerMenu.addEventListener('click', toggleMenu);
            hamburgerMenu.addEventListener('keydown', function(e) {
                if (e.code === 'Enter' || e.code === 'Space') {
                    e.preventDefault();
                    toggleMenu();
                }
            });
            console.log('Hamburger menu events added');
        }
        
        console.log('Navigation initialized successfully');
    }
    
    // Start initialization
    initNavigation();
});

// Also try DOMContentLoaded as backup
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - backup initialization');
    
    // Quick check if elements exist
    const marker = document.querySelector('.navbar #marker');
    const activeLink = document.querySelector('.navbar a.active');
    const hamburgerMenu = document.querySelector('.toggleMenu');
    
    console.log('Quick check:', {
        marker: !!marker,
        activeLink: !!activeLink,
        activeLinkText: activeLink ? activeLink.textContent : 'none',
        hamburgerMenu: !!hamburgerMenu
    });
});
