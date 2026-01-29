// Gallery Page JavaScript - Lightbox Functionality

document.addEventListener('DOMContentLoaded', function() {
  initGalleryLightbox();
  initGalleryFilters();
});

// Initialize Gallery Lightbox
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  // Create lightbox HTML
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.innerHTML = `
    <div class="lightbox-content">
      <button class="lightbox-close">&times;</button>
      <button class="lightbox-prev">&#10094;</button>
      <img src="" alt="" id="lightbox-image">
      <p id="lightbox-caption"></p>
      <button class="lightbox-next">&#10095;</button>
    </div>
  `;
  document.body.appendChild(lightbox);
  
  // Add lightbox CSS
  const style = document.createElement('style');
  style.textContent = `
    #lightbox {
      display: none;
      position: fixed;
      z-index: 1000;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.9);
      animation: fadeIn 0.3s ease;
    }
    
    #lightbox.active {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    .lightbox-content {
      position: relative;
      max-width: 90%;
      max-height: 90vh;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: slideIn 0.3s ease;
    }
    
    @keyframes slideIn {
      from {
        transform: scale(0.8);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }
    
    #lightbox-image {
      max-width: 100%;
      max-height: 80vh;
      border-radius: 8px;
      box-shadow: 0 0 30px rgba(255, 255, 255, 0.2);
    }
    
    #lightbox-caption {
      position: absolute;
      bottom: -40px;
      color: white;
      font-size: 18px;
      text-align: center;
      width: 100%;
      font-family: Poppins, sans-serif;
    }
    
    .lightbox-close,
    .lightbox-prev,
    .lightbox-next {
      position: absolute;
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border: none;
      font-size: 30px;
      padding: 10px 15px;
      cursor: pointer;
      border-radius: 5px;
      transition: background 0.3s ease;
      z-index: 1001;
    }
    
    .lightbox-close:hover,
    .lightbox-prev:hover,
    .lightbox-next:hover {
      background: rgba(255, 255, 255, 0.4);
    }
    
    .lightbox-close {
      top: 20px;
      right: 30px;
    }
    
    .lightbox-prev {
      left: 20px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 24px;
    }
    
    .lightbox-next {
      right: 20px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 24px;
    }
    
    @media (max-width: 768px) {
      .lightbox-prev, .lightbox-next {
        font-size: 20px;
        padding: 8px 12px;
      }
      .lightbox-close {
        font-size: 24px;
      }
    }
  `;
  document.head.appendChild(style);
  
  let currentImageIndex = 0;
  const images = Array.from(galleryItems);
  
  // Open lightbox on image click
  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    if (img) {
      img.style.cursor = 'pointer';
      img.addEventListener('click', function() {
        currentImageIndex = index;
        openLightbox();
      });
    }
  });
  
  function openLightbox() {
    const item = images[currentImageIndex];
    const img = item.querySelector('img');
    const caption = item.querySelector('p');
    
    document.getElementById('lightbox-image').src = img.src;
    document.getElementById('lightbox-caption').textContent = caption ? caption.textContent : '';
    lightbox.classList.add('active');
    
    // Add keyboard navigation
    document.addEventListener('keydown', handleKeyboard);
  }
  
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.removeEventListener('keydown', handleKeyboard);
  }
  
  function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    openLightbox();
  }
  
  function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    openLightbox();
  }
  
  function handleKeyboard(e) {
    if (e.key === 'ArrowRight') nextImage();
    else if (e.key === 'ArrowLeft') prevImage();
    else if (e.key === 'Escape') closeLightbox();
  }
  
  // Close button
  document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  
  // Next/Prev buttons
  document.querySelector('.lightbox-next').addEventListener('click', nextImage);
  document.querySelector('.lightbox-prev').addEventListener('click', prevImage);
  
  // Close on background click
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

// Gallery Filter/Category System
function initGalleryFilters() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  // Get unique categories
  const categories = new Set();
  galleryItems.forEach(item => {
    const p = item.querySelector('p');
    if (p) categories.add(p.textContent.trim());
  });
  
  // Create filter buttons
  if (categories.size > 1) {
    const filterContainer = document.createElement('div');
    filterContainer.className = 'gallery-filters';
    filterContainer.style.cssText = `
      display: flex;
      gap: 10px;
      margin: 20px 0;
      flex-wrap: wrap;
      justify-content: center;
    `;
    
    // Add 'All' button
    const allBtn = document.createElement('button');
    allBtn.textContent = 'All';
    allBtn.className = 'filter-btn active';
    allBtn.style.cssText = `
      padding: 8px 16px;
      border: 2px solid #00bcd4;
      background: #00bcd4;
      color: white;
      border-radius: 5px;
      cursor: pointer;
      font-family: Poppins, sans-serif;
      transition: all 0.3s ease;
    `;
    
    allBtn.addEventListener('click', function() {
      galleryItems.forEach(item => {
        item.style.display = 'block';
        item.style.animation = 'fadeIn 0.3s ease';
      });
      updateFilterButtons(this);
    });
    
    filterContainer.appendChild(allBtn);
    
    // Add category buttons
    Array.from(categories).forEach(category => {
      const btn = document.createElement('button');
      btn.textContent = category;
      btn.className = 'filter-btn';
      btn.style.cssText = `
        padding: 8px 16px;
        border: 2px solid #00bcd4;
        background: white;
        color: #00bcd4;
        border-radius: 5px;
        cursor: pointer;
        font-family: Poppins, sans-serif;
        transition: all 0.3s ease;
      `;
      
      btn.addEventListener('click', function() {
        galleryItems.forEach(item => {
          const p = item.querySelector('p');
          if (p && p.textContent.trim() === category) {
            item.style.display = 'block';
            item.style.animation = 'fadeIn 0.3s ease';
          } else {
            item.style.display = 'none';
          }
        });
        updateFilterButtons(this);
      });
      
      filterContainer.appendChild(btn);
    });
    
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
      galleryGrid.parentNode.insertBefore(filterContainer, galleryGrid);
    }
  }
}

function updateFilterButtons(activeBtn) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    if (btn === activeBtn) {
      btn.style.background = '#00bcd4';
      btn.style.color = 'white';
    } else {
      btn.style.background = 'white';
      btn.style.color = '#00bcd4';
    }
  });
}

// Add fade in animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;
document.head.appendChild(style);
