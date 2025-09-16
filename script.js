// Scroll-to-top button
const topBtn = document.getElementById("topBtn");
window.onscroll = () => {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};
topBtn.addEventListener("click", () => {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
});

// Newsletter simple alert
document.querySelector('.newsletter form').addEventListener('submit', e => {
  e.preventDefault();
  alert('شكراً لاشتراكك في النشرة البريدية!');
});
