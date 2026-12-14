import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('arquivos essenciais e licença MIT completa', () => {
  for (const p of ['index.html','src/main.jsx','src/styles.css','vite.config.js','assets/grafico.svg','docs/creative-preview.gif','public/assets/ara-420-logo.png','.github/workflows/ci.yml','CHANGELOG.md'])
    assert.ok(existsSync(new URL(`../${p}`, import.meta.url)), p);
  assert.equal(statSync(new URL('../LICENSE', import.meta.url)).size, 1064);
  assert.match(read('LICENSE'), /Copyright \(c\) 2026 allyxzs/);
});

test('package, porta 4200 e dependências do editor', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.scripts.test, 'node --test tests/smoke.test.mjs');
  for (const dep of ['react','react-dom','fabric']) assert.ok(pkg.dependencies[dep], dep);
  assert.match(read('vite.config.js'), /port: 4200/);
  assert.match(read('vite.config.js'), /@vitejs\/plugin-react/);
});

test('README: GIF uma única vez, no topo', () => {
  const readme = read('README.md');
  assert.equal(readme.split('docs/creative-preview.gif').length - 1, 1);
  assert.equal(readme.split('Veja a criação em movimento').length - 1, 1);
  assert.ok(readme.indexOf('docs/creative-preview.gif') < readme.indexOf('## O que você pode fazer'));
  assert.match(readme, /127\.0\.0\.1:4200/);
});

test('editor: modelos, Fabric, upload local e exportação PNG', () => {
  const src = read('src/main.jsx');
  for (const s of ['Sunset vibes','Matcha break','Live tonight','Good things','FabricImage','FileReader','toDataURL','bringObjectForward'])
    assert.ok(src.includes(s), s);
  assert.ok(!/localStorage|sessionStorage|fetch\(/.test(src), 'sem armazenamento nem fetch no editor');
  assert.match(read('index.html'), /id="root"/);
  assert.match(read('assets/grafico.svg'), /<\/svg>\s*$/);
  assert.match(read('.gitattributes'), /linguist-language=JavaScript/);
});
