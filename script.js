const toggleButton = document.getElementById("themeToggle");
const rootElement = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    rootElement.setAttribute("data-theme", savedTheme);
}

// Toggle theme
toggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        rootElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
    } else {
        rootElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
    }
});
