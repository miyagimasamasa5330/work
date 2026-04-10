const hamburgerMenu = document.querySelector(".hamburger-menu");
const openButton = document.querySelector(".hamburger-button");
const closeButton = document.querySelector(".hamburger-button-close");

if (hamburgerMenu && openButton && closeButton) {
  // 初期状態では閉じるボタンを非表示
  closeButton.style.display = "none";

  openButton.addEventListener("click", () => {
    hamburgerMenu.classList.add("hamburger-menu-active");
    closeButton.style.display = "flex";
    openButton.style.display = "none";
  });

  closeButton.addEventListener("click", () => {
    hamburgerMenu.classList.remove("hamburger-menu-active");
    closeButton.style.display = "none";
    openButton.style.display = "flex";
  });
}