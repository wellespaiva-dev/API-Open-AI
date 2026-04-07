# 🚗 Backend API - Sistema de Cadastro e Busca de Carros

## 📋 Visão Geral

Este backend API é uma aplicação **Node.js** com **TypeScript**, estruturada em camadas e usando **Fastify** como servidor web. A persistência é feita com **PostgreSQL** e **Drizzle ORM**, enquanto a validação é garantida com **Zod**.

O projeto já suporta:

- cadastro de carros via `POST /cars`
- busca inteligente de carros via `POST /cars/search`

## 🏗️ Arquitetura Geral

A arquitetura segue a separação de responsabilidades:

- **Routes**: registro dos endpoints HTTP
- **Controller**: validação e tratamento de requisição/resposta
- **Service**: lógica de negócio e coordenação
- **Repository**: acesso ao banco de dados
- **Search Agent**: interpretação de busca em linguagem natural

```
Client -> Fastify -> Routes -> Controller -> Service -> Repository -> PostgreSQL
                                      ↳ SearchAgent -> OpenAI -> Repository
```

## 📁 Estrutura de Diretórios

```
src/
├── app.ts
├── server.ts
├── config/
│   └── env.ts
├── db/
│   ├── client.ts
│   ├── schema/
│   │   ├── index.ts
│   │   └── cars.ts
│   └── migrations/
└── modules/
    └── cars/
        ├── cars.routes.ts
        ├── cars.controller.ts
        ├── cars.service.ts
        ├── cars.repository.ts
        ├── cars.schema.ts
        └── search/
            ├── ai-search-agent.service.ts
            └── search-query-builder.ts
```

## 🔧 Tecnologias Utilizadas

- **Fastify** - Servidor HTTP de alto desempenho
- **PostgreSQL** - Banco relacional
- **Drizzle ORM** - Mapeamento objeto-relacional
- **Zod** - Validação de schemas
- **OpenAI** - Interpretação de buscas em linguagem natural
- **dotenv** - Carregamento de variáveis de ambiente
- **tsx** - Execução de TypeScript em desenvolvimento

## 🌐 Rotas Disponíveis

### `GET /test`

Rota de verificação do servidor.

### `POST /cars`

Cadastra um carro no banco.

**Body**:

```json
{
  "brand": "Toyota",
  "model": "Corolla",
  "version": "XRS",
  "year": 2024,
  "price": 85000,
  "fuel": "Gasolina",
  "transmission": "Automático",
  "mileage": 0,
  "imageUrl": "https://example.com/car.jpg"
}
```

### `POST /cars/search`

Busca carros a partir de texto livre. A requisição passa por um agente de IA que transforma a mensagem em filtros de busca.

**Body**:

```json
{
  "search": "Buscar Volkswagen Golf 2020"
}
```

## 🔍 Funcionalidade de Busca

A busca de carros é uma funcionalidade mais recente do backend.

### Fluxo de busca

1. Cliente envia `POST /cars/search` com `{ search: string }`.
2. `CarsController.searchCars` valida o body com `searchRequestSchema`.
3. `CarsService.searchCar` chama o agente de IA em `AiSearchAgentService.run()`.
4. O agente envia a mensagem para o OpenAI com a ferramenta `buscar_carros`.
5. A resposta do modelo é convertida em filtros de busca.
6. `CarsRepository.searchFilterCars()` executa a consulta no banco usando Drizzle.
7. O resultado é retornado ao cliente.

### Agent de busca

O arquivo `src/modules/cars/search/ai-search-agent.service.ts` contém:

- integração com `openai`
- definição do tool schema `buscar_carros`
- parsing do JSON retornado pelo modelo
- conversão para filtros `SearchFilters`
- chamada a `repository.searchFilterCars`

### Filtros suportados

O agente formaliza os seguintes parâmetros:

- `marca` → `brand`
- `nome` → `model`
- `versao` → `version`
- `ano`, `ano_min`, `ano_max`
- `km_min`, `km_max`

No código atual, os filtros efetivamente mapeados na construção de query são:

- `brand`
- `model`
- `version`

### Query builder

O arquivo `src/modules/cars/search/search-query-builder.ts` monta condições SQL com Drizzle:

- `ilike` para busca parcial e case-insensitive
- combinação de cláusulas com `and(...)`
- ordenação por `createdAt` descendente

## 🧱 Módulo de Carros

### `cars.schema.ts`

Define os schemas de validação usados no módulo:

- `createCarSchema` para cadastro
- `searchRequestSchema` para busca

### `cars.controller.ts`

Responsável por:

- receber requisições
- validar payloads com Zod
- retornar respostas HTTP

### `cars.service.ts`

Responsável por:

- orquestrar a criação de carros
- acionar a busca inteligente via agente de IA

### `cars.repository.ts`

Responsável por persistir e consultar dados no banco:

- `createCar` insere carros com Drizzle
- `searchFilterCars` constrói consultas de busca

## 🗄️ Banco de Dados

A tabela `cars` guarda:

- `id`, `brand`, `model`, `version`
- `year`, `price`, `fuel`, `transmission`
- `mileage`, `image_url`
- `created_at`, `updated_at`

### Migrations

- `0000_aberrant_reaper.sql` cria a tabela inicial
- `0001_lovely_dragon_man.sql` adiciona `mileage` e `image_url`

## ⚙️ Configuração de ambiente

O `src/config/env.ts` valida:

- `NODE_ENV`
- `PORT`
- `DATABASE_URL`
- `OPENAI_KEY`
- `OPENAI_MODEL`

## 🚀 Inicialização

- `npm run dev` — servidor em modo desenvolvimento
- `npm run build` — compila TypeScript

## ✅ Estado Atual do Backend

- cadastro de carros via `POST /cars`
- busca inteligente via `POST /cars/search`
- buscas processadas por OpenAI e convertidas em filtros
- persistência e consulta com Drizzle ORM
- validação forte com Zod

## 📌 Observações

- A busca em linguagem natural está integrada via OpenAI e uma ferramenta de busca interna.
- A arquitetura segue o padrão **Routes → Controller → Service → Repository**.
- O projeto está pronto para ampliar com mais rotas e serviços.
