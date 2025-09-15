# Projeto Next.js

Este é um projeto [Next.js](https://nextjs.org) criado com [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Primeiros Passos

Para iniciar o servidor de desenvolvimento, execute:

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
# ou
bun dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

Você pode começar a editar a página modificando o arquivo `app/page.tsx`. A página será atualizada automaticamente conforme você salva o arquivo.

Este projeto utiliza [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) para otimizar e carregar automaticamente a fonte [Geist](https://vercel.com/font), uma nova família de fontes da Vercel.

## Saiba Mais

Para saber mais sobre Next.js, confira os seguintes recursos:

- [Documentação do Next.js](https://nextjs.org/docs) - conheça as funcionalidades e API do Next.js.
- [Aprenda Next.js](https://nextjs.org/learn) - tutorial interativo de Next.js.

Você também pode acessar o [repositório do Next.js no GitHub](https://github.com/vercel/next.js) - feedbacks e contribuições são bem-vindos!

## Deploy na Vercel

A maneira mais fácil de fazer deploy do seu app Next.js é usando a [Plataforma Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme), dos criadores do Next.js.

Veja a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para mais detalhes.

---

## Dashboard Financeiro Pessoal

Boa escolha 🚀 Um Dashboard Financeiro Pessoal é ótimo para treinar full stack.

Abaixo estão 5 features de front-end e 5 de back-end, considerando o stack escolhido (React + Node.js + PostgreSQL + Docker Compose):

### 🔹 Front-end (React)

1. **Autenticação com Login e Registro**

   - Formulários de login/registro com validação.
   - Integração com API de autenticação (JWT).

2. **Dashboard Interativo com Gráficos**

   - Exibição de receitas, despesas e saldo.
   - Gráficos dinâmicos (ex: Recharts ou Chart.js) filtráveis por período.

3. **Gestão de Transações**

   - Tela para listar, cadastrar, editar e excluir receitas/despesas.
   - Filtros por categoria, data e tipo (entrada/saída).

4. **Relatórios Exportáveis**

   - Botão para exportar dados em PDF ou Excel.
   - Opção de imprimir relatório direto do navegador.

5. **UI Responsiva e Dark Mode**
   - Layout adaptável para desktop e mobile.
   - Alternância entre tema claro e escuro.

### 🔹 Back-end (Node.js + PostgreSQL)

1. **Autenticação e Autorização (JWT)**

   - Endpoints de login e registro.
   - Middleware para proteger rotas privadas.

2. **CRUD de Transações**

   - Endpoints para criar, ler, atualizar e excluir transações.
   - Suporte a categorias e descrição.

3. **Filtros e Relatórios Dinâmicos**

   - Endpoint que retorna dados filtrados por período, tipo e categoria.
   - Endpoint que gera relatórios agregados (ex: total de gastos por categoria).

4. **Exportação de Dados**

   - Geração de relatórios em PDF/Excel via API.
   - Endpoint que retorna arquivo pronto para download.

5. **Integração com Docker + PostgreSQL**
   - Banco versionado com migrations (ex: Sequelize, Prisma ou Knex).
   - Docker Compose para orquestrar Node + PostgreSQL + pgAdmin.
