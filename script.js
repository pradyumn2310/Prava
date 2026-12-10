
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

// Mobile navigation
if (menuToggle && primaryNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = primaryNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen
        ? "Close navigation menu"
        : "Open navigation menu"
    );

  });


  // Close menu after clicking a navigation link
  primaryNav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      primaryNav.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

    });

  });

}


// Automatically update copyright year
const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
