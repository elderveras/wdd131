// WDD 131 - Semana 02: Álbum de Templos (JavaScript)

const currentyear = document.querySelector("#currentyear");
if (currentyear) {
  currentyear.textContent = new Date().getFullYear();
}

const lastModified = document.querySelector("#lastModified");
if (lastModified) {
  lastModified.textContent = `Última Modificação: ${document.lastModified}`;
}

const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    const aberto = navMenu.classList.toggle("aberto");
    menuBtn.textContent = aberto ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(aberto));
  });
}
