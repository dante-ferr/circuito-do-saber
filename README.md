# Circuito do Saber

**Site em produção: <https://circuito-do-saber.onrender.com/>**

## Como rodar

Com Docker (só precisa do Docker instalado):

```bash
docker compose up --build      # ou: make run
# abra http://localhost:3000
```

Sem Docker (Node.js 20+):

```bash
npm ci && npm run dev          # ou: make dev
# abra http://localhost:3000
```

Não precisa configurar nada: sem variáveis de ambiente, o site lê o conteúdo do
dataset público do projeto Sanity original. Para usar outra porta no host:
`HOST_PORT=8080 docker compose up --build`. Para parar e limpar:
`docker compose down -v` (ou `make down`).

---

Site educativo sobre **eletrostática e eletrodinâmica** para o Ensino Médio,
desenvolvido em 2024 como trabalho do componente curricular de Física do curso
Técnico de Nível Médio em Informática do IFBA, Campus Seabra (professor: Nelson
Costa).

### Funcionalidades

- **Página inicial** com os posts mais recentes e atalhos para as ferramentas.
- **Blog** (`/blog`) com busca por título, filtro por categorias e paginação;
  posts em `/blog/[slug]` com conteúdo rico (Portable Text) vindo do Sanity.
- **Calculadoras** (`/calculadoras`) de força elétrica, campo elétrico e
  potencial elétrico.
- **Quiz** (`/quiz`) de física.
- **Simuladores** (`/simuladores`): seleção de simuladores de terceiros (PhET),
  cadastrados no CMS.
- **Sobre** (`/sobre`) com a equipe, cujos perfis também vêm do CMS.
- **Sanity Studio** embutido em `/admin` para editar posts, categorias,
  autores e simuladores.

### Tecnologias

- [Next.js 15](https://nextjs.org) (App Router, Server Components e Server Actions)
- React 18 e TypeScript
- Sass (CSS Modules) e Material UI
- [Sanity](https://www.sanity.io) como CMS headless (`next-sanity`, GROQ)

## Conteúdo, credenciais e modo sem Sanity

O site **só lê** conteúdo publicado, então não precisa de token.

| Cenário | O que acontece |
| --- | --- |
| Sem `.env` (padrão) | Usa o projeto público `ysnniglp` / dataset `production`. Posts, autores e simuladores aparecem normalmente. |
| Com seu próprio projeto Sanity | Copie `.env.example` para `.env` (Docker) ou `.env.local` (npm) e preencha o ID e o dataset. |
| Projeto removido, dataset privado ou sem internet | As páginas continuam respondendo 200 com listas vazias; um aviso `[sanity] query failed` aparece no log do servidor. Posts individuais retornam 404. |

O Studio em `/admin` exige login numa conta Sanity com acesso ao projeto, e a
origem (por exemplo `http://localhost:3000`) precisa estar liberada em
*API → CORS origins* no painel do Sanity.

**Passo para o dono do projeto Sanity (não dá para resolver no código):** para
usar o Studio em `http://localhost:3000/admin`, acesse
[sanity.io/manage](https://www.sanity.io/manage), abra o projeto, vá em
*API → CORS origins → Add CORS origin*, informe `http://localhost:3000` e marque
**Allow credentials**. Sem isso, o Studio carrega mas não consegue autenticar
nem ler os documentos a partir do localhost. O restante do site funciona
normalmente sem essa configuração.

### Variáveis de ambiente

| Variável | Obrigatória | Padrão | Descrição |
| --- | --- | --- | --- |
| `SANITY_STUDIO_PROJECT_ID` | Não | `ysnniglp` | ID do projeto Sanity (identificador público). |
| `SANITY_STUDIO_DATASET` | Não | `production` | Dataset do Sanity. |
| `SANITY_STUDIO_API_VERSION` | Não | `2024-10-01` | Versão da API do Sanity. |
| `NEXT_PUBLIC_PROJECT_ID` / `NEXT_PUBLIC_DATASET` | Não | — | Alternativas às duas primeiras, visíveis no navegador (o Studio em `/admin` roda no cliente). |
| `HOST_PORT` | Não | `3000` | Porta do host usada pelo `docker compose`. |

No Docker, as variáveis também são lidas no build (a página inicial é gerada
estaticamente), por isso o `docker compose up --build` as repassa como
`build args`.

### Outros comandos

```bash
npm run build && npm start     # build de produção
npm run update-studio          # sanity deploy (requer login no Sanity)
```

## Histórico

O Circuito do Saber foi feito em 2024 como projeto do componente curricular de
Física no IFBA, Campus Seabra, enquanto Dante cursava o Ensino Médio no curso
Técnico em Informática integrado (2022–2024). O trabalho foi feito em equipe,
com os colegas listados em Créditos.

## Créditos

Equipe (conforme a página Sobre): Dante Teles Ferreira (desenvolvimento),
Caio Valle Moraes de Araújo, Luis Gustavo Oliveira Ferreira, Lunna Santos
Nunes, Maria Clara Bastos de Oliveira Santos e Yuri Souza Araujo.
