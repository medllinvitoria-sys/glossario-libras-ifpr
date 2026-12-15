"use strict";

// Preencha os dados da foto real da equipe. Foto incluída: url: "imagens/equipe.webp".
// Não identifique a ordem das pessoas sem conferir a fotografia.
const FOTO_EQUIPE = {
  url: "imagens/equipe.webp",
  descricao:
    "Medllin Vitória Boichico com a intérprete Neuli da Luz Cordeiro dos Santos e a orientadora Ana Paula Costacurta.",
  legenda: "Equipe do projeto Librário IFPR: Medllin Vitória Boichico, Neuli da Luz Cordeiro dos Santos (tradutora e intérprete de Libras–Português) e Ana Paula Costacurta (orientadora).",
  nomeInterprete: "Neuli da Luz Cordeiro dos Santos",
};

function prepararFotoEquipe() {
  const imagem = document.getElementById("equipe-imagem");
  const pendente = document.getElementById("equipe-foto-pendente");
  const legenda = document.getElementById("equipe-legenda");
  if (FOTO_EQUIPE.nomeInterprete.trim()) {
    document.getElementById("equipe-interprete").textContent =
      FOTO_EQUIPE.nomeInterprete.trim();
  }
  if (!FOTO_EQUIPE.url.trim()) return;
  imagem.alt = FOTO_EQUIPE.descricao.trim();
  imagem.addEventListener("load", () => {
    imagem.hidden = false;
    pendente.hidden = true;
    legenda.textContent = FOTO_EQUIPE.legenda.trim();
    legenda.hidden = !legenda.textContent;
  });
  imagem.addEventListener("error", () => {
    imagem.hidden = true;
    pendente.hidden = false;
    legenda.hidden = true;
  });
  imagem.src = FOTO_EQUIPE.url.trim();
}
