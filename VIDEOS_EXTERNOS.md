# Cadastrar os vídeos externos

1. Hospede cada vídeo na plataforma escolhida pela equipe.
2. Copie o endereço de compartilhamento e confira se o público do site pode acessá-lo.
3. Abra script.js e localize const VIDEOS, no início do arquivo.
4. Cole a URL completa entre as aspas da chave correspondente.
5. Salve, faça Commit & Push no Codespaces e teste o botão no site publicado.

Exemplo de estrutura (substitua pelo link REAL):
```js
const VIDEOS = {
  "boas-vindas": "",
  html: "https://www.youtube.com/watch?v=ID_DO_VIDEO",
  "tcc-1": "",
};
```

Não copie o exemplo como se fosse um vídeo disponível. Use o objeto completo já existente no script.js.

## Chaves
- boas-vindas: apresentação da página inicial.
- doctype, html, head, title, body, p: termos do glossário.
- recursos: apresentação dos recursos de apoio.
- tcc-1 até tcc-8: seções do trabalho.
- tcc-REFERÊNCIAS: referências em Libras.

Deixe a URL vazia para exibir “Link do vídeo ainda não disponível”.
Cada botão abre uma nova aba, identificada no texto do botão.
Não use caminhos como videos/html.mov: os vídeos desta versão são acessados por links externos.
Teste cada link com uma conta/perfil que represente o público. Links com permissão restrita podem exigir login.
Não é necessário colocar arquivos MOV/MP4 na pasta do site. O texto em português permanece disponível no site.
