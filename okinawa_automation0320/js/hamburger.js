const hamburgerMenu = document.querySelector(".hamburger-menu");
const openButton = document.querySelector(".hamburger-button");
const closeButton = document.querySelector(".hamburger-button-close");
const body = document.body;

if (hamburgerMenu && openButton && closeButton) {

  openButton.addEventListener("click", () => {
    hamburgerMenu.classList.add("hamburger-menu-active");
    body.classList.add("menu-open");
  });

  closeButton.addEventListener("click", () => {
    hamburgerMenu.classList.remove("hamburger-menu-active");
    body.classList.remove("menu-open");
  });

}