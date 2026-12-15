"use strict";

// Navegação, player do Drive e inicialização do site.
function drivePreview(raw) {
  try {
    const url = new URL(raw);
    if (url.hostname !== "drive.google.com" || url.protocol !== "https:")
      return null;
    const match = url.pathname.match(/^\/file\/d\/([a-zA-Z0-9_-]+)(?:\/|$)/);
    const id = match ? match[1] : url.searchParams.get("id");
    if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) return null;
    const preview = new URL(
      "https://drive.google.com/file/d/" + id + "/preview",
    );
    const resourceKey = url.searchParams.get("resourcekey");
    if (resourceKey) preview.searchParams.set("resourcekey", resourceKey);
    return preview.href;
  } catch {
    return null;
  }
}
function showVideo(container, key, label) {
  container.replaceChildren();
  container.classList.remove("ready", "has-embed");
  container.removeAttribute("role");
  container.removeAttribute("aria-label");
  const title = document.createElement("strong");
  title.textContent = label;
  container.append(title);
  const raw = typeof VIDEOS[key] === "string" ? VIDEOS[key].trim() : "";
  if (!raw) {
    const status = document.createElement("span");
    status.textContent = "Vídeo ainda não disponível.";
    container.append(status);
    return;
  }
  const preview = drivePreview(raw);
  if (!preview) {
    const status = document.createElement("span");
    status.textContent =
      "O endereço deste vídeo precisa ser corrigido pela equipe. Use o link de compartilhamento do Google Drive.";
    container.append(status);
    return;
  }
  const frame = document.createElement("iframe");
  frame.src = preview;
  frame.dataset.previewSrc = preview;
  frame.title = label + " — player do Google Drive";
  frame.loading = "lazy";
  frame.allow = "fullscreen";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  const note = document.createElement("p");
  note.className = "small";
  note.textContent =
    "Use os controles do vídeo para reproduzir, pausar ou ampliar. Se houver solicitação de acesso, consulte a equipe do projeto.";
  container.classList.add("has-embed");
  container.append(frame, note);
}
// Retira o player das seções ocultas para interromper a reprodução.
// A posição do vídeo reinicia ao voltar à seção.
function syncVideoFrames() {
  document.querySelectorAll("iframe[data-preview-src]").forEach((frame) => {
    const panel = frame.closest("[data-panel]");
    if (panel && panel.hidden) {
      frame.removeAttribute("src");
    } else if (!frame.hasAttribute("src")) {
      frame.src = frame.dataset.previewSrc;
    }
  });
}
const root = document.getElementById("glossario-wf");
function page(id, moveFocus = true) {
  if (!root.querySelector('[data-panel="' + id + '"]')) id = "inicio";

  root
    .querySelectorAll("[data-panel]")
    .forEach((e) => (e.hidden = e.dataset.panel !== id));
  root
    .querySelectorAll("[data-page]")
    .forEach((e) =>
      e.setAttribute("aria-pressed", String(e.dataset.page === id)),
    );
  syncVideoFrames();
  if (moveFocus) {
    document.getElementById("wf-conteudo").focus();
    window.scrollTo(0, 0);
  }
}
root.querySelectorAll("[data-page],[data-go]").forEach((b) =>
  b.addEventListener("click", () => {
    const id = b.dataset.page || b.dataset.go;
    history.replaceState(null, "", "#" + id);
    page(id);
  }),
);
window.addEventListener("hashchange", () => {
  const id = location.hash.slice(1);
  if (root.querySelector('[data-panel="' + id + '"]')) page(id);
});
function term(i) {
  const t = TERMS[i];

  document.getElementById("wf-termo").textContent =
    (i === 0 ? "<!DOCTYPE html>" : "<" + t[0] + ">") + " — " + t[1];
  document.getElementById("wf-def").textContent = t[2];
  document.getElementById("wf-code").textContent = t[3];
  showVideo(document.getElementById("wf-video"), t[0], t[0] + " em Libras");
  root
    .querySelectorAll("[data-term]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(Number(b.dataset.term) === i)),
    );
}
TERMS.forEach((t, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.term = i;
  b.textContent = t[0];
  b.addEventListener("click", () => term(i));
  root.querySelector("[data-termbuttons]").append(b);
});
function section() {
  const key = document.getElementById("wf-secao").value;
  document.getElementById("equipe-projeto").hidden = key !== "8";

  document.getElementById("wf-tcc-title").textContent =
    TCC[key].title + " em Libras";
  document.getElementById("wf-tcc-text").innerHTML = TCC[key].html;
  showVideo(
    document.getElementById("tcc-video"),
    "tcc-" + key,
    TCC[key].title + " em Libras",
  );
}
document.getElementById("wf-secao").addEventListener("change", section);
root
  .querySelectorAll("[data-video]")
  .forEach((c) => showVideo(c, c.dataset.video, "Apresentação em Libras"));
prepararFotoEquipe();
term(1);
section();
page(location.hash.slice(1), false);
// VLibras exige internet. A indisponibilidade não impede a navegação.
const vl = document.createElement("script");
vl.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
vl.onload = () => {
  if (window.VLibras) new window.VLibras.Widget("https://vlibras.gov.br/app");
};
document.body.append(vl);
