"use strict";
// Cole os links completos dos vídeos hospedados fora do site.
// Exemplo: html: "https://www.youtube.com/watch?v=ID_DO_VIDEO"
// Deixe vazio enquanto não houver um link. Não use caminhos locais.
const VIDEOS = {
  "boas-vindas": "",
  doctype: "https://drive.google.com/file/d/1lOC4jLlxqp4WlXIu2FN39MgNWjVVJbtZ/view?usp=drive_link",
  html: "https://drive.google.com/file/d/1FMJX6KPQHLo5Dy6B4HpcgN1Od9KtOjg5/view?usp=sharing",
  head: "https://drive.google.com/file/d/1p6zuj493xsN6cHvNKqjn3gvPwBsyLjwR/view?usp=drive_link",
  title: "https://drive.google.com/file/d/1KkPwTOCk-1vpR7VFpAvHqW5ed0_36YNv/view?usp=drive_link",
  body: "https://drive.google.com/file/d/1eNt1_YGaPejMuOd7VvBn4nfdacjLuZyk/view?usp=sharing",
  p: "https://drive.google.com/file/d/1VN4vDwoRK129DZUDjN7IrRrdOp6Jof2v/view?usp=drive_link",
  recursos: "",
  "tcc-1": "",
  "tcc-2": "",
  "tcc-3": "",
  "tcc-4": "",
  "tcc-5": "",
  "tcc-6": "",
  "tcc-7": "",
  "tcc-8": "",
  "tcc-REFERÊNCIAS": "",
};
// Preencha os dados da foto real da equipe. Ex.: url: "imagens/equipe.jpg".
// Não identifique a ordem das pessoas sem conferir a fotografia.
const FOTO_EQUIPE = {
  url: "imagens/equipe.jpg",
  descricao:
    "Medllin Vitória Boichico com a intérprete de Libras Neuli da Luz Cordeiro dos Santos e a orientadora Ana Paula Costacurta.",
  legenda: "Registro da equipe do projeto Librário IFPR.",
  nomeInterprete: "",
};
const TCC = {
  1: {
    title: "1 Introdução",
    html: "<p>O estudo de Tecnologias Web envolve termos e estruturas de HTML, linguagem utilizada para organizar o conteúdo de páginas web. O acesso a explicações desses conteúdos também em Libras constitui uma necessidade considerada neste projeto.</p><p>Durante a orientação do TCC, foram relatadas dificuldades na leitura de materiais em português e inglês e no acesso a conteúdos técnicos. A partir dessa experiência, foi proposta a organização de um site com textos em português e vídeos em Libras.</p><p>O trabalho de Henrique Castro, “Glossário de sinais HTML em Libras: uma abordagem pela comunicabilidade das pessoas surdas”, foi utilizado como fonte dos sinais e das explicações do glossário inicial (Castro, 2025). A contribuição deste TCC está na organização do protótipo e na apresentação desses conteúdos pela autora, com os apoios descritos no método.</p><p>A pergunta que orientou o trabalho foi: como organizar um protótipo de site com conteúdos em português e Libras para consulta de termos iniciais de HTML e apresentação do TCC? O público pretendido é formado por estudantes surdos do ensino médio técnico em informática de Telêmaco Borba.</p>",
  },
  2: {
    title: "2 Objetivos",
    html: "<h3>2.1 Geral</h3><p>Desenvolver um protótipo de site educacional com conteúdos em português e Libras, reunindo um glossário inicial de HTML, a apresentação do TCC e um espaço destinado a recursos de apoio para pessoas surdas.</p><h3>2.2 Específicos</h3><ul><li>Identificar dificuldades na consulta aos materiais.</li><li>Organizar seis entradas com indicação das fontes.</li><li>Produzir vídeos em Libras para acompanhar os textos.</li><li>Estruturar o site e integrar o VLibras.</li><li>Registrar limitações e melhorias futuras.</li></ul>",
  },
  3: {
    title: "3 Método Adotado",
    html: "<p>O trabalho constitui um projeto de desenvolvimento tecnológico com finalidade educacional. Foram realizadas atividades de levantamento de materiais, organização dos conteúdos e elaboração de um protótipo. Os registros de dificuldades de acesso orientaram a proposta de interface.</p><p>Inicialmente, foi realizada pela orientadora uma busca exploratória no Google sobre glossários de informática em Libras. Os links selecionados foram organizados em um documento. Foi realizado o acesso aos materiais com apoio da intérprete, acompanhado do registro das dificuldades encontradas. Essa busca não constituiu uma revisão sistemática da literatura.</p><p>Foram selecionados doctype, html, head, title, body e p, por integrarem os primeiros conteúdos ensinados sobre a estrutura básica de uma página web. Os sinais e os textos explicativos foram obtidos no trabalho de Henrique Castro. Não foram criados novos sinais neste projeto.</p><p>A organização metodológica e a elaboração do primeiro protótipo foram realizadas pela orientadora, com auxílio do ChatGPT na redação e na geração do código. A participação da autora ocorreu na exploração dos materiais, na preparação dos conteúdos e na gravação dos vídeos em Libras, com apoio da intérprete. As propostas geradas com inteligência artificial permaneceram sujeitas à seleção e revisão da orientadora.</p><p>Foi preparado um espaço denominado “Sua opinião” para registrar a experiência de uso do protótipo. A atividade prevê sua exploração pela autora, o preenchimento das perguntas, o download das respostas em TXT e a entrega pelo Google Classroom. Não são apresentados resultados dessa avaliação, pois não foi confirmado o recebimento das respostas.</p><p>A verificação prevê conferir links, vídeos, navegação por teclado, contraste e apresentação em computador e celular. As WCAG 2.2 foram adotadas como referência para o planejamento, sem declaração de conformidade integral (W3C, 2024).</p><p>O site é um protótipo inicial. Os vídeos desta versão não foram editados. Em etapas futuras, deverão ser revisados ou regravados e avaliados por profissionais de informática e Libras, preferencialmente com participação de pessoas surdas.</p><p>Os arquivos originais foram informados em formato MOV. A reprodução deverá ser conferida nos navegadores utilizados. A preparação de uma versão MP4 com H.264 poderá ampliar a compatibilidade. A conversão não foi realizada neste pacote.</p>",
  },
  4: {
    title: "4 Levantamento De Dados",
    html: "<h3>4.1 Materiais existentes e dificuldades de acesso</h3><p>O levantamento reuniu glossários, sites, vídeos e publicações sobre Libras e informática. Durante a consulta, foram registradas dificuldades de acesso, consideradas no planejamento do produto. Esses registros representam uma experiência individual e não permitem conclusões sobre todos os estudantes surdos.</p><p>Os materiais existentes foram utilizados como referências para a organização do site. O trabalho de Henrique Castro foi escolhido como fonte do glossário inicial. Os conteúdos selecionados correspondem ao início da disciplina de Tecnologias Web.</p><h3>4.2 Sistema proposto</h3><p>Foi proposta uma interface que reúna o glossário, o conteúdo do TCC e uma seção para recursos de apoio. Cada entrada do glossário associa um termo ou estrutura de HTML a uma explicação em português, um vídeo em Libras e um exemplo, quando pertinente.</p><p>A proposta permite consultar o trabalho por seções e prevê a inclusão de novos termos. Não foram definidos como requisitos o cadastro de usuários, a emissão de relatórios ou a coleta automática de respostas.</p>",
  },
  5: {
    title: "5 Análise",
    html: "<h3>5.1 Necessidades e requisitos</h3><p>Foram definidos como requisitos a navegação simples, os títulos claros, a proximidade entre textos e vídeos, o acesso pelo celular e a identificação das fontes. Também foram previstos controles de reprodução e ausência de início automático dos vídeos.</p><h3>5.2 Principais formas de uso</h3><p>O visitante poderá acessar o glossário, escolher um termo e consultar o conteúdo correspondente. Na seção “Conheça o TCC”, poderá selecionar uma parte do trabalho. A seção “Recursos de apoio” foi reservada à apresentação de produtos e ferramentas, com finalidade, acesso, fonte e limitações.</p><p>No protótipo, a aba “Sua opinião” permite registrar observações e baixar um arquivo TXT. Não há envio automático das respostas. Sua entrega deverá ocorrer pelo meio indicado na atividade.</p>",
  },
  6: {
    title: "6 Projeto Do Sistema E Arquitetura",
    html: "<h3>6.1 Organização da interface</h3><p>O protótipo foi organizado nas seções Início, Glossário, Conheça o TCC, Recursos de apoio e Fontes e continuidade. Foi acrescentada a aba Sua opinião para a apreciação da proposta.</p><p>A página inicial apresenta o projeto e os acessos às seções, sem repetir a lista de termos. Na seção “Conheça o TCC”, o menu funciona como índice. Não foram previstas páginas próprias para elementos pré-textuais ou sumário na interface do site.</p><h3>6.2 Tecnologias e componentes</h3><p>A versão preparada para publicação utiliza HTML para a estrutura, CSS para a apresentação visual e JavaScript para a navegação e o download das respostas. Trata-se de um site estático, sem banco de dados no servidor.</p><p>Foi incluído o script oficial do VLibras como ferramenta complementar. A tradução automática não substitui os vídeos revisados em Libras, e seu funcionamento deverá ser conferido no endereço definitivo (Brasil, s.d.).</p><h3>6.3 Conteúdos e ampliação</h3><p>Os textos, exemplos e espaços dos vídeos foram organizados por seção. A ampliação dependerá da preparação de novas entradas, da indicação das fontes e da revisão técnica e linguística. Não foi implementado um painel de administração.</p>",
  },
  7: {
    title: "7 Implantação",
    html: "<h3>7.1 Disponibilização do protótipo</h3><p>Foi disponibilizada uma versão navegável para apresentação da proposta. Também foi gerado um pacote estático para publicação no GitHub Pages. A implantação exige os arquivos do site, acesso à internet e um navegador. O endereço de publicação informado pela equipe é https://medllinvitoria-sys.github.io/glossario-libras-ifpr/.</p><h3>7.2 Revisões previstas</h3><p>As próximas verificações incluem a reprodução dos vídeos, os links, a apresentação em diferentes telas e o uso do VLibras. Os ajustes identificados deverão ser registrados antes de uma nova versão.</p><h3>7.3 Resultados preliminares</h3><p>Foi desenvolvido um protótipo de site educacional que reúne a apresentação do projeto, o glossário HTML, as seções do TCC e um espaço destinado a recursos de apoio para pessoas surdas.</p><p>O glossário inicial contempla seis termos e estruturas: doctype, html, head, title, body e p. Os sinais e as explicações têm como fonte o trabalho de Henrique Castro. Os vídeos em Libras foram gravados pela autora e disponibilizados, nesta primeira versão, sem edição.</p><p>Também foram incluídos o script do VLibras e um instrumento para registrar opiniões sobre a proposta. A disponibilização desses recursos constitui um resultado de desenvolvimento, sem equivaler à validação do produto.</p><p>Ainda são necessárias a revisão dos vídeos, a conferência de funcionamento e a avaliação especializada. Não foram comprovados efeitos sobre a aprendizagem ou benefícios para outros estudantes.</p>",
  },
  8: {
    title: "8 Conclusão",
    html: "<p>O trabalho resultou em um protótipo de site com conteúdos em português e Libras. A proposta reúne um glossário inicial de HTML, a apresentação do TCC e uma seção destinada a recursos de apoio para pessoas surdas.</p><p>A organização do produto considerou dificuldades registradas na consulta a materiais digitais e contou com apoio da orientadora e da intérprete. O desenvolvimento permitiu estruturar uma primeira forma de apresentação dos conteúdos técnicos e do trabalho acadêmico.</p><p>A versão entregue ainda requer melhorias. Os vídeos deverão passar por edição ou nova gravação, e o site deverá ser avaliado por profissionais de informática e Libras, preferencialmente com participação de pessoas surdas. A verificação de acessibilidade também permanece como etapa de continuidade.</p><p>Futuramente, poderão ser incluídos novos termos e recursos. O uso por outros estudantes surdos constitui uma possibilidade a ser acompanhada, sem ser apresentado como resultado já demonstrado.</p>",
  },
  REFERÊNCIAS: {
    title: "Referências",
    html: '<h3>Dissertação de Henrique Castro</h3><p>CASTRO, Henrique de. Glossário de sinais HTML em Libras: uma abordagem pela comunicabilidade das pessoas surdas. 2025. 133 f. Dissertação (Mestrado Profissional em Diversidade e Inclusão) – Universidade Federal Fluminense, 2025.</p><p><a href="https://app.uff.br/riuff/handle/1/37525">Consultar registro no RiUFF</a> · <a href="https://educapes.capes.gov.br/handle/capes/1055881">Consultar registro no eduCapes</a>. Acesso em: 8 dez. 2026.</p><p>Fonte dos sinais e das explicações selecionados para o glossário. Ano de referência: 2025, conforme dc.date.issued do eduCapes. Extensão: 133 folhas. Conferir as páginas dos termos na obra original.</p><h3>Código-fonte do Librário IFPR</h3><p>BOICHICO, Medllin Vitória. Librário IFPR: código-fonte do glossário HTML em Libras. Telêmaco Borba, 2026. Protótipo de site educacional. Repositório GitHub: glossario-libras-ifpr. Disponível em: https://github.com/medllinvitoria-sys/glossario-libras-ifpr.</p><p>Autoria acadêmica: Medllin Vitória Boichico. Orientação e desenvolvimento do primeiro protótipo: Ana Paula Costacurta, com apoio do ChatGPT e revisão da orientação.</p><p>BRASIL. Governo Digital. <a href="https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras">VLibras</a>.</p><p>W3C. <a href="https://www.w3.org/TR/WCAG22/">Web Content Accessibility Guidelines (WCAG) 2.2</a>, 2024.</p><p>IFPR. Modelo de TCC de Informática. Campus Telêmaco Borba. Modelo fornecido pela orientação.</p><p><a href="https://github.com/medllinvitoria-sys/glossario-libras-ifpr">Código-fonte do Librário IFPR no GitHub</a></p><p><a href="https://medllinvitoria-sys.github.io/glossario-libras-ifpr/">Endereço de publicação do protótipo</a>. Endereços informados pela equipe; disponibilidade a conferir.</p>',
  },
};
const TERMS = [
  [
    "doctype",
    "Declaração do tipo de documento",
    "Indica ao navegador que o documento utiliza HTML moderno.",
    "<!DOCTYPE html>",
  ],
  [
    "html",
    "Documento HTML",
    "É o elemento raiz que reúne o conteúdo do documento.",
    '<html lang="pt-BR">\n  ...\n</html>',
  ],
  [
    "head",
    "Informações do documento",
    "Reúne informações sobre o documento, como o título.",
    "<head>\n  <title>Minha página</title>\n</head>",
  ],
  [
    "title",
    "Título da página",
    "Define o título apresentado na aba do navegador.",
    "<title>Minha página</title>",
  ],
  [
    "body",
    "Conteúdo da página",
    "Reúne o conteúdo apresentado na página.",
    "<body>\n  <p>Olá!</p>\n</body>",
  ],
  [
    "p",
    "Parágrafo",
    "Representa um parágrafo de texto.",
    "<p>Meu primeiro parágrafo.</p>",
  ],
];
function showVideo(container, key, label) {
  container.replaceChildren();
  container.classList.remove("ready");
  container.removeAttribute("role");
  container.removeAttribute("aria-label");
  const title = document.createElement("strong");
  title.textContent = label;
  container.append(title);
  const raw = typeof VIDEOS[key] === "string" ? VIDEOS[key].trim() : "";
  if (!raw) {
    const status = document.createElement("span");
    status.textContent = "Link do vídeo ainda não disponível.";
    container.append(status);
    return;
  }
  let url;
  try {
    url = new URL(raw);
    if (!["https:", "http:"].includes(url.protocol))
      throw new Error("URL inválida");
  } catch {
    const status = document.createElement("span");
    status.textContent =
      "O link deste vídeo precisa ser corrigido pela equipe.";
    container.append(status);
    return;
  }
  const link = document.createElement("a");
  link.href = url.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "video-external-link";
  link.textContent = "Assistir ao vídeo em Libras (abre em nova aba)";
  link.setAttribute(
    "aria-label",
    label + ". Assistir em site externo, abre em nova aba.",
  );
  const note = document.createElement("span");
  note.className = "small";
  note.textContent =
    "O vídeo será aberto na plataforma onde está hospedado. Volte a esta aba para continuar.";
  container.append(link, note);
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
prepararFotoEquipe();
term(1);
section();
page(location.hash.slice(1), false);
document.getElementById("op-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = [
    "Opinião sobre o protótipo",
    ...Array.from(new FormData(e.target), ([key, value]) => key + ": " + value),
  ].join("\n\n");
  const url = URL.createObjectURL(
    new Blob(["\ufeff" + text], { type: "text/plain;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "minha-opiniao-prototipo.txt";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.getElementById("op-status").textContent =
    "Download solicitado. Localize o TXT em Downloads e anexe à atividade no Google Classroom. As respostas não foram enviadas automaticamente.";
});
// VLibras exige internet. A indisponibilidade não impede a navegação.
const vl = document.createElement("script");
vl.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
vl.onload = () => {
  if (window.VLibras) new window.VLibras.Widget("https://vlibras.gov.br/app");
};
document.body.append(vl);
