const burger = document.querySelector(".nav-burger");
const nav = document.querySelector(".nav-menu-container");

burger.addEventListener("click", (event) => {
  event.target.classList.toggle("burger-clear");
  nav.classList.toggle("hide");
});
