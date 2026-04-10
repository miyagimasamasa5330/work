  const track = document.querySelector(".kv-track");
  const slides = document.querySelectorAll(".kv-track img");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  let index = 0;
  let isAnimating = false;
  const realSlideCount = slides.length - 1; // 最後は1枚目の複製

  function updateSlide() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  function moveNext() {
    if (isAnimating) return;
    isAnimating = true;

    index++;
    track.style.transition = "transform 0.5s ease";
    updateSlide();

    if (index === realSlideCount) {
      setTimeout(() => {
        track.style.transition = "none";
        index = 0;
        updateSlide();
        isAnimating = false;
      }, 500);
    } else {
      setTimeout(() => {
        isAnimating = false;
      }, 500);
    }
  }

  function movePrev() {
    if (isAnimating) return;
    isAnimating = true;

    if (index === 0) {
      track.style.transition = "none";
      index = realSlideCount;
      updateSlide();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          track.style.transition = "transform 0.5s ease";
          index = realSlideCount - 1;
          updateSlide();

          setTimeout(() => {
            isAnimating = false;
          }, 500);
        });
      });
    } else {
      index--;
      track.style.transition = "transform 0.5s ease";
      updateSlide();

      setTimeout(() => {
        isAnimating = false;
      }, 500);
    }
  }

  nextBtn.addEventListener("click", moveNext);
  prevBtn.addEventListener("click", movePrev);

  setInterval(moveNext, 4000);
