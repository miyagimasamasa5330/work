const images = document.querySelectorAll(".hero-image");
const heroText = document.querySelector(".hero-text");

let index = 0;

function resetAnimation() {
  images.forEach((img) => img.classList.remove("show"));
  heroText.classList.remove("show");
  index = 0;
}

function startAnimation() {
  resetAnimation();

  const interval = setInterval(() => {
    if (index < images.length) {
      images[index].classList.add("show");
      index++;
    } else {
      clearInterval(interval);

      setTimeout(() => {
        heroText.classList.add("show");
      }, 500);

      setTimeout(() => {
        startAnimation(); // ← ここで最初からやり直す
      }, 3000); // 見出し表示後に3秒止める
    }
  }, 1000); // 1秒ごとに進化を追加
}

startAnimation();