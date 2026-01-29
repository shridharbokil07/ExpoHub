// // Home Page JavaScript Functionality

// document.addEventListener('DOMContentLoaded', function() {
//   // CTA Button click animation
//   initCTAButton();
  
//   // Scroll to section animation
//   initScrollToSection();
// });

// // CTA Button Click Animation
// function initCTAButton() {
//   const ctaButton = document.querySelector('.cta-button');
  
//   if (ctaButton) {
//     ctaButton.addEventListener('click', function(e) {
//       // Add click animation
//       this.style.transform = 'scale(0.95)';
//       setTimeout(() => {
//         this.style.transform = 'scale(1)';
//       }, 100);
//     });
    
//     // Hover effect
//     ctaButton.addEventListener('mouseover', function() {
//       this.style.transform = 'translateY(-2px)';
//       this.style.boxShadow = '0 10px 25px rgba(0, 188, 212, 0.4)';
//     });
    
//     ctaButton.addEventListener('mouseout', function() {
//       this.style.transform = 'translateY(0)';
//       this.style.boxShadow = '0 5px 15px rgba(0, 188, 212, 0.2)';
//     });
//   }
// }

// // Smooth scroll to services section
// function initScrollToSection() {
//   const exploreBtn = document.querySelector('.cta-button');
//   const servicesSection = document.getElementById('services');
  
//   if (exploreBtn && servicesSection) {
//     exploreBtn.addEventListener('click', function(e) {
//       e.preventDefault();
//       servicesSection.scrollIntoView({
//         behavior: 'smooth',
//         block: 'start'
//       });
//     });
//   }
// }

// // Parallax scrolling effect for hero section (optional)
// function initParallaxEffect() {
//   const heroSection = document.querySelector('.hero');
  
//   if (heroSection && window.innerWidth > 768) {
//     window.addEventListener('scroll', function() {
//       const scrollPosition = window.scrollY;
//       heroSection.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
//     });
//   }
// }

// // Counter animation for statistics
// function animateCounters() {
//   const stats = document.querySelectorAll('.stat-card h3');
  
//   stats.forEach(stat => {
//     const targetValue = parseInt(stat.textContent);
//     let currentValue = 0;
    
//     const animate = () => {
//       const increment = Math.ceil(targetValue / 50);
//       if (currentValue < targetValue) {
//         currentValue += increment;
//         stat.textContent = currentValue > targetValue ? targetValue : currentValue;
//         requestAnimationFrame(animate);
//       }
//     };
    
//     // Trigger when stats section is in view
//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting && !stat.animated) {
//           stat.animated = true;
//           animate();
//         }
//       });
//     });
    
//     observer.observe(stat);
//   });
// }

// // Initialize parallax on page load
// window.addEventListener('load', function() {
//   initParallaxEffect();
//   animateCounters();
// });
