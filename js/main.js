/* =========================================================
   Rio Web Studio — interações
   ========================================================= */

// Número do WhatsApp (com código do país e DDD, só números)
const WHATSAPP = "5521969911201";
const MENSAGEM_PADRAO = "Olá! Vim pelo site do Rio Web Studio e quero um orçamento.";

function linkWhatsApp(texto) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

// Coloca a mensagem pronta em todos os botões de WhatsApp
document.querySelectorAll(".js-whatsapp").forEach((el) => {
  el.href = linkWhatsApp(MENSAGEM_PADRAO);
});

// ---------- Topo: muda o fundo ao rolar ----------
const header = document.getElementById("header");
const atualizarHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
atualizarHeader();
window.addEventListener("scroll", atualizarHeader, { passive: true });

// ---------- Menu do celular ----------
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

function fecharMenu() {
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menu");
  document.body.style.overflow = "";
}

toggle.addEventListener("click", () => {
  const aberto = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(aberto));
  toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  document.body.style.overflow = aberto ? "hidden" : "";
});

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", fecharMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("is-open")) fecharMenu();
});

// ---------- Animações ao rolar ----------
const reveals = document.querySelectorAll(".reveal");

// Pequeno atraso em sequência para itens lado a lado
document.querySelectorAll(".services, .projects, .steps, .checklist").forEach((grupo) => {
  grupo.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--delay", `${i * 0.08}s`));
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

// ---------- Destaca no menu a seção atual ----------
const links = document.querySelectorAll(".nav__link");
const secoes = [...links].map((l) => document.querySelector(l.getAttribute("href")));

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  secoes.forEach((s) => s && spy.observe(s));
}

// ---------- Formulário → WhatsApp ----------
const form = document.getElementById("form-contato");
const nome = document.getElementById("nome");
const erroNome = document.getElementById("erro-nome");

nome.addEventListener("input", () => {
  erroNome.textContent = "";
  nome.removeAttribute("aria-invalid");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const valorNome = nome.value.trim();
  if (!valorNome) {
    erroNome.textContent = "Escreve o seu nome para eu saber com quem estou falando.";
    nome.setAttribute("aria-invalid", "true");
    nome.focus();
    return;
  }

  const negocio = form.negocio.value;
  const mensagem = form.mensagem.value.trim();

  let texto = `Olá! Meu nome é ${valorNome}.`;
  if (negocio) texto += `\nTenho um negócio do tipo: ${negocio}.`;
  if (mensagem) texto += `\n\n${mensagem}`;
  texto += "\n\nVim pelo site do Rio Web Studio e quero um orçamento.";

  window.open(linkWhatsApp(texto), "_blank", "noopener");
});

// ---------- Ano no rodapé ----------
document.getElementById("ano").textContent = new Date().getFullYear();
