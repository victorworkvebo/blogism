// Careers Page Functionality
document.addEventListener("DOMContentLoaded", () => {
  initJobApplications()
})

// Job Applications Functionality
function initJobApplications() {
  const learnMoreBtns = document.querySelectorAll(".learn-more-btn")
  const applyBtns = document.querySelectorAll(".apply-btn")
  const generalAppBtn = document.getElementById("general-application-btn")

  learnMoreBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const position = btn.getAttribute("data-position")
      showJobDetails(position)
    })
  })

  applyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const jobTitle = btn.getAttribute("data-position")
      applyForJob(jobTitle)
    })
  })

  if (generalAppBtn) {
    generalAppBtn.addEventListener("click", () => {
      applyForJob("General Application")
    })
  }
}

function applyForJob(jobTitle) {
  const confirmed = confirm(
    `Would you like to apply for the ${jobTitle} position? This would typically redirect to an application form.`,
  )

  if (confirmed) {
    alert(
      `Thank you for your interest in the ${jobTitle} position! In a real implementation, you would be redirected to our application form or ATS system.`,
    )

    if (window.gtag) {
      window.gtag("event", "job_application_started", {
        job_title: jobTitle,
        event_category: "careers",
      })
    }
  }
}

function showJobDetails(position) {
  const positionCard = document.querySelector(`[data-position="${position}"]`).closest(".position-card")
  if (positionCard) {
    positionCard.scrollIntoView({
      behavior: "smooth",
      block: "center",
    })

    positionCard.style.boxShadow = "0 0 20px rgba(52, 152, 219, 0.3)"
    setTimeout(() => {
      positionCard.style.boxShadow = ""
    }, 2000)
  }
}

// Download functionality for media kit items
function downloadMediaKit(itemType) {
  alert(
    `Downloading ${itemType}... In a real implementation, this would start the download of the requested media kit items.`,
  )

  if (window.gtag) {
    window.gtag("event", "media_kit_download", {
      item_type: itemType,
      event_category: "press",
    })
  }
}

// File upload validation
document.getElementById("applicant-resume")?.addEventListener("change", (e) => {
  const file = e.target.files[0]
  const maxSize = 5 * 1024 * 1024 // 5MB
  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]

  if (file) {
    if (file.size > maxSize) {
      alert("File size must be less than 5MB")
      e.target.value = ""
      return
    }

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, DOC, or DOCX file")
      e.target.value = ""
      return
    }
  }
})

// Keyboard navigation for modal
document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("application-modal")
  if (e.key === "Escape" && modal.classList.contains("visible")) {
    modal.querySelector("#application-modal-close").click()
  }
})
