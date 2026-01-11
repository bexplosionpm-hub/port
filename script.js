const video = document.querySelector(".mp4");
const button = document.querySelector(".stop");

button.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    button.innerHTML = "▶️";
  } else {
    video.pause();
    button.innerHTML = "⏸️";
  }
});
video.addEventListener("click", () => {
  button.classList.toggle("show");
});

const menuBtn = document.querySelector(".menu-btn");
const links = document.querySelector(".links");

menuBtn.addEventListener("click", () => {
  links.classList.toggle("active"); // открываем/закрываем меню
});
