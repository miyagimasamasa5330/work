const titles = document.querySelectorAll('.accordion-title');

titles.forEach(title => {
  title.addEventListener('click', () => {
    const content = title.nextElementSibling;
    const bootBtn = title.querySelector('.accordion-btn');

    if (content.classList.contains('accordion-content-active')) {
      // 閉じる
      content.style.maxHeight = null;
      content.classList.remove('accordion-content-active');
      bootBtn.classList.remove('accordion-open');
    } else {
      // 開く
      content.classList.add('accordion-content-active');
      content.style.maxHeight = content.scrollHeight + 'px';
      bootBtn.classList.add('accordion-open');
    }
  });
});


// 1番目のアコーディオンを最初から開く
const firstTitle = titles[0];
const firstContent = firstTitle.nextElementSibling;
const firstBtn = firstTitle.querySelector('.accordion-btn');

firstContent.classList.add('accordion-content-active');
firstContent.style.maxHeight = firstContent.scrollHeight + 'px';
firstBtn.classList.add('accordion-open');