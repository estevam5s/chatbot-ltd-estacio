# Chatbot do LTD

Robô que entrevista e monta currículo, do LTD Estácio, em Florianópolis. No ar em https://chatbot.ltdestacio.com.br

- **Site:** como funciona, conferência, comparação com a vaga, treino de entrevista, modelos, guia, notícias, materiais, perguntas, projeto, seus dados e contato.
- **Painel (`/painel`):** conversa guiada, editor com oito modelos, PDF, Word e texto, conferência, candidaturas, carta, treino, leituras e progresso.
- Sem cadastro, sem banco de dados e sem inteligência artificial. O roteiro foi escrito por pessoas e tudo fica no `localStorage` do navegador.

## Rodar

```bash
npm install
npm run dev        # http://localhost:9008
npm run testes     # robô, currículo, dúvidas e dados guardados
npm run build && npm start
PW=/pasta/com/playwright-core/x node testes/telas.mjs http://localhost:9008 /pasta/das/fotos
PW=/pasta/com/playwright-core/x node testes/uso.mjs   # entrevista inteira, baixar, comparar, apagar
```

## Onde fica cada coisa

| Arquivo | O que tem |
|---|---|
| `lib/conversa.ts` | roteiro da entrevista e a conferência de cada resposta |
| `lib/curriculo.ts` | modelos, notas, Word, texto e leitura de currículo colado |
| `lib/analise.ts` | comparação com o anúncio |
| `lib/saber.ts` | respostas de Tirar dúvida |
| `lib/treino.ts`, `lib/guia.ts` | perguntas de entrevista e leituras |
| `lib/guardado.ts` | formato do que fica no navegador, com validação |
| `lib/noticias.ts` | títulos da Agência Brasil, de hora em hora |
| `lib/legal.ts` | nove documentos legais |
| `components/telas` | telas do painel; `lib/telas.ts` é o índice delas |
| `components/abertura.tsx` | gerado por `ferramentas/abertura-animada` |

A primeira versão, em React com Prisma, está nas capturas de `doc/`. Fotos do Unsplash. Autores em `AUTORES.md`.
