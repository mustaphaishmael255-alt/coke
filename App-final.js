// Final Working Navigation Script - Clean and Simple
console.log('🚀 Navigation script starting...');

// Image slider data
const imageAlt = {
    'coke001.png': 'Classic Coca-Cola can',
    'coke002.png': 'Diet Coca-Cola can',
    'coke003.png': 'Coca-Cola Zero can',
};

// Background color configuration
const backgroundColors = {
    'coke001.png': 'var(--bg-primary-color)',
    'coke002.png': 'var(--bg-secondary-color)',
    'coke003.png': 'var(--bg-tertiary-color)',
};

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM loaded');
    
    // Wait a bit for everything to be ready
    setTimeout(function() {
        initNavigation();
        initImageSlider();
    }, 100);
});

function initImageSlider() {
    console.log('🖼️ Initializing image slider...');
    
    const thumbnails = document.querySelectorAll('.thumbnails img');
    const mainImages = document.querySelectorAll('.coke');
    
    if (thumbnails.length && mainImages.length) {
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                const imageName = this.getAttribute('src');
                
                // Update main images
                mainImages.forEach(img => {
                    img.setAttribute('src', imageName);
                    img.setAttribute('alt', imageAlt[imageName] || 'Coca-Cola can');
                });
                
                // Update background color
                const wrapper = document.querySelector('.wrapper');
                if (wrapper && backgroundColors[imageName]) {
                    wrapper.style.backgroundColor = backgroundColors[imageName];
                }
                
                console.log('🖼️ Image changed to:', imageName);
            });
        });
        
        console.log('✅ Image slider initialized');
    }
}

function initNavigation() {
    console.log('🔧 Initializing navigation...');
    
    const navLinks = document.querySelectorAll('.navbar a');
    const marker = document.querySelector('.navbar #marker');
    const hamburgerMenu = document.querySelector('.toggleMenu');
    
    console.log('📊 Elements found:', {
        navLinks: navLinks.length,
        marker: !!marker,
        hamburgerMenu: !!hamburgerMenu
    });
    
    if (!navLinks.length) {
        console.error('❌ No navigation links found');
        return;
    }
    
    // Set initial marker position to active link
    const activeLink = document.querySelector('.navbar a.active');
    if (activeLink && marker) {
        const rect = activeLink.getBoundingClientRect();
        const parentRect = activeLink.closest('.header').getBoundingClientRect();
        
        const left = rect.left - parentRect.left;
        const width = rect.width;
        
        marker.style.width = width + 'px';
        marker.style.left = left + 'px';
        
        console.log('✅ Initial marker set:', {
            text: activeLink.textContent,
            left: left,
            width: width
        });
    }
    
    // Add hover effects to all navigation links
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            if (marker) {
                const rect = this.getBoundingClientRect();
                const parentRect = this.closest('.header').getBoundingClientRect();
                
                marker.style.width = rect.width + 'px';
                marker.style.left = (rect.left - parentRect.left) + 'px';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            // Return to active link
            const activeLink = document.querySelector('.navbar a.active');
            if (activeLink && marker) {
                const rect = activeLink.getBoundingClientRect();
                const parentRect = activeLink.closest('.header').getBoundingClientRect();
                
                marker.style.width = rect.width + 'px';
                marker.style.left = (rect.left - parentRect.left) + 'px';
            }
        });
    });
    
    // Add hamburger menu functionality
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', function() {
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                hamburgerMenu.classList.toggle('active');
                navbar.classList.toggle('active');
                
                // Add rotation animation
                hamburgerMenu.classList.add('rotate');
                setTimeout(() => {
                    hamburgerMenu.classList.remove('rotate');
                }, 1000);
                
                console.log('🍔 Menu toggled');
            }
        });
        
        // Add keyboard support for hamburger menu
        hamburgerMenu.addEventListener('keydown', function(e) {
            if (e.code === 'Enter' || e.code === 'Space') {
                e.preventDefault();
                const navbar = document.querySelector('.navbar');
                if (navbar) {
                    hamburgerMenu.classList.toggle('active');
                    navbar.classList.toggle('active');
                }
            }
        });
    }
    
    console.log('✅ Navigation initialized successfully!');
}

// Also try window load as backup
window.addEventListener('load', function() {
    console.log('🔄 Window loaded - backup check');
    
    const navLinks = document.querySelectorAll('.navbar a');
    const marker = document.querySelector('.navbar #marker');
    const activeLink = document.querySelector('.navbar a.active');
    
    if (navLinks.length && marker && activeLink) {
        console.log('✅ All navigation elements confirmed working');
    } else {
        console.error('❌ Navigation elements missing:', {
            navLinks: navLinks.length,
            marker: !!marker,
            activeLink: !!activeLink
        });
    }
});
