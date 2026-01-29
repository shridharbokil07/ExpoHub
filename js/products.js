// Products data
const products = [
  {
    name: "Steel Raw Materials",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RlZWwlMjByYXclMjBtYXRlcmlhbHN8ZW58MHx8MHx8fDA%3D",
    category: "Raw materials",
    type: "Import"
  },
  {
    name: "Electronic Components",
    image: "https://media.istockphoto.com/id/1390220550/photo/automatic-pick-and-place-machine-quickly-installs-components-on-generic-circuit-board.webp?a=1&b=1&s=612x612&w=0&k=20&c=gL1Mm1u7Pr4BmsYj-NB2XGfzPZ73NhI7csNLLbBqtNk=",
    category: "Electronics",
    type: "Import"
  },
  {
    name: "Industrial Machinery",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kdXN0cmlhbCUyMG1hY2hpbmVyeXxlbnwwfHwwfHx8MA%3D%3D",
    category: "Machinery",
    type: "Import"
  },
  {
    name: "Fresh Fruits",
    image: "https://images.unsplash.com/photo-1619566636858-adf2597f4bf9?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZnJlc2glMjBmcnVpdHN8ZW58MHx8MHx8fDA%3D",
    category: "Agricultural products",
    type: "Export"
  },
  {
    name: "Handwoven Carpets",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGFuZHdvdmVuJTIwY2FycGV0c3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Handicrafts",
    type: "Export"
  },
  {
    name: "Cotton Textiles",
    image: "https://images.unsplash.com/photo-1506629905607-0b5b8b5b9b5b?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y290dG9uJTIwdGV4dGlsZXN8ZW58MHx8MHx8fDA%3D",
    category: "Textiles",
    type: "Export"
  },
  {
    name: "Aluminum Sheets",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWx1bWludW0lMjBzaGVldHN8ZW58MHx8MHx8fDA%3D",
    category: "Raw materials",
    type: "Import"
  },
  {
    name: "Smartphone Parts",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c21hcnRwaG9uZSUyMHBhcnRzfGVufDB8fDB8fHww",
    category: "Electronics",
    type: "Import"
  }
];

// DOM elements
const productsContainer = document.getElementById('products-container');
const typeFilter = document.getElementById('typeFilter');
const categoryFilter = document.getElementById('categoryFilter');

// Render products
function renderProducts(filteredProducts) {
  productsContainer.innerHTML = '';
  filteredProducts.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';

    productCard.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-overlay">${product.name}</div>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p><strong>Type:</strong> ${product.type}</p>
        <p><strong>Category:</strong> ${product.category}</p>
      </div>
    `;

    productsContainer.appendChild(productCard);
  });
}

// Filter products
function filterProducts() {
  const selectedType = typeFilter.value;
  const selectedCategory = categoryFilter.value;

  const filtered = products.filter(product => {
    const typeMatch = !selectedType || product.type === selectedType;
    const categoryMatch = !selectedCategory || product.category === selectedCategory;
    return typeMatch && categoryMatch;
  });

  renderProducts(filtered);
}

// Event listeners
typeFilter.addEventListener('change', filterProducts);
categoryFilter.addEventListener('change', filterProducts);

// Initial render
document.addEventListener('DOMContentLoaded', () => {
  if (productsContainer) {
    renderProducts(products);
  }
});

// Add animation to products on load
function renderProducts(filteredProducts) {
  productsContainer.innerHTML = '';
  filteredProducts.forEach((product, index) => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.style.animationDelay = `${index * 0.1}s`;

    productCard.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-overlay">
          <span>${product.name}</span>
          <button class="view-details-btn" onclick="viewProductDetails('${product.name}')">View Details</button>
        </div>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p><strong>Type:</strong> ${product.type}</p>
        <p><strong>Category:</strong> ${product.category}</p>
      </div>
    `;

    // Add hover effect
    productCard.addEventListener('mouseover', function() {
      this.style.transform = 'translateY(-10px)';
      this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
    });
    
    productCard.addEventListener('mouseout', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });

    productsContainer.appendChild(productCard);
  });
}

// View product details (can be enhanced with modal)
function viewProductDetails(productName) {
  alert(`Viewing details for: ${productName}\n\nFor more information, please contact us at info@shridharexporthub.com`);
}

// Filter products with animation
function filterProducts() {
  const selectedType = typeFilter.value;
  const selectedCategory = categoryFilter.value;

  const filtered = products.filter(product => {
    const typeMatch = !selectedType || product.type === selectedType;
    const categoryMatch = !selectedCategory || product.category === selectedCategory;
    return typeMatch && categoryMatch;
  });

  // Add fade-out animation
  productsContainer.style.opacity = '0';
  setTimeout(() => {
    renderProducts(filtered);
    productsContainer.style.opacity = '1';
  }, 200);
}

// Smooth filter transitions
productsContainer.style.transition = 'opacity 0.3s ease';

// Event listeners with debounce
let filterTimeout;
typeFilter.addEventListener('change', function() {
  clearTimeout(filterTimeout);
  filterTimeout = setTimeout(filterProducts, 200);
});

categoryFilter.addEventListener('change', function() {
  clearTimeout(filterTimeout);
  filterTimeout = setTimeout(filterProducts, 200);
});

// Search functionality
const searchBox = document.createElement('div');
searchBox.id = 'product-search';
searchBox.innerHTML = `
  <input type="text" id="search-products" placeholder="Search products..." style="margin: 20px 0; padding: 10px; width: 100%; max-width: 300px; border: 2px solid #00bcd4; border-radius: 5px; font-family: Poppins, sans-serif;">
`;

// Insert search box before filters if on products page
const filtersElement = document.querySelector('.filters');
if (filtersElement && filtersElement.parentNode) {
  filtersElement.parentNode.insertBefore(searchBox, filtersElement);
  
  const searchInput = document.getElementById('search-products');
  searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)
    );
    renderProducts(filtered);
  });
}
  renderProducts(products);
});
