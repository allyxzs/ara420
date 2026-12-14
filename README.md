<div align="center">
  <img src="public/assets/ara-420-logo.png" alt="ARA 420" width="420" />
  <h1>ARA 420 Studio</h1>
  <p><strong>Ideias viram peças. Peças viram histórias.</strong></p>
  <p>Um estúdio visual direto no navegador para criar posts, stories, convites e muito mais.</p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/Fabric.js-6-9B59B6?style=flat-square" alt="Fabric.js 6" />
  <img src="https://img.shields.io/badge/Export-PNG-FF795B?style=flat-square" alt="Export PNG" />
  <img src="https://img.shields.io/badge/Licen%C3%A7a-MIT-2ea44f?style=flat-square" alt="Licença MIT" />
</div>

## Veja a criação em movimento

<p align="center"><img src="docs/creative-preview.gif" alt="Demonstração animada dos modelos e ferramentas de edição" width="92%" /></p>

## Um espaço simples para criar

O ARA 420 Studio reúne uma tela de edição limpa e ferramentas essenciais para você transformar uma ideia em uma arte pronta para compartilhar. Comece por um modelo ou monte sua composição do zero: cada elemento pode ser movido, ajustado e reorganizado.

<p align="center"><img src="docs/editor-preview.svg" alt="Prévia do editor ARA 420 Studio" width="100%" /></p>

## O que você pode fazer

| Recurso | Como ajuda |
| --- | --- |
| Modelos prontos | Comece com composições para posts, stories e frases |
| Editor de arrastar | Posicione textos, formas e imagens diretamente na tela |
| Camadas | Selecione elementos e altere a ordem da composição (trazer para frente / enviar para trás) |
| Personalização | Ajuste texto, cor, fonte e tamanho do elemento selecionado |
| Imagens próprias | Adicione fotos e ilustrações do seu dispositivo |
| Tamanhos de arte | Alterne entre post quadrado (1080 × 1080), story vertical (1080 × 1920) e paisagem (1200 × 675) |
| Exportação PNG | Baixe a arte em PNG renderizado com ampliação ×3 sobre o canvas de edição |
| Privacidade local | O editor roda no navegador e não exige conta (detalhes abaixo) |

## Modelos incluídos

- **Sunset vibes** — cores quentes e clima de fim de tarde.
- **Matcha break** — composição leve para uma pausa tranquila.
- **Live tonight** — arte vibrante para divulgar um evento.
- **Good things** — layout editorial para frases e lembretes.

<p align="center"><img src="docs/template-gallery.svg" alt="Galeria de modelos do ARA 420 Studio" width="88%" /></p>

## Como o fluxo funciona

<p align="center"><img src="assets/grafico.svg" alt="Diagrama do fluxo do ARA 420: modelos e uploads, canvas Fabric.js, personalização e exportação PNG local" width="100%" /></p>

## Como rodar (testado)

Pré-requisito: Node.js com npm (o CI usa Node 22; o build foi verificado localmente com `npm ci`, testes e `npm run build`).

```bash
npm ci        # ou: npm install
npm run dev
```

Abra **http://127.0.0.1:4200** — a porta 4200 é fixa (`vite.config.js`, `strictPort`, só `127.0.0.1`; se estiver ocupada, o Vite avisa em vez de trocar de porta).

Versão otimizada e prévia dela (também na porta 4200):

```bash
npm run build
npm run preview
```

## Testes

```bash
npm test
```

Testes de fumaça com o test runner do próprio Node (`node --test tests/smoke.test.mjs`, sem dependência extra): arquivos essenciais e licença, porta/dependências, GIF único no topo do README e presença dos modelos, do upload local (`FileReader`) e da exportação PNG no código — incluindo a ausência de `localStorage`/`sessionStorage`/`fetch` no editor. O CI (`.github/workflows/ci.yml`, `ubuntu-24.04`) roda `npm ci`, `npm test` e o build real a cada push e pull request.

## Privacidade e rede

- A edição é **local no navegador**: não há servidor do projeto, conta, banco de dados nem envio da sua arte ou das imagens enviadas — a imagem escolhida é lida com `FileReader` e fica na página; o PNG é gerado e baixado localmente.
- Nada é salvo em `localStorage`, `sessionStorage` ou cookies: recarregar a página descarta o design em andamento.
- A única chamada de rede da página é o **Google Fonts** (`src/styles.css` importa DM Sans/Manrope de `fonts.googleapis.com`). Sem internet, o editor funciona com as fontes do sistema. Os selos (badges) deste README também são imagens externas do shields.io, mas só aparecem aqui no GitHub, não no app.

## Estrutura

```text
ara420/
├── assets/grafico.svg        Diagrama do fluxo de criação
├── docs/                     GIF de demonstração e prévias (SVG)
├── public/assets/            Logo do projeto
├── src/
│   ├── main.jsx              Interface e lógica do editor (React + Fabric.js)
│   └── styles.css            Layout responsivo e identidade visual
├── tests/smoke.test.mjs      Testes de fumaça (node --test)
├── index.html
├── vite.config.js            React + porta fixa 4200
├── package.json
├── CHANGELOG.md
└── LICENSE                   MIT
```

## Limitações atuais

- Uma página por design e sem salvar/autossalvar: exporte o PNG antes de fechar ou recarregar.
- Os botões de desfazer/refazer e o controle de zoom da barra inferior ainda são apenas visuais (o Fabric.js não traz histórico embutido e o zoom não escala o canvas nesta versão).
- A busca/chips de modelos e o botão de tela cheia também são decorativos por enquanto.
- Trocar o tamanho da arte redimensiona o canvas, mas não refaz o layout: elementos podem precisar de reposicionamento manual.
- O PNG sai com ampliação ×3 do canvas de edição (540 px de largura), e não exatamente nas dimensões nominais exibidas (1080 × 1080 etc.).

## Tecnologias

- React 18
- Fabric.js 6 para edição e composição no canvas
- Vite 5 para desenvolvimento e build

## Licença

[MIT](LICENSE) — Copyright (c) 2026 allyxzs.

<div align="center">
  <sub>ARA 420 Studio · Crie do seu jeito.</sub>
</div>
