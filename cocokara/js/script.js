const btn = document.querySelector('.hamburger-button');
const menu = document.querySelector('.hamburger-menu');
const closeBtn = document.querySelector('.menu-close');
const items = document.querySelectorAll('.item');


function openMenu() {
  menu.classList.add('hamburger-menu-active');
  btn.classList.add("is-hidden");
  closeBtn.classList.add("is-active");
}

function closeMenu() {
  menu.classList.remove('hamburger-menu-active');
  btn.classList.remove("is-hidden");
  closeBtn.classList.remove("is-active");
}

// ≡ボタンを押したら開く
btn.addEventListener('click', () => {
  openMenu();
});

// ×ボタンを押したら閉じる
closeBtn.addEventListener('click', () => {
  closeMenu();
});

// メニュー項目押したら閉じる
items.forEach(item => {
  item.addEventListener('click', () => {
    closeMenu();
  });
});

// メニュー外クリックで閉じる
document.addEventListener('click', (e) => {
  if (!menu.classList.contains('hamburger-menu-active')) return;

  if (!menu.contains(e.target) && !btn.contains(e.target)) {
    closeMenu();
  }
});
