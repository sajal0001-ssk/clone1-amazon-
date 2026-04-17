const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.onclick = () => {
  navLinks.style.display =
    navLinks.style.display === "flex" ? "none" : "flex";
};