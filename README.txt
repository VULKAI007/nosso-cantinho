NOSSO CANTINHO — PRIMEIRO ANO ❤️

ESTRUTURA DO PROJETO
- index.html: estrutura e conteúdo das páginas/seções.
- style.css: cores, fontes, espaçamentos, animações e layout responsivo.
- script.js: contador, carrossel de fotos, jogo da memória e corações animados.
- assets/: fotos usadas no site.

COMO USAR
1. Extraia o ZIP.
2. Abra a pasta "Nosso_Cantinho_1_Ano" no VS Code.
3. Coloque suas fotos na pasta "assets" usando os nomes listados abaixo.
4. Abra o arquivo index.html no navegador. Para testar, também pode usar a extensão Live Server do VS Code.

FOTOS ESPERADAS
Tela inicial e lembranças:
- foto-capa.jpg (opcional: imagem de fundo da tela inicial)
- foto-1.jpg
- foto-2.jpg
- foto-3.jpg
- foto-4.jpg
- foto-5.jpg

Seção "Suas versões" (três fotos por categoria):
- versao-dorminhoca-1.jpg, versao-dorminhoca-2.jpg, versao-dorminhoca-3.jpg
- versao-carnavalesca-1.jpg, versao-carnavalesca-2.jpg, versao-carnavalesca-3.jpg
- versao-estilosa-1.jpg, versao-estilosa-2.jpg, versao-estilosa-3.jpg
- versao-comida-1.jpg, versao-comida-2.jpg, versao-comida-3.jpg

As fotos não estão incluídas. Coloque os arquivos com esses nomes na pasta "assets". Se quiser usar outros nomes, altere os caminhos no index.html.

PERSONALIZAÇÃO
- Carta: procure por <article class="letter"> no index.html.
- Legendas: abra script.js e procure por "const photos".
- Data de início: abra script.js e procure por "const start" (configurada para 06/12/2025).
- Jogo: jogo da memória com oito pares de símbolos românticos; sua lógica está em script.js.
- Categorias e fotos de "Suas versões": procure pela seção com id="versoes" no index.html.

IMPORTANTE
Não renomeie nem mova style.css e script.js para fora da pasta principal, pois o index.html procura esses arquivos no mesmo diretório. A pasta assets deve continuar ao lado deles.

O projeto é estático: não usa login, banco de dados ou servidor próprio. Pode ser publicado na Vercel ou aberto localmente no navegador.
