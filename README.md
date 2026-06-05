# Finance Dashboard SaaS

Finance Dashboard SaaS é um projeto full stack em Português para demonstrar arquitetura, produto e entrega pronta para produção no domínio de pequenos negócios.

## Problema

Organizações de pequenos negócios precisam de uma aplicação clara, auditável e fácil de operar. Este repositório transforma essa dor em um produto B2B com frontend responsivo, API REST, banco relacional, autenticação e documentação objetiva.

## Diferenciais técnicos

- Fluxo de caixa
- Metas mensais
- Exportação CSV
- Indicadores por categoria
- PostgreSQL com Prisma ORM
- Docker Compose para ambiente local
- API REST com Express, Helmet, CORS e Zod
- Estrutura preparada para JWT e RBAC

## Stack

React, TypeScript, Vite, Express, Prisma, PostgreSQL, Docker e Zod.

## Como rodar localmente

```bash
cp .env.example .env
docker compose up -d
npm install
npx prisma migrate dev --name init
npm run seed
npm run api
npm run dev
```

Frontend: http://localhost:5173
API: http://localhost:3333/api/health

## Arquitetura

- `src/App.tsx`: interface operacional
- `src/server`: API REST e regras de domínio
- `prisma/schema.prisma`: modelagem relacional
- `prisma/seed.ts`: massa inicial para demonstração

## Entidades principais

- Receitas
- Despesas
- Categorias
- Metas

## Endpoints iniciais

- `GET /api/health`
- `GET /api/transacoes`
- `POST /api/auth/demo-token`

## Roadmap

- Testes automatizados de API e interface
- Deploy em Render, Railway ou Fly.io
- Observabilidade com logs estruturados
- OAuth com provedor externo

## Licença

MIT
