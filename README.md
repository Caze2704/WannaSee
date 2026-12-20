# WannaSee

API REST para gerenciar uma lista pessoal de mídias (filmes, séries e livros), permitindo cadastrar obras, filtrar por título, tipo e status, atualizar avaliações e controlar o esquema do banco com migrations no TypeORM.

![Node.js](https://img.shields.io/badge/Node.js-ESM-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-12-E0234E?logo=nestjs&logoColor=white)
![TypeORM](https://img.shields.io/badge/TypeORM-Migrations-FE0803)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

## Funcionalidades

- Cadastro de mídias com constraint única composta (`title` + `type`), permitindo o mesmo título em formatos diferentes (por exemplo, livro e filme).
- Listagem ordenada por data de criação (`createdAt` decrescente) com filtros opcionais combináveis (`title` com busca parcial case-insensitive via `ILike`, `status` e `type`).
- Busca por ID, atualização parcial (incluindo nota `0` e limpeza de `rating`/`comments` para `null`) e remoção de registros.
- Validação de entrada com `ValidationPipe` global, `ParseIntPipe` nos parâmetros de rota e DTOs tipados.
- Tratamento de erros HTTP padronizado (`400 Bad Request`, `404 Not Found` e `409 Conflict` para duplicidade no código `23505` do PostgreSQL).
- Schema versionado via migrations da CLI do TypeORM (`synchronize: false` em tempo de execução).
- Ambiente containerizado com Docker Compose (PostgreSQL 16 com volume persistente e healthcheck + imagem da API com multi-stage build).

## Tecnologias

- **Back-end:** Node.js (ESM), TypeScript, NestJS 12
- **Persistência:** TypeORM, PostgreSQL 16
- **Configuração e validação:** `@nestjs/config`, `dotenv`, `ValidationPipe`, `ParseIntPipe`
- **Infraestrutura:** Docker e Docker Compose
- **Ferramentas de código:** Prettier, `oxlint`, Vitest (configurado para testes futuros)

## Estrutura do projeto

```text
WannaSee/
├── docker-compose.yml
└── api/
    ├── src/
    │   ├── application/
    │   │   ├── DTOs/
    │   │   │   ├── create-watchlist.dto.ts
    │   │   │   ├── filter-media.dto.ts
    │   │   │   └── update-watchlist.dto.ts
    │   │   └── services/
    │   │       └── media.service.ts
    │   ├── database/
    │   │   ├── config/
    │   │   │   └── database.config.ts
    │   │   ├── entities/
    │   │   │   └── media.entity.ts
    │   │   ├── migrations/
    │   │   │   └── 1797795740856-CreateMediaTable.ts
    │   │   └── data-source.ts
    │   ├── domain/
    │   │   └── enums/
    │   ├── media/
    │   │   ├── controllers/
    │   │   │   └── media.controller.ts
    │   │   └── modules/
    │   │       └── media.module.ts
    │   ├── app.module.ts
    │   └── main.ts
    ├── .env.example
    └── package.json
```

## Variáveis de ambiente

Copie `api/.env.example` para `api/.env` e preencha os valores:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=wannasee
PORT=4000
```

| Variável | Descrição |
| --- | --- |
| `DB_HOST` | Host do PostgreSQL (`localhost` para rodar a API fora do Docker; dentro da rede do Docker Compose, o serviço do banco responde por `postgres`) |
| `DB_PORT` | Porta do PostgreSQL (padrão `5432`) |
| `DB_USER` | Usuário do banco (fallback `${DB_USER:-postgres}` no Compose) |
| `DB_PASSWORD` | Senha do banco (fallback `${DB_PASSWORD:-postgres}` no Compose) |
| `DB_NAME` | Nome do banco de dados (fallback `${DB_NAME:-wannasee}` no Compose) |
| `PORT` | Porta HTTP da API (padrão `4000`) |

## Como executar

### Pré-requisitos

- [Docker](https://www.docker.com/) e Docker Compose
- [Node.js](https://nodejs.org/) e npm (necessário para o modo de desenvolvimento local e para rodar as migrations pela CLI)

### 1. Clone o repositório e configure o ambiente

```bash
git clone [https://github.com/Caze2704/WannaSee.git](https://github.com/Caze2704/WannaSee.git)
cd WannaSee
cp api/.env.example api/.env
```

> No Windows (PowerShell), você pode usar `Copy-Item api/.env.example api/.env`.

### 2. Escolha como subir a aplicação

#### Opção A — Ambiente completo com Docker Compose (API + PostgreSQL 16)

Na raiz do projeto, suba os contêineres passando o arquivo de ambiente da pasta `api/`:

```bash
docker compose --env-file api/.env up -d --build
```

O serviço do banco utiliza a imagem `postgres:16`, volume nomeado `postgres_data` para persistir os dados e `healthcheck` para sinalizar quando estiver pronto para conexões. A imagem da API é construída com `Dockerfile` em multi-stage build.

Em seguida, rode as migrations para criar a tabela e os tipos `ENUM` no banco (veja a seção [Migrations](#migrations)).

Para acompanhar os logs ou parar o ambiente:

```bash
docker compose --env-file api/.env logs -f
docker compose --env-file api/.env down
```

> Para apagar também o volume do banco (apaga todos os dados): `docker compose --env-file api/.env down -v`.

#### Opção B — Desenvolvimento local (PostgreSQL no Docker + API local)

1. Na raiz do projeto, suba apenas o serviço do banco:

```bash
docker compose --env-file api/.env up -d postgres
```

2. Instale as dependências, compile o projeto, rode as migrations e inicie em modo watch:

```bash
cd api
npm install
npm run build
npm run migration:run
npm run dev
```

A API ficará disponível em `http://localhost:4000`.

## Migrations

O projeto mantém `synchronize: false` no `database.config.ts` (com `autoLoadEntities: true` para carregar as entidades registradas nos módulos do NestJS) e usa o arquivo `src/database/data-source.ts` de forma isolada para a CLI do TypeORM.

Como o projeto utiliza **ESM** (imports terminados em `.js`), os scripts apontam para o código compilado em `dist/database/data-source.js`. Execute os comandos abaixo dentro da pasta `api/`:

```bash
# Compilar alterações antes de gerar ou aplicar migrations
npm run build

# Aplicar migrations pendentes
npm run migration:run

# Desfazer a última migration aplicada
npm run migration:revert

# Gerar nova migration após alterar entidades
npm run migration:generate -- src/database/migrations/NomeDaMigration

# Criar um arquivo de migration vazio
npm run migration:create -- src/database/migrations/NomeDaMigration
```

> **Atenção:** sempre rode `npm run build` antes de `migration:generate` (se alterou uma entidade ou o `data-source.ts`) e antes de `migration:run` (para compilar a migration recém-gerada para `dist/`).

## Modelo de dados (`media`)

| Coluna | Tipo | Regras |
| --- | --- | --- |
| `id` | `SERIAL` | Chave primária |
| `title` | `VARCHAR(179)` | Obrigatório |
| `type` | `ENUM ('filme', 'série', 'livro')` | Obrigatório |
| `status` | `ENUM ('quero ver', 'assistindo', 'visto')` | Obrigatório, padrão `'quero ver'` |
| `comments` | `TEXT` | Opcional |
| `rating` | `INTEGER` | Opcional |
| `createdAt` | `TIMESTAMP` | Padrão `now()` |
| `updatedAt` | `TIMESTAMP` | Padrão `now()` |

**Constraint única:** `UQ_media_title_type` em `("title", "type")`.

## Endpoints

Base URL: `http://localhost:4000`

| Método | Rota | Descrição | Status de sucesso |
| --- | --- | --- | --- |
| `POST` | `/media` | Cadastra uma nova mídia | `201 Created` |
| `GET` | `/media` | Lista mídias com filtros opcionais (`title`, `status`, `type`) | `200 OK` |
| `GET` | `/media/:id` | Busca uma mídia pelo ID | `200 OK` |
| `PATCH` | `/media/:id` | Atualiza parcialmente uma mídia | `200 OK` |
| `DELETE` | `/media/:id` | Remove uma mídia pelo ID | `200 OK` |

### Exemplos

**`POST /media`**

```json
{
  "title": "Harry Potter e o Prisioneiro de Azkaban",
  "type": "filme"
}
```

Resposta (`201 Created`):

```json
{
  "message": "Nova mídia adicionada com sucesso!",
  "media": {
    "id": 1,
    "title": "Harry Potter e o Prisioneiro de Azkaban",
    "type": "filme"
  }
}
```

**`GET /media?title=Prisioneiro&type=filme`**

Resposta (`200 OK`):

```json
{
  "mediaList": [
    {
      "id": 1,
      "title": "Harry Potter e o Prisioneiro de Azkaban",
      "type": "filme",
      "status": "quero ver",
      "comments": null,
      "rating": null,
      "createdAt": "2026-12-20T19:00:00.000Z",
      "updatedAt": "2026-12-20T19:00:00.000Z"
    }
  ]
}
```

**`PATCH /media/1`**

```json
{
  "status": "visto",
  "rating": 10,
  "comments": "Excelente adaptação."
}
```

### Principais erros

- `400 Bad Request`: corpo inválido no DTO ou `:id` não numérico (`ParseIntPipe`).
- `404 Not Found`: mídia não encontrada nas rotas `GET`, `PATCH` ou `DELETE` por `:id`.
- `409 Conflict`: tentativa de cadastrar ou atualizar para uma combinação `(title, type)` já existente.

## Scripts disponíveis (`api/`)

| Comando | Função |
| --- | --- |
| `npm run dev` | Inicia a API em modo desenvolvimento (`nest start --watch`) |
| `npm run start` | Inicia a API com `nest start` |
| `npm run build` | Compila o projeto TypeScript para `dist/` |
| `npm run start:prod` | Executa a versão compilada (`node dist/main`) |
| `npm run lint` | Executa o linter (`oxlint --type-aware src/ test/`) |
| `npm run test` | Executa a suíte de testes com Vitest |
| `npm run migration:generate` | Gera migration comparando entidades com o banco |
| `npm run migration:run` | Executa as migrations pendentes |
| `npm run migration:revert` | Reverte a última migration executada |

## Próximos passos

- Implementar testes unitários para o `MediaService` com Vitest e mocks de repositório.
- Criar testes e2e substituindo o spec inicial do NestJS (`api/test/app.e2e-spec.ts`).

## Autor

Eduardo Henrique Duarte Galvão — [@Caze2704](https://github.com/Caze2704)