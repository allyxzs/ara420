# Changelog

## 2026-12-14

- README reorganizado: GIF de demonstração uma única vez, no topo (seção
  "Veja a criação em movimento" estava duplicada), com privacidade/rede,
  como rodar na porta 4200, testes, estrutura, limitações e licença.
- `LICENSE` MIT completa (Copyright (c) 2026 allyxzs), `.gitattributes`
  (JavaScript detectável) e diagrama `assets/grafico.svg`.
- `vite.config.js` com React e porta fixa 4200 (`server` e `preview`,
  `strictPort`, apenas `127.0.0.1`).
- Testes de fumaça (`npm test`, `node --test`) e CI no GitHub Actions
  (`ubuntu-24.04`, `npm ci`, testes e build real).
- O editor em si não mudou.
