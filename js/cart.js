// Cart page specific functionality
document.addEventListener("DOMContentLoaded", () => {
  loadCartFromStorage()
  updateCartDisplay()
  initCheckoutModal()
})

// Load cart from localStorage
function loadCartFromStorage() {
  const cart = JSON.parse(localStorage.getItem("cart")) || []
  displayCartItems(cart)
}

// Display cart items
function displayCartItems(cart) {
  const cartContainer = document.querySelector(".cart-items-list")
  const emptyState = document.querySelector(".cart-empty-state")
  const itemsSection = document.querySelector(".cart-items-section")

  if (!cartContainer) return

  if (cart.length === 0) {
    if (emptyState) emptyState.style.display = "flex"
    if (itemsSection) itemsSection.style.display = "none"
    return
  }

  if (emptyState) emptyState.style.display = "none"
  if (itemsSection) itemsSection.style.display = "block"

  cartContainer.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item-card" data-product-id="${item.id}">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h3 class="cart-item-name">${item.name}</h3>
        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
        <div class="cart-item-meta">
          <span class="cart-item-sku">SKU: ${item.id}</span>
          <span class="cart-item-stock">In Stock</span>
        </div>
      </div>
      <div class="cart-item-quantity">
        <div class="quantity-controls">
          <button class="quantity-btn decrease" data-product-id="${item.id}">-</button>
          <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="10" data-product-id="${item.id}">
          <button class="quantity-btn increase" data-product-id="${item.id}">+</button>
        </div>
      </div>
      <div class="cart-item-total">
        <span class="item-total">$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
      <div class="cart-item-remove">
        <button class="remove-item-btn" data-product-id="${item.id}" title="Remove item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 6h18"></path>
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  `,
    )
    .join("")

  // Add event listeners
  addCartEventListeners()
  updateCartSummary(cart)
}

// Add event listeners to cart items
function addCartEventListeners() {
  // Quantity controls
  document.querySelectorAll(".quantity-btn").forEach((btn) => {
    btn.addEventListener("click", handleQuantityChange)
  })

  document.querySelectorAll(".quantity-input").forEach((input) => {
    input.addEventListener("change", handleQuantityInputChange)
  })

  // Remove buttons
  document.querySelectorAll(".remove-item-btn").forEach((btn) => {
    btn.addEventListener("click", handleRemoveItem)
  })
}

// Handle quantity changes
function handleQuantityChange(e) {
  const productId = e.target.getAttribute("data-product-id")
  const isIncrease = e.target.classList.contains("increase")
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  const item = cart.find((item) => item.id === productId)
  if (!item) return

  if (isIncrease) {
    if (item.quantity < 10) {
      item.quantity += 1
    }
  } else {
    if (item.quantity > 1) {
      item.quantity -= 1
    }
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  displayCartItems(cart)
  updateCartDisplay()
}

// Handle quantity input changes
function handleQuantityInputChange(e) {
  const productId = e.target.getAttribute("data-product-id")
  const newQuantity = Number.parseInt(e.target.value)
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  if (newQuantity < 1 || newQuantity > 10) return

  const item = cart.find((item) => item.id === productId)
  if (!item) return

  item.quantity = newQuantity
  localStorage.setItem("cart", JSON.stringify(cart))
  displayCartItems(cart)
  updateCartDisplay()
}

// Handle item removal
function handleRemoveItem(e) {
  const productId = e.target.closest(".remove-item-btn").getAttribute("data-product-id")
  let cart = JSON.parse(localStorage.getItem("cart")) || []

  cart = cart.filter((item) => item.id !== productId)
  localStorage.setItem("cart", JSON.stringify(cart))
  displayCartItems(cart)
  updateCartDisplay()

  // Show feedback
  showNotification("Item removed from cart", "success")
}

// Update cart summary
function updateCartSummary(cart) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  // Update summary display
  const subtotalEl = document.querySelector(".summary-row:nth-child(1) span:last-child")
  const shippingEl = document.querySelector(".summary-row:nth-child(2) span:last-child")
  const taxEl = document.querySelector(".summary-row:nth-child(3) span:last-child")
  const totalEl = document.querySelector(".total-row span:last-child")

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`
  if (shippingEl) {
    shippingEl.textContent = shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`
    shippingEl.className = shipping === 0 ? "free-shipping" : ""
  }
  if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`
}

// Update cart display in header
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

// Initialize checkout modal
function initCheckoutModal() {
  const checkoutBtn = document.querySelector(".btn-checkout")
  const modal = document.querySelector(".checkout-modal")
  const closeBtn = document.querySelector(".checkout-modal-close")

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", openCheckoutModal)
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeCheckoutModal)
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeCheckoutModal()
      }
    })
  }

  // ESC key to close modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("visible")) {
      closeCheckoutModal()
    }
  })

  // Initialize checkout steps
  initCheckoutSteps()
}

// Open checkout modal
function openCheckoutModal() {
  const cart = JSON.parse(localStorage.getItem("cart")) || []
  if (cart.length === 0) {
    showNotification("Your cart is empty", "error")
    return
  }

  const modal = document.querySelector(".checkout-modal")
  if (modal) {
    modal.classList.add("visible")
    document.body.style.overflow = "hidden"
    populateCheckoutSummary(cart)
  }
}

// Close checkout modal
function closeCheckoutModal() {
  const modal = document.querySelector(".checkout-modal")
  if (modal) {
    modal.classList.remove("visible")
    document.body.style.overflow = ""
    resetCheckoutForm()
  }
}

// Initialize checkout steps
function initCheckoutSteps() {
  const nextBtns = document.querySelectorAll(".btn-next")
  const backBtns = document.querySelectorAll(".btn-back")
  const placeOrderBtn = document.querySelector(".btn-place-order")

  nextBtns.forEach((btn) => {
    btn.addEventListener("click", handleNextStep)
  })

  backBtns.forEach((btn) => {
    btn.addEventListener("click", handleBackStep)
  })

  if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", handlePlaceOrder)
  }

  // Payment method selection
  const paymentMethods = document.querySelectorAll('input[name="payment-method"]')
  paymentMethods.forEach((method) => {
    method.addEventListener("change", handlePaymentMethodChange)
  })
}

// Handle next step
function handleNextStep(e) {
  const currentStep = e.target.closest(".checkout-step")
  const currentStepNumber = Number.parseInt(currentStep.getAttribute("data-step"))

  // Validate current step
  if (!validateStep(currentStepNumber)) {
    return
  }

  // Hide current step
  currentStep.classList.remove("active")

  // Show next step
  const nextStep = document.querySelector(`[data-step="${currentStepNumber + 1}"]`)
  if (nextStep) {
    nextStep.classList.add("active")
  }
}

// Handle back step
function handleBackStep(e) {
  const currentStep = e.target.closest(".checkout-step")
  const currentStepNumber = Number.parseInt(currentStep.getAttribute("data-step"))

  // Hide current step
  currentStep.classList.remove("active")

  // Show previous step
  const prevStep = document.querySelector(`[data-step="${currentStepNumber - 1}"]`)
  if (prevStep) {
    prevStep.classList.add("active")
  }
}

// Validate step
function validateStep(stepNumber) {
  const step = document.querySelector(`[data-step="${stepNumber}"]`)
  const requiredFields = step.querySelectorAll("input[required], select[required]")

  let isValid = true
  requiredFields.forEach((field) => {
    if (!field.value.trim()) {
      field.style.borderColor = "#e74c3c"
      isValid = false
    } else {
      field.style.borderColor = "#e1e8ed"
    }
  })

  // Email validation
  const emailField = step.querySelector('input[type="email"]')
  if (emailField && emailField.value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(emailField.value)) {
      emailField.style.borderColor = "#e74c3c"
      isValid = false
    }
  }

  if (!isValid) {
    showNotification("Please fill in all required fields", "error")
  }

  return isValid
}

// Handle payment method change
function handlePaymentMethodChange(e) {
  const paymentDetails = document.querySelector(".payment-details")
  const selectedMethod = e.target.value

  if (selectedMethod === "bank-transfer") {
    paymentDetails.innerHTML = `
      <div class="bank-info-card">
        <h4>Bank Transfer Details</h4>
        <div class="bank-details">
          <div class="bank-detail-row">
            <span class="label">Bank Name:</span>
            <span class="value">Blogsism Bank</span>
          </div>
          <div class="bank-detail-row">
            <span class="label">Account Name:</span>
            <span class="value">Blogsism Store</span>
          </div>
          <div class="bank-detail-row">
            <span class="label">Account Number:</span>
            <span class="value">1234567890</span>
          </div>
          <div class="bank-detail-row">
            <span class="label">Routing Number:</span>
            <span class="value">987654321</span>
          </div>
          <div class="bank-detail-row">
            <span class="label">SWIFT Code:</span>
            <span class="value">BLOGUS33</span>
          </div>
        </div>
        <div class="bank-transfer-note">
          <p>Please include your order number in the transfer reference. Orders will be processed within 1-2 business days after payment confirmation.</p>
        </div>
      </div>
    `
  } else {
    paymentDetails.innerHTML = ""
  }
}

// Populate checkout summary
function populateCheckoutSummary(cart) {
  const summaryContainer = document.querySelector(".checkout-order-summary")
  if (!summaryContainer) return

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const itemsHtml = cart
    .map(
      (item) => `
    <div class="checkout-item">
      <div class="checkout-item-info">
        <div class="checkout-item-name">${item.name}</div>
        <div class="checkout-item-qty">Qty: ${item.quantity}</div>
      </div>
      <div class="checkout-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
    </div>
  `,
    )
    .join("")

  summaryContainer.innerHTML = `
    <h4>Order Summary</h4>
    ${itemsHtml}
    <div class="checkout-totals">
      <div class="checkout-total-row">
        <span>Subtotal:</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
      <div class="checkout-total-row">
        <span>Shipping:</span>
        <span>${shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
      </div>
      <div class="checkout-total-row">
        <span>Tax:</span>
        <span>$${tax.toFixed(2)}</span>
      </div>
      <div class="checkout-total-row total">
        <span>Total:</span>
        <span>$${total.toFixed(2)}</span>
      </div>
    </div>
  `
}

// Handle place order
function handlePlaceOrder(e) {
  e.preventDefault()

  // Validate final step
  if (!validateStep(3)) {
    return
  }

  const btn = e.target
  const originalText = btn.textContent

  // Show loading state
  btn.textContent = "Processing..."
  btn.disabled = true

  // Simulate order processing
  setTimeout(() => {
    const orderNumber = generateOrderNumber()
    const cart = JSON.parse(localStorage.getItem("cart")) || []
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value

    // Save order data
    const orderData = {
      orderNumber,
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      paymentMethod,
      date: new Date().toISOString(),
      status: paymentMethod === "paypal" ? "paid" : "pending",
    }

    // Save to localStorage (in real app, send to server)
    const orders = JSON.parse(localStorage.getItem("orders")) || []
    orders.push(orderData)
    localStorage.setItem("orders", JSON.stringify(orders))

    // Clear cart
    localStorage.removeItem("cart")
    updateCartDisplay()

    // Close modal
    closeCheckoutModal()

    // Show success message
    if (paymentMethod === "paypal") {
      showOrderSuccess(orderNumber, "PayPal payment successful! Your order has been confirmed.")
    } else {
      showOrderSuccess(orderNumber, "Order placed! Please complete the bank transfer to process your order.")
    }

    // Reset button
    btn.textContent = originalText
    btn.disabled = false
  }, 2000)
}

// Generate order number
function generateOrderNumber() {
  return "ORD-" + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 4).toUpperCase()
}

// Show order success
function showOrderSuccess(orderNumber, message) {
  const successHtml = `
    <div class="order-success-modal">
      <div class="order-success-content">
        <div class="success-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22,4 12,14.01 9,11.01"></polyline>
          </svg>
        </div>
        <h2>Order Confirmed!</h2>
        <p>Order Number: <strong>${orderNumber}</strong></p>
        <p>${message}</p>
        <div class="success-actions">
          <button class="btn btn-primary" onclick="closeOrderSuccess()">Continue Shopping</button>
        </div>
      </div>
    </div>
  `

  document.body.insertAdjacentHTML("beforeend", successHtml)
  document.body.style.overflow = "hidden"
}

// Close order success modal
function closeOrderSuccess() {
  const modal = document.querySelector(".order-success-modal")
  if (modal) {
    modal.remove()
    document.body.style.overflow = ""
  }
}

// Reset checkout form
function resetCheckoutForm() {
  const form = document.querySelector(".checkout-form")
  if (form) {
    form.reset()
  }

  // Reset to first step
  document.querySelectorAll(".checkout-step").forEach((step) => {
    step.classList.remove("active")
  })
  const firstStep = document.querySelector('[data-step="1"]')
  if (firstStep) {
    firstStep.classList.add("active")
  }

  // Clear payment details
  const paymentDetails = document.querySelector(".payment-details")
  if (paymentDetails) {
    paymentDetails.innerHTML = ""
  }
}

// Show notification
function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification ${type}`
  notification.innerHTML = `
    <div class="notification-content">
      <span>${message}</span>
      <button class="notification-close">&times;</button>
    </div>
  `

  document.body.appendChild(notification)

  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.remove()
  }, 3000)

  // Manual close
  notification.querySelector(".notification-close").addEventListener("click", () => {
    notification.remove()
  })
}

// Add notification styles
const notificationStyles = `
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 8px;
    color: white;
    z-index: 10002;
    animation: slideIn 0.3s ease;
  }
  
  .notification.success {
    background: #27ae60;
  }
  
  .notification.error {
    background: #e74c3c;
  }
  
  .notification.info {
    background: #3498db;
  }
  
  .notification-content {
    display: flex;
    align-items: center;
    gap: 15px;
  }
  
  .notification-close {
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
  }
  
  .order-success-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10003;
  }
  
  .order-success-content {
    background: white;
    border-radius: 16px;
    padding: 40px;
    text-align: center;
    max-width: 500px;
    margin: 20px;
  }
  
  .success-icon {
    color: #27ae60;
    margin-bottom: 20px;
  }
  
  .order-success-content h2 {
    color: #2c3e50;
    margin-bottom: 15px;
  }
  
  .order-success-content p {
    color: #666;
    margin-bottom: 15px;
  }
  
  .success-actions {
    margin-top: 30px;
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`

// Add styles to head
const styleSheet = document.createElement("style")
styleSheet.textContent = notificationStyles
document.head.appendChild(styleSheet)
