const toggle = document.getElementById("modeToggle");
const body = document.body;

toggle.addEventListener("click", () => {
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        toggle.innerHTML = "☀️";
    } else {
        toggle.innerHTML = "🌙";
    }
});