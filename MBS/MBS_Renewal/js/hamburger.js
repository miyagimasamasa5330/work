document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const hamburgerMenu = document.querySelector(".hamburger-menu");
  const openButton = document.querySelector(".hamburger-button");
  const closeButton = document.querySelector(".hamburger-button-close");
  const menuLinks = document.querySelectorAll(".hamburger-menu a");

  if (!header || !hamburgerMenu || !openButton || !closeButton) return;

  openButton.addEventListener("click", () => {
    header.classList.add("menu-open");
    hamburgerMenu.classList.add("hamburger-menu-active");
    document.body.style.overflow = "hidden";
  });

  closeButton.addEventListener("click", () => {
    header.classList.remove("menu-open");
    hamburgerMenu.classList.remove("hamburger-menu-active");
    document.body.style.overflow = "";
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("menu-open");
      hamburgerMenu.classList.remove("hamburger-menu-active");
      document.body.style.overflow = "";
    });
  });
});

