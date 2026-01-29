// Global JavaScript for ExportHub Website

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  initMobileMenu();
  
  // Smooth Scrolling
  initSmoothScrolling();
  
  // Navbar Active Link
  updateActiveNavLink();
  
  // Scroll animations
  initScrollAnimations();
});

// Mobile Menu Toggle Functionality
function initMobileMenu() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');
  
  // Create mobile menu button if it doesn't exist
  if (!document.querySelector('.mobile-menu-btn')) {
    const mobileBtn = document.createElement('button');
    mobileBtn.className = 'mobile-menu-btn';
    mobileBtn.innerHTML = '☰';
    mobileBtn.setAttribute('aria-label', 'Toggle menu');
    
    navbar.appendChild(mobileBtn);
    
    mobileBtn.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      mobileBtn.classList.toggle('active');
    });
  }
  
  // Close mobile menu when link is clicked
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.classList.remove('active');
      document.querySelector('.mobile-menu-btn').classList.remove('active');
    });
  });
}

// Smooth Scrolling for anchor links
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Update active navigation link based on current page
function updateActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.style.color = '#00bcd4';
      link.style.fontWeight = 'bold';
    }
  });
}

// Scroll Animation Effects
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Apply animation to cards and sections
  const animElements = document.querySelectorAll(
    '.service-card, .feature, .stat-card, .product-card, .gallery-item, .footer-section'
  );
  
  animElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Utility: Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Utility: Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Handle window resize for responsive behavior
window.addEventListener('resize', debounce(function() {
  const navLinks = document.querySelector('.nav-links');
  if (window.innerWidth > 768) {
    navLinks?.classList.remove('active');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    if (mobileBtn) mobileBtn.classList.remove('active');
  }
}, 250));

// Page Load Analytics (optional)
window.addEventListener('load', function() {
  console.log('ExportHub Website Loaded Successfully');
});
