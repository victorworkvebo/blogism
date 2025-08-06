// Product page specific functionality
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("/product/")) {
    initProductTabs()
    initQuantitySelector()
    initProductImageGallery()
    initAddToCartProduct()
  }
})

// Product Tabs
function initProductTabs() {
  const tabButtons = document.querySelectorAll(".tab-button")
  const tabPanels = document.querySelectorAll(".tab-panel")

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetTab = button.getAttribute("data-tab")

      // Remove active class from all buttons and panels
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      tabPanels.forEach((panel) => panel.classList.remove("active"))

      // Add active class to clicked button and corresponding panel
      button.classList.add("active")
      const targetPanel = document.getElementById(targetTab)
      if (targetPanel) {
        targetPanel.classList.add("active")
      }
    })
  })
}

// Quantity Selector
function initQuantitySelector() {
  const quantityInput = document.getElementById("quantity")

  if (quantityInput) {
    // Create quantity buttons
    const quantityContainer = quantityInput.parentElement
    const decreaseBtn = document.createElement("button")
    const increaseBtn = document.createElement("button")

    decreaseBtn.type = "button"
    decreaseBtn.textContent = "-"
    decreaseBtn.className = "quantity-btn decrease"
    decreaseBtn.setAttribute("aria-label", "Decrease quantity")

    increaseBtn.type = "button"
    increaseBtn.textContent = "+"
    increaseBtn.className = "quantity-btn increase"
    increaseBtn.setAttribute("aria-label", "Increase quantity")

    // Insert buttons
    quantityContainer.insertBefore(decreaseBtn, quantityInput)
    quantityContainer.appendChild(increaseBtn)

    // Add event listeners
    decreaseBtn.addEventListener("click", () => {
      const currentValue = Number.parseInt(quantityInput.value)
      const minValue = Number.parseInt(quantityInput.getAttribute("min")) || 1
      if (currentValue > minValue) {
        quantityInput.value = currentValue - 1
      }
    })

    increaseBtn.addEventListener("click", () => {
      const currentValue = Number.parseInt(quantityInput.value)
      const maxValue = Number.parseInt(quantityInput.getAttribute("max")) || 10
      if (currentValue < maxValue) {
        quantityInput.value = currentValue + 1
      }
    })
  }
}

// Product Image Gallery
function initProductImageGallery() {
  const mainImage = document.getElementById("main-product-image")
  const thumbnails = document.querySelectorAll(".thumbnail-image")

  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      if (mainImage) {
        mainImage.src = thumbnail.src
        mainImage.alt = thumbnail.alt
      }

      // Update active thumbnail
      thumbnails.forEach((thumb) => thumb.classList.remove("active"))
      thumbnail.classList.add("active")
    })
  })
}

// Enhanced Add to Cart for Product Pages
function initAddToCartProduct() {
  const addToCartBtn = document.querySelector(".add-to-cart-btn.btn-large")

  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", (e) => {
      e.preventDefault()

      const quantityInput = document.getElementById("quantity")
      const quantity = quantityInput ? Number.parseInt(quantityInput.value) : 1

      const productId = addToCartBtn.getAttribute("data-product-id")
      const productName = addToCartBtn.getAttribute("data-product-name")
      const productPrice = Number.parseFloat(addToCartBtn.getAttribute("data-product-price"))
      const productImage = addToCartBtn.getAttribute("data-product-image")

      // Get current cart
      const cart = JSON.parse(localStorage.getItem("cart")) || []

      // Check if item already exists
      const existingItem = cart.find((item) => item.id === productId)

      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        cart.push({
          id: productId,
          name: productName,
          price: productPrice,
          image: productImage,
          quantity: quantity,
        })
      }

      // Save cart and update display
      localStorage.setItem("cart", JSON.stringify(cart))
      updateCartDisplay()

      // Show feedback
      showAddToCartFeedback(addToCartBtn)
    })
  }
}

// Update cart display function (shared with main script)
function updateCartDisplay() {
  const cart = JSON.parse(localStorage.getItem("cart")) || []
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

// Add to cart feedback
function showAddToCartFeedback(btn) {
  const originalText = btn.textContent
  btn.textContent = "Added to Cart!"
  btn.style.background = "#27ae60"
  btn.disabled = true

  setTimeout(() => {
    btn.textContent = originalText
    btn.style.background = ""
    btn.disabled = false
  }, 2000)
}
