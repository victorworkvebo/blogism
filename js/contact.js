// Contact form functionality
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("/contact/")) {
    initContactForm()
  }
})

function initContactForm() {
  const contactForm = document.getElementById("contact-form")
  const formSuccess = document.getElementById("form-success")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Get form data
      const formData = new FormData(contactForm)
      const name = formData.get("name")
      const email = formData.get("email")
      const subject = formData.get("subject")
      const message = formData.get("message")

      // Basic validation
      if (!name || !email || !message) {
        alert("Please fill in all required fields.")
        return
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.")
        return
      }

      // Simulate form submission
      setTimeout(() => {
        contactForm.style.display = "none"
        formSuccess.style.display = "block"

        // Reset form after 3 seconds
        setTimeout(() => {
          contactForm.reset()
          contactForm.style.display = "block"
          formSuccess.style.display = "none"
        }, 3000)
      }, 500)
    })
  }
}
