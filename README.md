# Glossário HTML em Libras - Medllin Vitória Boichico

Protótipo acadêmico do IFPR, Campus Telêmaco Borba. Orientadora: Ana Paula Costacurta.

## Publicar usando GitHub Codespaces
1. Extraia Librario-ifpr.zip. Crie glossario-libras-ifpr no GitHub com README inicial.
2. Abra Code > Codespaces > Create codespace on main.
3. Arraste o CONTEÚDO da pasta site para a raiz do Explorer do Codespaces, incluindo documentos.
4. Em Source Control, prepare as alterações (+), digite Publicar prototipo e selecione Commit & Push.
5. Confira os arquivos na main do repositório no GitHub.
6. Em Settings > Pages: Deploy from a branch > main > /(root) > Save.
7. Confira o endereço publicado e pare o Codespaces quando terminar.
Use o manual visual entregue junto ao pacote. O site não exige compilação.

## Arquivos
- index.html: estrutura e seções.
- Style.css: toda a estilização CSS (S maiúsculo).
- script.js: apenas os links dos vídeos do Google Drive.
- foto.js: configuração e carregamento da foto da equipe.
- textos.js: textos do TCC e entradas do glossário.
- funcoes.js: navegação, iframe e inicialização.
- documentos/: PDF resumido do TCC.
- VIDEOS_EXTERNOS.md: instruções para cadastrar os links dos vídeos.

## Pendências de conteúdo
Os vídeos da estudante não acompanharam este pacote. Não há vídeos incorporados.
Os textos curtos do glossário são demonstrativos do protótipo anterior. Substitua-os pelos textos revisados da obra de Henrique Castro, indicando páginas e distinguindo reprodução e adaptação. Não são citações literais verificadas.
O TCC resume a situação relatada do projeto; a disponibilidade dos vídeos na versão original não significa que os arquivos estejam neste ZIP.
Complete nome da autora, créditos da intérprete e referência de Castro.
A seção Recursos mantém modelo a preencher; não inventa produtos selecionados.
A aba Sua opinião e o formulário de respostas foram retirados da versão atual.

## Edição
Edite o objeto VIDEOS em script.js conforme VIDEOS_EXTERNOS.md. Use URLs completas https:// de plataformas externas.
Os textos das seções acadêmicas ficam no objeto TCC e as entradas do glossário em TERMS, ambos no arquivo textos.js.
VLibras é complementar: depende de conexão externa e deverá ser verificado na publicação final.
O site não declara conformidade integral com WCAG nem validação especializada.

## Verificação
Abra index.html ou sirva esta pasta com um servidor local. Confira as seis abas, os termos, o menu do TCC e a versão móvel. Após publicar, confira os links externos dos vídeos e o VLibras.

## Ficha de referência - dissertação
CASTRO, Henrique de. Glossário de sinais HTML em Libras: uma abordagem pela comunicabilidade das pessoas surdas. 2025. 133 f. Dissertação (Mestrado Profissional em Diversidade e Inclusão) – Universidade Federal Fluminense, 2025.
Registro RiUFF: https://app.uff.br/riuff/handle/1/37525
Registro eduCapes: https://educapes.capes.gov.br/handle/capes/1055881
Ano: 2025, conforme dc.date.issued (26/03/2025). Extensão: 133 folhas. Conferir as páginas dos termos no original.

## Código-fonte do Librário IFPR
BOICHICO, Medllin Vitória. Librário IFPR: código-fonte do glossário HTML em Libras. Telêmaco Borba, 2026. Protótipo de site educacional. Repositório GitHub: glossario-libras-ifpr. Disponível em: https://github.com/medllinvitoria-sys/glossario-libras-ifpr.
Autoria acadêmica: Medllin Vitória Boichico. Orientação e primeiro protótipo: Ana Paula Costacurta, com apoio do ChatGPT.
Protótipo: https://medllinvitoria-sys.github.io/glossario-libras-ifpr/
Endereços informados pela equipe; disponibilidade pública a conferir.


## Foto da equipe
O bloco Quem participou do projeto aparece após a conclusão, na seção Conheça o TCC. Cadastre a foto e os créditos em FOTO_EQUIPE no foto.js. Instruções em FOTO_EQUIPE.md. A foto real está incluída em imagens/equipe.webp e configurada em foto.js.

## Vídeos do Google Drive incorporados
Preencha VIDEOS no início de script.js com os links de compartilhamento de cada vídeo do Google Drive.
O site converte /file/d/ID/view para /file/d/ID/preview e cria um iframe responsivo na própria página.
Também aceita links /open?id=ID e preserva resourcekey quando informado. Não há redirecionamento automático para outra aba.
Confira as permissões de visualização e se o vídeo terminou de processar no Drive. Teste com um perfil do público do site.
Ao mudar de seção ou de termo, o player é removido para interromper a reprodução. Ao voltar, o vídeo reinicia.
Leia VIDEOS_EXTERNOS.md. Não é necessário enviar os arquivos de vídeo ao GitHub.

## Tradução e interpretação de Libras–Português
Neuli da Luz Cordeiro dos Santos.

## Separação dos scripts
Carregue todos os arquivos na ordem já definida em index.html: script.js, foto.js, textos.js, funcoes.js. Use defer; não use async.
O link do vídeo doctype informado pela equipe já está em script.js. Os demais campos continuam prontos para preenchimento.
Ao atualizar a versão anterior, envie index.html e os quatro arquivos .js ao repositório. Preserve os arquivos de imagem, os documentos e Style.css.
Textos fixos de títulos, créditos e navegação continuam em index.html. O conteúdo dinâmico do TCC e do glossário está em textos.js.
