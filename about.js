const toggle = document.getElementById("themeToggle");

// Load saved theme FIRST
window.onload = function () {
  let savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    toggle.innerText = "☀️";
  } else {
    document.body.classList.remove("light-mode");
    toggle.innerText = "🌙";
  }
};

// Toggle theme
toggle.onclick = function () {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
    toggle.innerText = "☀️";
  } else {
    localStorage.setItem("theme", "dark");
    toggle.innerText = "🌙";
  }
};