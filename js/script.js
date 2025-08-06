// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize all functionality
  initMobileMenu()
  initBackToTop()
  initCookieNotice()
  initAddToCart()
  initSearch()
  initSorting()
  initCartDisplay()
})

// Mobile Menu Functionality
function initMobileMenu() {
  const menuToggle = document.querySelector(".menu-toggle")
  const navMenu = document.querySelector(".nav-menu")
  const hamburgerLines = document.querySelectorAll(".hamburger-line")

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true"

      // Toggle menu
      navMenu.classList.toggle("active")
      menuToggle.setAttribute("aria-expanded", !isExpanded)

      // Animate hamburger
      hamburgerLines.forEach((line, index) => {
        if (navMenu.classList.contains("active")) {
          if (index === 0) {
            line.style.transform = "rotate(45deg) translate(6px, 6px)"
          } else if (index === 1) {
            line.style.opacity = "0"
          } else if (index === 2) {
            line.style.transform = "rotate(-45deg) translate(6px, -6px)"
          }
        } else {
          line.style.transform = "none"
          line.style.opacity = "1"
        }
      })
    })

    // Close menu when clicking on menu items
    const menuItems = document.querySelectorAll(".menu-item a")
    menuItems.forEach((item) => {
      item.addEventListener("click", () => {
        navMenu.classList.remove("active")
        menuToggle.setAttribute("aria-expanded", "false")
        hamburgerLines.forEach((line) => {
          line.style.transform = "none"
          line.style.opacity = "1"
        })
      })
    })

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove("active")
        menuToggle.setAttribute("aria-expanded", "false")
        hamburgerLines.forEach((line) => {
          line.style.transform = "none"
          line.style.opacity = "1"
        })
      }
    })
  }
}

// Back to Top Button
function initBackToTop() {
  const backToTopBtn = document.querySelector(".back-to-top")

  if (backToTopBtn) {
    // Show/hide button based on scroll position
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add("visible")
      } else {
        backToTopBtn.classList.remove("visible")
      }
    })

    // Smooth scroll to top
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }
}

// Cookie Management System
function initCookieNotice() {
  const cookieBanner = document.getElementById("cookie-banner")
  const cookieModal = document.getElementById("cookie-modal")
  const acceptAllBtn = document.getElementById("cookie-accept-all")
  const acceptNecessaryBtn = document.getElementById("cookie-accept-necessary")
  const settingsBtn = document.getElementById("cookie-settings")
  const closeBtn = document.getElementById("cookie-close")
  const modalCloseBtn = document.getElementById("cookie-modal-close")
  const saveSettingsBtn = document.getElementById("cookie-save-settings")
  const acceptAllModalBtn = document.getElementById("cookie-accept-all-modal")

  // Check if user has already made a choice
  if (!localStorage.getItem("cookieConsent")) {
    setTimeout(() => {
      cookieBanner.classList.add("visible")
    }, 1500)
  }

  // Accept all cookies
  function acceptAllCookies() {
    const consent = {
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: Date.now(),
    }
    localStorage.setItem("cookieConsent", JSON.stringify(consent))
    hideBanner()
    enableCookies(consent)
  }

  // Accept only necessary cookies
  function acceptNecessaryCookies() {
    const consent = {
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: Date.now(),
    }
    localStorage.setItem("cookieConsent", JSON.stringify(consent))
    hideBanner()
    enableCookies(consent)
  }

  // Show cookie settings modal
  function showSettings() {
    cookieModal.classList.add("visible")
    cookieModal.setAttribute("aria-hidden", "false")

    // Load current settings
    const consent = JSON.parse(localStorage.getItem("cookieConsent")) || {}
    document.getElementById("analytics-cookies").checked = consent.analytics || false
    document.getElementById("marketing-cookies").checked = consent.marketing || false
  }

  // Hide cookie banner
  function hideBanner() {
    cookieBanner.classList.remove("visible")
  }

  // Hide cookie modal
  function hideModal() {
    cookieModal.classList.remove("visible")
    cookieModal.setAttribute("aria-hidden", "true")
  }

  // Save custom settings
  function saveCustomSettings() {
    const consent = {
      necessary: true,
      analytics: document.getElementById("analytics-cookies").checked,
      marketing: document.getElementById("marketing-cookies").checked,
      timestamp: Date.now(),
    }
    localStorage.setItem("cookieConsent", JSON.stringify(consent))
    hideModal()
    hideBanner()
    enableCookies(consent)
  }

  // Enable cookies based on consent
  function enableCookies(consent) {
    if (consent.analytics) {
      // Enable Google Analytics or other analytics
      console.log("Analytics cookies enabled")
    }

    if (consent.marketing) {
      // Enable marketing cookies
      console.log("Marketing cookies enabled")
    }

    // Necessary cookies are always enabled
    console.log("Necessary cookies enabled")
  }

  // Event listeners
  if (acceptAllBtn) {
    acceptAllBtn.addEventListener("click", acceptAllCookies)
  }

  if (acceptNecessaryBtn) {
    acceptNecessaryBtn.addEventListener("click", acceptNecessaryCookies)
  }

  if (settingsBtn) {
    settingsBtn.addEventListener("click", showSettings)
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", acceptNecessaryCookies)
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", hideModal)
  }

  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener("click", saveCustomSettings)
  }

  if (acceptAllModalBtn) {
    acceptAllModalBtn.addEventListener("click", () => {
      hideModal()
      acceptAllCookies()
    })
  }

  // Close modal when clicking outside
  if (cookieModal) {
    cookieModal.addEventListener("click", (e) => {
      if (e.target === cookieModal) {
        hideModal()
      }
    })
  }

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (cookieModal && cookieModal.classList.contains("visible")) {
        hideModal()
      }
    }
  })
}

// Cart functionality
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || []
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart))
}

function updateCartDisplay() {
  const cart = getCart()
  const cartCount = document.querySelectorAll(".cart-count")
  const totalAmount = document.querySelectorAll(".total-amount")

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  cartCount.forEach((count) => {
    count.textContent = totalItems
  })

  totalAmount.forEach((amount) => {
    amount.textContent = `$${totalPrice.toFixed(2)}`
  })
}

function initCartDisplay() {
  updateCartDisplay()
}

// Add to Cart Functionality
function initAddToCart() {
  const addToCartBtns = document.querySelectorAll(".add-to-cart-btn")

  addToCartBtns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault()

      const productId = this.getAttribute("data-product-id")
      const productName = this.getAttribute("data-product-name")
      const productPrice = Number.parseFloat(this.getAttribute("data-product-price"))
      const productImage = this.getAttribute("data-product-image")

      // Get current cart
      const cart = getCart()

      // Check if item already exists
      const existingItem = cart.find((item) => item.id === productId)

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        cart.push({
          id: productId,
          name: productName,
          price: productPrice,
          image: productImage,
          quantity: 1,
        })
      }

      // Save cart and update display
      saveCart(cart)
      updateCartDisplay()

      // Show feedback
      showAddToCartFeedback(this)
    })
  })

  function showAddToCartFeedback(btn) {
    const originalText = btn.textContent
    btn.textContent = "Added!"
    btn.style.background = "#27ae60"

    setTimeout(() => {
      btn.textContent = originalText
      btn.style.background = ""
    }, 1500)
  }
}

// Search Functionality
function initSearch() {
  const searchForm = document.querySelector(".search-form")
  const searchField = document.querySelector(".search-field")

  if (searchForm && searchField) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault()
      performSearch()
    })

    // Real-time search
    searchField.addEventListener("input", performSearch)
  }

  function performSearch() {
    const searchTerm = searchField.value.trim().toLowerCase()
    const productCards = document.querySelectorAll(".product-card")

    if (!productCards.length) return

    let visibleCount = 0

    productCards.forEach((card) => {
      const title = card.querySelector(".product-title")?.textContent.toLowerCase() || ""

      if (!searchTerm || title.includes(searchTerm)) {
        card.style.display = "block"
        visibleCount++
      } else {
        card.style.display = "none"
      }
    })

    updateResultCount(visibleCount)
  }

  function updateResultCount(count) {
    const resultCount = document.querySelector(".result-count")
    if (resultCount) {
      resultCount.textContent = `Showing ${count} result${count !== 1 ? "s" : ""}`
    }
  }
}

// Sorting Functionality
function initSorting() {
  const orderSelect = document.getElementById("orderby")

  if (orderSelect) {
    orderSelect.addEventListener("change", function () {
      const sortBy = this.value
      sortProducts(sortBy)
    })
  }

  function sortProducts(sortBy) {
    const productsGrid = document.querySelector(".products-grid")
    const productCards = Array.from(document.querySelectorAll(".product-card"))

    if (!productsGrid || !productCards.length) return

    productCards.sort((a, b) => {
      switch (sortBy) {
        case "price":
          return getPrice(a) - getPrice(b)
        case "price-desc":
          return getPrice(b) - getPrice(a)
        case "date":
          // For demo purposes, reverse order for "latest"
          return Array.from(productCards).indexOf(b) - Array.from(productCards).indexOf(a)
        case "popularity":
        case "rating":
          // Random sort for demo
          return Math.random() - 0.5
        default:
          // Default menu order
          return 0
      }
    })

    // Clear and re-append sorted products
    productsGrid.innerHTML = ""
    productCards.forEach((card) => {
      productsGrid.appendChild(card)
    })
  }

  function getPrice(productCard) {
    const priceText = productCard.querySelector(".product-price")?.textContent || "$0"
    return Number.parseFloat(priceText.replace("$", ""))
  }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Keyboard navigation improvements
document.addEventListener("keydown", (e) => {
  // Escape key closes mobile menu
  if (e.key === "Escape") {
    const navMenu = document.querySelector(".nav-menu")
    const menuToggle = document.querySelector(".menu-toggle")

    if (navMenu && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active")
      menuToggle.setAttribute("aria-expanded", "false")
      menuToggle.focus()
    }
  }
})

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Apply debouncing to scroll events
const debouncedScroll = debounce(() => {
  // Any scroll-based functionality can be added here
}, 100)

window.addEventListener("scroll", debouncedScroll)

// Error handling for images
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", function () {
    this.style.display = "none"
    console.warn("Failed to load image:", this.src)
  })
})

// Console welcome message
console.log("%cBlogsism - Great Blogs Here!", "color: #3498db; font-size: 20px; font-weight: bold;")
console.log("%cWebsite rebuilt with modern standards", "color: #2c3e50; font-size: 14px;")
