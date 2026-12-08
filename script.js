
// Welcome message in the browser console
console.log("Welcome to my personal portfolio!");

// Display current year in footer
const footer = document.querySelector("footer p");

footer.innerHTML =
    `© ${new Date().getFullYear()} Your Name. All Rights Reserved.`;

// Smooth navigation
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigating to: " + this.textContent);
    });
});
