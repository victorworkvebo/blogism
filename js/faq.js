// FAQ Page Functionality
document.addEventListener("DOMContentLoaded", () => {
  initFAQSearch()
  initFAQCategories()
  initFAQAccordion()
})

// FAQ Search Functionality
function initFAQSearch() {
  const searchInput = document.getElementById("faq-search")
  const searchBtn = document.querySelector(".faq-search-btn")

  if (!searchInput) return

  // Search on input
  searchInput.addEventListener("input", performFAQSearch)

  // Search on button click
  if (searchBtn) {
    searchBtn.addEventListener("click", performFAQSearch)
  }

  // Search on Enter key
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      performFAQSearch()
    }
  })
}

function performFAQSearch() {
  const searchTerm = document.getElementById("faq-search").value.toLowerCase().trim()
  const faqItems = document.querySelectorAll(".faq-item")
  const faqSections = document.querySelectorAll(".faq-section")
  let visibleCount = 0

  // Reset category filter
  const categoryBtns = document.querySelectorAll(".category-btn")
  categoryBtns.forEach((btn) => btn.classList.remove("active"))
  document.querySelector('[data-category="all"]').classList.add("active")

  faqSections.forEach((section) => {
    let sectionHasVisible = false
    const items = section.querySelectorAll(".faq-item")

    items.forEach((item) => {
      const question = item.querySelector(".faq-question span").textContent.toLowerCase()
      const answer = item.querySelector(".faq-answer p").textContent.toLowerCase()

      if (!searchTerm || question.includes(searchTerm) || answer.includes(searchTerm)) {
        item.style.display = "block"
        sectionHasVisible = true
        visibleCount++

        // Highlight search terms
        if (searchTerm) {
          highlightSearchTerm(item, searchTerm)
        } else {
          removeHighlight(item)
        }
      } else {
        item.style.display = "none"
        removeHighlight(item)
      }
    })

    // Show/hide section based on visible items
    if (sectionHasVisible) {
      section.style.display = "block"
    } else {
      section.style.display = "none"
    }
  })

  // Show no results message
  showSearchResults(visibleCount, searchTerm)
}

function highlightSearchTerm(item, searchTerm) {
  const question = item.querySelector(".faq-question span")
  const answer = item.querySelector(".faq-answer p")
  ;[question, answer].forEach((element) => {
    const text = element.textContent
    const regex = new RegExp(`(${searchTerm})`, "gi")
    const highlightedText = text.replace(regex, "<mark>$1</mark>")
    element.innerHTML = highlightedText
  })
}

function removeHighlight(item) {
  const question = item.querySelector(".faq-question span")
  const answer = item.querySelector(".faq-answer p")
  ;[question, answer].forEach((element) => {
    element.innerHTML = element.textContent
  })
}

function showSearchResults(count, searchTerm) {
  const existingMessage = document.querySelector(".search-results-message")

  if (existingMessage) {
    existingMessage.remove()
  }

  if (searchTerm) {
    const message = document.createElement("div")
    message.className = "search-results-message"
    message.innerHTML = `
            <p>Found ${count} result${count !== 1 ? "s" : ""} for "${searchTerm}"</p>
            ${count === 0 ? '<p>Try different keywords or <a href="/contact/">contact our support team</a> for help.</p>' : ""}
        `

    const faqContent = document.querySelector(".faq-content")
    faqContent.insertBefore(message, faqContent.firstChild)
  }
}

// FAQ Category Filtering
function initFAQCategories() {
  const categoryBtns = document.querySelectorAll(".category-btn")

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const category = this.getAttribute("data-category")

      // Update active button
      categoryBtns.forEach((b) => b.classList.remove("active"))
      this.classList.add("active")

      // Clear search
      const searchInput = document.getElementById("faq-search")
      if (searchInput) {
        searchInput.value = ""
      }

      // Remove search results message
      const existingMessage = document.querySelector(".search-results-message")
      if (existingMessage) {
        existingMessage.remove()
      }

      // Filter sections
      filterFAQByCategory(category)
    })
  })
}

function filterFAQByCategory(category) {
  const faqSections = document.querySelectorAll(".faq-section")

  faqSections.forEach((section) => {
    const sectionCategory = section.getAttribute("data-category")

    if (category === "all" || sectionCategory === category) {
      section.style.display = "block"

      // Show all items in visible sections
      const items = section.querySelectorAll(".faq-item")
      items.forEach((item) => {
        item.style.display = "block"
        removeHighlight(item)
      })
    } else {
      section.style.display = "none"
    }
  })
}

// FAQ Accordion Functionality
function initFAQAccordion() {
  const faqQuestions = document.querySelectorAll(".faq-question")

  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      const faqItem = this.parentElement
      const answer = faqItem.querySelector(".faq-answer")
      const icon = this.querySelector(".faq-icon")
      const isExpanded = this.getAttribute("aria-expanded") === "true"

      // Close all other items
      faqQuestions.forEach((otherQuestion) => {
        if (otherQuestion !== this) {
          const otherItem = otherQuestion.parentElement
          const otherAnswer = otherItem.querySelector(".faq-answer")
          const otherIcon = otherQuestion.querySelector(".faq-icon")

          otherQuestion.setAttribute("aria-expanded", "false")
          otherAnswer.style.maxHeight = "0"
          otherAnswer.style.opacity = "0"
          otherIcon.style.transform = "rotate(0deg)"
          otherItem.classList.remove("active")
        }
      })

      // Toggle current item
      if (!isExpanded) {
        this.setAttribute("aria-expanded", "true")
        answer.style.maxHeight = answer.scrollHeight + "px"
        answer.style.opacity = "1"
        icon.style.transform = "rotate(180deg)"
        faqItem.classList.add("active")

        // Smooth scroll to question
        setTimeout(() => {
          this.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }, 300)
      } else {
        this.setAttribute("aria-expanded", "false")
        answer.style.maxHeight = "0"
        answer.style.opacity = "0"
        icon.style.transform = "rotate(0deg)"
        faqItem.classList.remove("active")
      }
    })
  })
}

// Add FAQ-specific styles
const faqStyles = `
<style>
/* FAQ Specific Styles */
.faq-search {
    margin-bottom: 40px;
}

.search-container {
    position: relative;
    max-width: 500px;
    margin: 0 auto;
}

.faq-search-input {
    width: 100%;
    padding: 15px 50px 15px 20px;
    border: 2px solid #ddd;
    border-radius: 25px;
    font-size: 16px;
    transition: border-color 0.3s ease;
}

.faq-search-input:focus {
    outline: none;
    border-color: #3498db;
}

.faq-search-btn {
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%);
    background: #3498db;
    color: white;
    border-radius: 50%;
    width: 35px;
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.3s ease;
}

.faq-search-btn:hover {
    background: #2980b9;
}

.faq-categories {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    margin-bottom: 40px;
    padding-bottom: 20px;
    border-bottom: 2px solid #eee;
}

.category-btn {
    padding: 10px 20px;
    background: #f8f9fa;
    color: #666;
    border: 2px solid transparent;
    border-radius: 25px;
    font-size: 14px;
    font-weight: 500;
    transition: all 0.3s ease;
    cursor: pointer;
}

.category-btn:hover {
    background: #e9ecef;
    color: #333;
}

.category-btn.active {
    background: #3498db;
    color: white;
    border-color: #3498db;
}

.faq-content {
    max-width: 800px;
    margin: 0 auto;
}

.faq-section {
    margin-bottom: 40px;
}

.faq-section-title {
    color: #2c3e50;
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid #3498db;
}

.faq-item {
    background: white;
    border: 2px solid #eee;
    border-radius: 8px;
    margin-bottom: 15px;
    overflow: hidden;
    transition: all 0.3s ease;
}

.faq-item:hover {
    border-color: #3498db;
    box-shadow: 0 4px 15px rgba(52, 152, 219, 0.1);
}

.faq-item.active {
    border-color: #3498db;
    box-shadow: 0 4px 15px rgba(52, 152, 219, 0.15);
}

.faq-question {
    width: 100%;
    padding: 20px;
    background: none;
    border: none;
    text-align: left;
    font-size: 16px;
    font-weight: 600;
    color: #2c3e50;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: color 0.3s ease;
}

.faq-question:hover {
    color: #3498db;
}

.faq-icon {
    transition: transform 0.3s ease;
    flex-shrink: 0;
    margin-left: 15px;
}

.faq-answer {
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    transition: all 0.3s ease;
    background: #f8f9fa;
}

.faq-answer p {
    padding: 20px;
    margin: 0;
    color: #555;
    line-height: 1.6;
}

.search-results-message {
    background: #e8f4fd;
    border: 2px solid #3498db;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 30px;
    text-align: center;
}

.search-results-message p {
    margin: 0;
    color: #2c3e50;
}

.search-results-message a {
    color: #3498db;
    font-weight: 600;
}

.search-results-message a:hover {
    color: #2980b9;
}

.faq-contact {
    background: #f8f9fa;
    border-radius: 12px;
    padding: 40px;
    text-align: center;
    margin-top: 60px;
}

.faq-contact h2 {
    color: #2c3e50;
    font-size: 28px;
    margin-bottom: 15px;
}

.faq-contact p {
    color: #666;
    font-size: 16px;
    margin-bottom: 30px;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
}

.contact-options {
    display: flex;
    gap: 20px;
    justify-content: center;
    flex-wrap: wrap;
}

.contact-btn {
    padding: 15px 30px;
    background: #3498db;
    color: white;
    border-radius: 8px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
    display: inline-block;
}

.contact-btn:hover {
    background: #2980b9;
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
}

.contact-btn.secondary {
    background: transparent;
    color: #3498db;
    border: 2px solid #3498db;
}

.contact-btn.secondary:hover {
    background: #3498db;
    color: white;
}

mark {
    background: #fff3cd;
    color: #856404;
    padding: 2px 4px;
    border-radius: 3px;
}

/* Responsive FAQ Styles */
@media (max-width: 768px) {
    .faq-categories {
        justify-content: flex-start;
        overflow-x: auto;
        padding-bottom: 10px;
    }
    
    .category-btn {
        flex-shrink: 0;
        font-size: 13px;
        padding: 8px 16px;
    }
    
    .faq-question {
        padding: 15px;
        font-size: 15px;
    }
    
    .faq-answer p {
        padding: 15px;
    }
    
    .contact-options {
        flex-direction: column;
        align-items: center;
    }
    
    .contact-btn {
        width: 100%;
        max-width: 300px;
    }
}
</style>
`

// Inject FAQ styles
document.head.insertAdjacentHTML("beforeend", faqStyles)
