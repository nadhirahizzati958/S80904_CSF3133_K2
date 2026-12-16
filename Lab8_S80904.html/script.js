document.addEventListener("DOMContentLoaded", function () {
    /* ===================================================================
     * 1. INTERACTIVE SERVICE FILTERING (W3Schools Button Group + JS)
     * =================================================================== */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const serviceCards = document.querySelectorAll(".service-card");
  
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        // Toggle active button class
        filterButtons.forEach((b) => {
          b.classList.remove("btn-primary", "active");
          b.classList.add("btn-outline-primary");
        });
        this.classList.remove("btn-outline-primary");
        this.classList.add("btn-primary", "active");
  
        // Filter service cards
        const category = this.getAttribute("data-filter");
        serviceCards.forEach((card) => {
          if (category === "all" || card.getAttribute("data-category") === category) {
            card.classList.remove("d-none");
          } else {
            card.classList.add("d-none");
          }
        });
      });
    });
  
    /* ===================================================================
     * 2. W3SCHOOLS BOOTSTRAP 5 FORM VALIDATION (.was-validated)
     * =================================================================== */
    const contactForm = document.getElementById("contactForm");
    const successAlert = document.getElementById("successAlert");
  
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();
  
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
      } else {
        // Show W3Schools success alert
        successAlert.classList.remove("d-none");
        contactForm.reset();
        contactForm.classList.remove("was-validated");
      }
    });
  
    /* ===================================================================
     * 3. MODAL CONSULTATION FORM HANDLER
     * =================================================================== */
    const modalForm = document.getElementById("modalConsultForm");
    modalForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const modalEl = document.getElementById("consultModal");
      const modalInstance = bootstrap.Modal.getInstance(modalEl);
      modalInstance.hide();
      modalForm.reset();
      alert("Thank you! Your consultation request has been scheduled.");
    });
  
    /* ===================================================================
     * 4. AUTO-COLLAPSE MOBILE NAVBAR AFTER CLICKING A LINK
     * =================================================================== */
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navbarCollapse = document.getElementById("collapsibleNavbar");
  
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navbarCollapse.classList.contains("show")) {
          new bootstrap.Collapse(navbarCollapse).hide();
        }
      });
    });
  });