const slider = document.querySelector(".slider");
const overlay = document.querySelector(".overlay");
document.querySelector(".my-cart").addEventListener("click", () => {
  slider.classList.remove("hide");
  overlay.classList.add("make-black");
});

overlay.addEventListener("click", () => {
  slider.classList.add("hide");
  overlay.classList.remove("make-black");
});

document.querySelector(".fa-xmark").addEventListener("click", () => {
  slider.classList.add("hide");
  overlay.classList.remove("make-black");
});

