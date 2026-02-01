document.addEventListener("DOMContentLoaded", () => {
  console.log("Zoobra website loaded");

  // Highlight active link
  const links = document.querySelectorAll(".nav a");
  links.forEach(link => {
    if (link.href === window.location.href) {
      link.style.textDecoration = "underline";
    }
  });
});
