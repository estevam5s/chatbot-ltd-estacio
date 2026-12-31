import assert from 'node:assert/strict'; import { test } from 'node:test'; import { execFileSync } from 'node:child_process'; import { mkdtempSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { arrumar, conferir, crc32, docx, lerTexto, textoCv, VAZIO } from '../lib/curriculo';
const T = `ANA LIMA
   Telefone:   (48) 90000-0000
   E-mail:     ana@exemplo.com.br
SOBRE
Analista que cuida de dados de venda,
da coleta ao painel.
EXPERIÊNCIA PROFISSIONAL
Loja Azul - Analista de Dados          Jul 2024 - Atual
 \uf0b7 Montagem de 12 painéis de venda e
   de estoque.
 \uf0b7 Integração com o caixa.
Mercado Sul - Assistente      Set 2022 - Jun 2024
 • Conferência de notas.
FORMAÇÃO ACADÊMICA
Bacharelado em Estatística      Fev 2018 - Dez 2021
Universidade Exemplo
INFORMAÇÕES ADICIONAIS
 \uf0b7 Dados: SQL, Python, Excel, Power BI,
   R e Looker.
 \uf0b7 Idiomas: inglês.`;
test('separa o texto colado em blocos, sem perder linha', () => {
  const c = lerTexto(T); assert.equal(c.nome, 'ANA LIMA'); assert.deepEqual(c.contatos.map((x) => x.rotulo), ['Telefone', 'E-mail']);
  assert.equal(c.resumo, 'Analista que cuida de dados de venda, da coleta ao painel.');
  assert.deepEqual(c.experiencias, [{ titulo: 'Analista de Dados', lugar: 'Loja Azul', periodo: 'Jul 2024 - Atual', itens: ['Montagem de 12 painéis de venda e de estoque.', 'Integração com o caixa.'] }, { titulo: 'Assistente', lugar: 'Mercado Sul', periodo: 'Set 2022 - Jun 2024', itens: ['Conferência de notas.'] }]);
  assert.deepEqual(c.formacao, [{ titulo: 'Bacharelado em Estatística', lugar: 'Universidade Exemplo', periodo: 'Fev 2018 - Dez 2021', itens: [] }]);
  assert.deepEqual(c.extras[0].itens, ['Dados: SQL, Python, Excel, Power BI, R e Looker.', 'Idiomas: inglês.']);
});
test('ler duas vezes não mistura currículos', () => { lerTexto(T); assert.equal(lerTexto(T).experiencias.length, 2); assert.equal(VAZIO.experiencias.length, 0); });
test('conferência: pesos somam 100 e vazio não ganha por conteúdo', () => { assert.equal(conferir(VAZIO).pontos.reduce((s, p) => s + p.peso, 0), 100); assert.ok(conferir(VAZIO).nota <= 6); assert.ok(conferir({ ...lerTexto(T), cargo: 'Analista' }).nota > 60); });
test('arrumar aguenta qualquer coisa', () => { for (const x of [null, 3, 'a', [], { experiencias: 'x', extras: [null], contatos: [1] }]) assert.equal(typeof textoCv(arrumar(x)), 'string'); });
test('o Word abre e guarda acento e sinal', async () => {
  assert.equal(crc32(new TextEncoder().encode('123456789')), 0xcbf43926);
  const f = join(mkdtempSync(join(tmpdir(), 'cv-')), 'a.docx'); writeFileSync(f, new Uint8Array(await docx({ ...lerTexto(T), cargo: 'Dados & <Ação>' }, '#0f5c64').arrayBuffer()));
  execFileSync('unzip', ['-tq', f]); const x = execFileSync('unzip', ['-p', f, 'word/document.xml']).toString(); assert.match(x, /Dados &amp; &lt;Ação&gt;/); assert.match(x, /Integração com o caixa/);
});
test('PDF que perde o marcador: o ponto final separa os tópicos', () => { const c = lerTexto(T.replace(/[\uf0b7•]/g, '')); assert.deepEqual(c.experiencias, lerTexto(T).experiencias); assert.deepEqual(c.extras, lerTexto(T).extras); });
