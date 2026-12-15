# Vídeos do Google Drive dentro do site

1. Abra o vídeo no Google Drive. Confira se o processamento terminou.
2. Em Compartilhar, configure o acesso para o público pretendido. Para acesso público sem login, use Qualquer pessoa com o link, se permitido pela conta.
3. Copie o link de compartilhamento do arquivo (não o link da pasta).
4. No script.js, preencha a chave correspondente em const VIDEOS.

Exemplo ilustrativo — substitua ID_DO_VIDEO pelo arquivo REAL:
```js
const VIDEOS = {
  html: "https://drive.google.com/file/d/ID_DO_VIDEO/view?usp=sharing",
  "tcc-1": "",
};
```
Mantenha o objeto completo existente no script.js. As chaves vazias mostram Vídeo ainda não disponível.
O site transforma o link no endereço /preview e exibe um iframe na própria página.
Links /file/d/ID/preview, /open?id=ID e /uc?id=ID também são aceitos. A chave resourcekey é preservada.
Use HTTPS e o domínio drive.google.com. Links de pastas, YouTube e outras plataformas não são aceitos nesta versão.

## Chaves
boas-vindas; doctype, html, head, title, body, p; recursos; tcc-1 até tcc-8; tcc-REFERÊNCIAS.

## Conferir
- Faça Commit & Push pelo Codespaces, abra o site e reproduza o vídeo dentro da página.
- Teste no computador e no celular, inclusive com um perfil que represente o público.
- Confira reprodução, pausa, tela cheia e compreensão da sinalização.
- Se o Drive pedir acesso, revise as permissões do arquivo. O código do site não contorna restrições do Drive.
- Se o vídeo não estiver pronto, aguarde o processamento no Drive.
- Trocar de seção interrompe o player; ao voltar, a posição reinicia.

Não é necessário enviar os arquivos MOV/MP4 ao GitHub. Os links individuais dos vídeos ainda precisam ser fornecidos pela equipe.
