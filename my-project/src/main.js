document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("input[type='checkbox']");

  toggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark", toggle.checked);
  });
});
