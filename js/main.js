// ===== Product Data =====
const allProducts = [
  {
    id: 1,
    name: "Casque Audio Premium",
    price: 149.99,
    category: "Audio",
    description: "Casque sans fil avec réduction de bruit active",
    image: "premium-wireless-headphones.png",
  },
  {
    id: 2,
    name: "Montre Connectée",
    price: 299.99,
    category: "Montres",
    description: "Montre intelligente avec suivi santé complet",
    image: "smartwatch-luxury.jpg",
  },
  {
    id: 3,
    name: "Appareil Photo 4K",
    price: 899.99,
    category: "Photo",
    description: "Caméra professionnelle 4K avec stabilisation",
    image: "professional-camera-4k.jpg",
  },
  {
    id: 4,
    name: "Clavier Mécanique RGB",
    price: 129.99,
    category: "Informatique",
    description: "Clavier gaming avec rétroéclairage personnalisable",
    image: "mechanical-gaming-keyboard-rgb.jpg",
  },
  {
    id: 5,
    name: "Souris Sans Fil",
    price: 79.99,
    category: "Informatique",
    description: "Souris ergonomique haute précision",
    image: "wireless-ergonomic-mouse.jpg",
  },
  {
    id: 6,
    name: "Écouteurs Bluetooth",
    price: 89.99,
    category: "Audio",
    description: "Écouteurs intra-auriculaires avec étui de charge",
    image: "bluetooth-earbuds-charging-case.jpg",
  },
  {
    id: 7,
    name: "Tablette Graphique",
    price: 199.99,
    category: "Informatique",
    description: "Tablette pour dessin numérique professionnel",
    image: "graphics-drawing-tablet.jpg",
  },
  {
    id: 8,
    name: "Enceinte Portable",
    price: 119.99,
    category: "Audio",
    description: "Enceinte Bluetooth waterproof avec autonomie 24h",
    image: "portable-bluetooth-speaker.jpg",
  },
  {
    id: 9,
    name: "Drone avec Caméra",
    price: 599.99,
    category: "Photo",
    description: "Drone 4K avec stabilisation gimbal 3 axes",
    image: "drone-4k-camera.jpg",
  },
]

// ===== Dark Mode Functionality (JavaScript #1) =====
function initDarkMode() {
  const darkModeToggle = document.getElementById("darkModeToggle")

  // Check for saved dark mode preference
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark")
    // Vérifie si le bouton existe  Change le texte du bouton//
    if (darkModeToggle) darkModeToggle.textContent = "☀️"
  }

  // Toggle dark mode
  if (darkModeToggle) {
    darkModeToggle.addEventListener("click", () => {
      document.documentElement.classList.toggle("dark")
      const isDark = document.documentElement.classList.contains("dark")
      darkModeToggle.textContent = isDark ? "☀️" : "🌙"
      localStorage.setItem("theme", isDark ? "dark" : "light")
    })
  }
}


// ===== Product Display Functions =====
function createProductCard(product) {
  return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-content">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <p class="product-price">${product.price.toFixed(2)} €</p>
                    <button class="btn btn-primary product-details-btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Détails</button>
                </div>
            </div>
        </div>
    `//  Retourne du HTML dynamique et data-product-id sert à stocker l’id du produit et Prix avec 2 chiffres après la virgule
}
// Affiche une liste de produits dans un conteneur
function displayProducts(products, containerId) {
  const container = document.getElementById(containerId)
  if (!container) return

  if (products.length === 0) {
    container.innerHTML = '<div class="no-products">Aucun produit trouvé</div>'
    return
  }

  container.innerHTML = products.map((product) => createProductCard(product)).join("")
}

// ===== Homepage: Display Featured Products =====
function initHomePage() {
  const featuredContainer = document.getElementById("featuredProducts")
  if (featuredContainer) {
    // On crée un nouveau tableau slice: Coupe une partie du tableau
    const featuredProducts = allProducts.slice(0, 3)
    displayProducts(featuredProducts, "featuredProducts")


    attachProductClickHandlers()
  }
}

// ===== Products Page: Search & Filter (JavaScript #2 & #3) 
// on récupère le conteneur HTML où l’on va afficher les produits et on 
// le stocke dans productsGrid.=====
function initProductsPage() {
  const productsGrid = document.getElementById("productsGrid")
  if (!productsGrid) return
// Initialise la page produits si le container existe.
  let filteredProducts = [...allProducts]
  let selectedCategory = "Tous"
  let searchTerm = ""
// Variables pour gérer le filtrage et la recherche.
  // Get unique categories
  //Crée un tableau de catégories uniques.
  const categories = ["Tous", ...new Set(allProducts.map((p) => p.category))]

  // Create category filters
  const filterContainer = document.getElementById("categoryFilters")
  if (filterContainer) {
    filterContainer.innerHTML = categories
      .map(
        (category) =>
          `<button class="filter-btn ${category === "Tous" ? "active" : ""}" data-category="${category}">
                ${category}
            </button>`,
      )
      // .join("") transforme ce tableau en une seule chaîne
      //  HTML, prête à être insérée dans innerHTML.. 
      .join("")

    // Add click handlers to filter buttons

    filterContainer.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCategory = btn.dataset.category
        filterContainer.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"))
        btn.classList.add("active")
        filterProducts()
      })
    })
  }
  // Search functionality
  const searchInput = document.getElementById("searchInput")
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value.toLowerCase()
      //valeur actuelle tapée dans le champ de recherche.
      filterProducts()
    })
  }

  // Filter products function
  function filterProducts() {
    filteredProducts = allProducts

    // Filter by category
    if (selectedCategory !== "Tous") {
      filteredProducts = filteredProducts.filter((p) => p.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      filteredProducts = filteredProducts.filter(
        (p) => p.name.toLowerCase().includes(searchTerm) || p.description.toLowerCase().includes(searchTerm),
      )
    }

    displayProducts(filteredProducts, "productsGrid")
    updateProductCount()
    attachProductClickHandlers()
  }

  // Update product count
  function updateProductCount() {
    const countElement = document.getElementById("productCount")
    if (countElement) {
      const count = filteredProducts.length
      countElement.textContent = `${count} produit${count > 1 ? "s" : ""} affiché${count > 1 ? "s" : ""}`
    }
  }

  // Initial display
  displayProducts(filteredProducts, "productsGrid")
  updateProductCount()
  attachProductClickHandlers()
}

// ===== Contact Page: Form Validation (JavaScript #4) =====
function initContactPage() {
  const contactForm = document.getElementById("contactForm")
  if (!contactForm) return

  const formInputs = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    message: document.getElementById("message"),
  }

  const errorElements = {
    name: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    phone: document.getElementById("phoneError"),
    message: document.getElementById("messageError"),
  }
 

  // Clear error when user starts typing
  // object : méthode JavaScript qui retourne un tableau contenant toutes les clés (propriétés) d’un objet.
  Object.keys(formInputs).forEach((key) => {
    if (formInputs[key]) {
      formInputs[key].addEventListener("input", () => {
        clearError(key)
      })
    }
  })

  function clearError(fieldName) {
    const input = formInputs[fieldName]
    const error = errorElements[fieldName]
    if (input && error) {
      input.classList.remove("error")
      error.classList.remove("show")
      error.textContent = ""
    }
  }
  function showError(fieldName, message) {
    const input = formInputs[fieldName]
    const error = errorElements[fieldName]
    if (input && error) {
      input.classList.add("error")
      error.classList.add("show")
      error.textContent = message
    }
  }

 

  function validateForm() {
    let isValid = true

    // Clear all errors
    Object.keys(formInputs).forEach((key) => clearError(key))

    // Name validation
    const name = formInputs.name.value.trim()
    if (!name) {
      showError("name", "Le nom est requis")
      isValid = false
    } else if (name.length < 2) {
      showError("name", "Le nom doit contenir au moins 2 caractères")
      isValid = false
    }

    // Email validation
    const email = formInputs.email.value.trim()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email) {
      showError("email", "L'email est requis")
      isValid = false
    } else if (!emailRegex.test(email)) {
      showError("email", "L'email n'est pas valide")
      isValid = false
    }

    // Phone validation (optional but must be valid if filled)
    const phone = formInputs.phone.value.trim()
    if (phone) {
      const phoneRegex = /^[\d\s+\-()]+$/
      if (!phoneRegex.test(phone) || phone.length < 10) {
        showError("phone", "Le numéro de téléphone n'est pas valide")
        isValid = false
      }
    }

    // Message validation
    const message = formInputs.message.value.trim()
    if (!message) {
      showError("message", "Le message est requis")
      isValid = false
    } else if (message.length < 10) {
      showError("message", "Le message doit contenir au moins 10 caractères")
      isValid = false
    }

    return isValid
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    if (validateForm()) {
      // Show success message
      const successMessage = document.getElementById("successMessage")
      if (successMessage) {
        successMessage.style.display = "block"
        contactForm.style.display = "none"

        // Log form data (in production, this would be sent to a server)
        console.log("Form submitted:", {
          name: formInputs.name.value,
          email: formInputs.email.value,
          phone: formInputs.phone.value,
          message: formInputs.message.value,
        })

        // Reset form after 3 seconds
        setTimeout(() => {
          contactForm.reset()
          successMessage.style.display = "none"
          contactForm.style.display = "flex"
        }, 3000)
      }
    }
  })
}

// ===== Shopping Cart System (JavaScript #5) =====
const cart = JSON.parse(localStorage.getItem("cart")) || []

function updateCartCount() {
  const cartCountElements = document.querySelectorAll(".cart-count")
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  cartCountElements.forEach((element) => {
    element.textContent = totalItems
    element.style.display = totalItems > 0 ? "flex" : "none"
  })
}

function addToCart(product, size = "M") {
  // augmenter la quantité si le produit existe déjà plutôt que de le dupliquer.
  const existingItem = cart.find((item) => item.id === product.id && item.size === size)

  if (existingItem) {
    existingItem.quantity++
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      quantity: 1,
    })
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  // Appelle la fonction précédente pour mettre à jour le compteur du panier affiché sur la page.
  updateCartCount()
  // Affiche une notification à l’utilisateur pour indiquer que le produit a été ajouté au panier.
  showCartNotification(product.name)
}

function showCartNotification(productName) {
  const notification = document.createElement("div")
  notification.className = "cart-notification"
  notification.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <p><strong>${productName}</strong> ajouté au panier</p>
    `
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.classList.add("show")
  }, 100)
// Après 100 millisecondes, ajoute la classe "show" au div.
  setTimeout(() => {
    notification.classList.remove("show")
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}

// ===== Product Details Modal (JavaScript #6) =====
function showProductModal(productId) {
  const product = allProducts.find((p) => p.id === productId)
  if (!product) return

  const modal = document.createElement("div")
  modal.className = "modal-overlay"
  modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>  conteneur principal du contenu.
            <div class="modal-grid"> structure en grille pour image et détails.
                <div class="modal-image"> affiche l’image du produit.
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-details">
                    <span class="product-category">${product.category}</span>
                    <h2 class="modal-title">${product.name}</h2>
                    <p class="modal-description">${product.description}</p>
                    
                    <div class="modal-price-section">
                        <p class="modal-price">${product.price.toFixed(2)} €</p>
                        <span class="modal-availability">En stock</span>
                    </div>

                    <div class="modal-specs">
                        <h3 class="specs-title">Caractéristiques</h3>
                        <ul class="specs-list">
                            <li><strong>Garantie:</strong> 2 ans</li>
                            <li><strong>Livraison:</strong> Gratuite dès 50€</li>
                            <li><strong>Retour:</strong> 30 jours satisfait ou remboursé</li>
                            <li><strong>Support:</strong> Service client 7j/7</li>
                        </ul>
                    </div>

                    <div class="modal-size-section">
                        <label class="size-label">Taille / Quantité</label>
                        <div class="size-options">
                            <button class="size-btn active" data-size="S">S</button>
                            <button class="size-btn" data-size="M">M</button>
                            <button class="size-btn" data-size="L">L</button>
                            <button class="size-btn" data-size="XL">XL</button>
                        </div>
                    </div>

                    <button class="btn btn-primary btn-full btn-add-cart">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 20px; height: 20px; margin-right: 0.5rem;">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        Ajouter au panier
                    </button>
                </div>
            </div>
        </div>
    `

  document.body.appendChild(modal)

  // Handle size selection
  let selectedSize = "M"
  const sizeButtons = modal.querySelectorAll(".size-btn")
  sizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      sizeButtons.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")
      selectedSize = btn.dataset.size
    })
  })

  // Handle add to cart
  const addCartBtn = modal.querySelector(".btn-add-cart")
  addCartBtn.addEventListener("click", () => {
    addToCart(product, selectedSize)
    closeModal(modal)
  })

  // Handle close
  const closeBtn = modal.querySelector(".modal-close")
  closeBtn.addEventListener("click", () => closeModal(modal))
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(modal)
  })

  setTimeout(() => modal.classList.add("show"), 10)
}

function closeModal(modal) {
  modal.classList.remove("show")
  setTimeout(() => modal.remove(), 300)
}

// ===== Helper Function to Attach Click Handlers to Product Cards =====
function attachProductClickHandlers() {
  document.querySelectorAll(".product-card").forEach((card) => {
    const detailsBtn = card.querySelector(".product-details-btn")
    if (detailsBtn) {
      detailsBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        const productId = Number.parseInt(card.dataset.productId)
        showProductModal(productId)
      })
    }
  })
}

// ===== Initialize Everything =====
document.addEventListener("DOMContentLoaded", () => {
  initDarkMode()
  initHomePage()
  initProductsPage()
  initContactPage()
  updateCartCount()
})
