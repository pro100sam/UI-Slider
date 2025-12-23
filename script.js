let count = 1;
document.querySelector('.arrows').addEventListener('click', (event) => {
  let marked = document.querySelector('.marked');
  let firstImg = document.querySelector('.firstImg');
  let secondImg = document.querySelector('.secondImg');
  let thirdImg = document.querySelector('.thirdImg');
  if (event.target.matches('.left-arrow')) {
    if (count === 1) return;
    marked.previousElementSibling.classList.add('marked');
    marked.classList.remove('marked');
    count--;

    thirdImg.innerHTML = secondImg.innerHTML;
    secondImg.innerHTML = firstImg.innerHTML;
    if (count === 1) {
      firstImg.innerHTML = '';
      return;
    }
    firstImg.innerHTML = document.querySelector(
      `[alt="${count - 1}photo"]`
    ).outerHTML;
  } else {
    if (count === 6) return;
    marked.nextElementSibling.classList.add('marked');
    marked.classList.remove('marked');
    count++;
    firstImg.innerHTML = secondImg.innerHTML;
    secondImg.innerHTML = thirdImg.innerHTML;

    if (count === 6) {
      thirdImg.innerHTML = '';
    } else
      thirdImg.innerHTML = document.querySelector(
        `[alt="${count + 1}photo"]`
      ).outerHTML;
  }
});
