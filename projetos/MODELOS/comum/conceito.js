/*
  Projeto conceito — usado pelos 3 sites de demonstração.
  - Coloca a faixa "projeto conceito" no topo da página.
  - Nos botões com a classe .js-demo-cta, mostra um aviso em vez de abrir
    um WhatsApp de um negócio que não existe.
  O <body> precisa ter data-projeto="Nome do projeto" e data-negocio="a barbearia".
*/
(function () {
  const WHATSAPP = "5521969911201";
  const projeto = document.body.dataset.projeto || "este projeto";
  const negocio = document.body.dataset.negocio || "do negócio";

  const linkContato =
    "https://wa.me/" + WHATSAPP + "?text=" +
    encodeURIComponent("Olá! Vi o projeto conceito " + projeto + " no site do Rio Web Studio e quero um site assim.");

  // Faixa do topo
  const faixa = document.createElement("div");
  faixa.className = "conceito-faixa";
  faixa.innerHTML =
    "<span><strong>Projeto conceito:</strong> negócio fictício criado pelo Rio Web Studio.</span>" +
    '<a href="../../#projetos">← Voltar ao portfólio</a>';
  document.body.prepend(faixa);

  // Aviso dos botões
  const aviso = document.createElement("div");
  aviso.className = "conceito-aviso";
  aviso.setAttribute("role", "dialog");
  aviso.setAttribute("aria-live", "polite");
  aviso.setAttribute("aria-label", "Aviso de projeto conceito");
  aviso.innerHTML =
    '<button class="conceito-aviso__fechar" type="button" aria-label="Fechar aviso">×</button>' +
    "<p><strong>Isto é um projeto conceito.</strong> No site de verdade, este botão abriria o WhatsApp " + negocio + ".</p>" +
    '<a class="conceito-aviso__btn" target="_blank" rel="noopener" href="' + linkContato + '">Quero um site assim</a>';
  document.body.appendChild(aviso);

  let timer;
  function abrir() {
    aviso.classList.add("is-open");
    clearTimeout(timer);
    timer = setTimeout(fechar, 9000);
  }
  function fechar() {
    aviso.classList.remove("is-open");
  }

  aviso.querySelector(".conceito-aviso__fechar").addEventListener("click", fechar);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fechar();
  });

  document.querySelectorAll(".js-demo-cta").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      abrir();
    });
  });
})();
