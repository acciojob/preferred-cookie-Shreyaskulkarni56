//your JS code here. If required.
const form = document.querySelector("form");
const fontSize = document.getElementById("fontsize");
const fontColor = document.getElementById("fontcolor");

// Get cookie value
function getCookie(name) {
    const cookies = document.cookie.split("; ");

    for (let cookie of cookies) {
        const [key, value] = cookie.split("=");

        if (key === name) {
            return value;
        }
    }

    return null;
}

// Apply font preferences
function applyPreferences(size, color) {
    document.documentElement.style.setProperty(
        "--fontsize", size + "px"
    );

    document.documentElement.style.setProperty(
        "--fontcolor", color
    );
}

// Save preferences
form.addEventListener("submit", function (e) {
    e.preventDefault();

    document.cookie = `fontsize=${fontSize.value}; max-age=31536000; path=/`;
    document.cookie = `fontcolor=${fontColor.value}; max-age=31536000; path=/`;

    applyPreferences(fontSize.value, fontColor.value);
});

// Load saved preferences
window.addEventListener("DOMContentLoaded", function () {
    const savedSize = getCookie("fontsize") || "16";
    const savedColor = getCookie("fontcolor") || "#000000";

    fontSize.value = savedSize;
    fontColor.value = savedColor;

    applyPreferences(savedSize, savedColor);
});