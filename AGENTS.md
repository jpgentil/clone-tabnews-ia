# AGENTS.md

Instruções para agentes de IA que trabalham neste repositório.

## Projeto

Projeto de estudo do curso "clone-tabnews", com foco em aprender a usar IA no desenvolvimento. Textos da interface, comentários e mensagens de commit são em português.

## Comandos

- `npm run dev`: servidor de desenvolvimento na porta 3000.
- `npm run build`: build de produção.
- `npm start`: serve o build de produção.
- `docker compose up -d --wait`: sobe o banco local (credenciais no `.env.development`).
- `npm test`: sobe o banco, faz o build e roda os testes.

No Codespaces, a página é vista pela porta encaminhada (aba **Portas**). Se ela responder "Not Found", geralmente não há servidor rodando nessa porta.

Confira os scripts do `package.json` para saber se já existem lint ou testes.

## Diretrizes

- Next.js com App Router e JavaScript. A versão do `next` fica fixada no `package.json`; não a atualize sem pedido explícito.
- Prefira a solução mais simples e com menos código. Evite adicionar dependências quando o próprio Next.js/React resolve.
- Siga as práticas recomendadas do Next.js: Server Components por padrão (`"use client"` só quando houver interatividade), conteúdo estático quando possível e fontes via `next/font`.
- Toda rota precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de verdade, sem mocks.
