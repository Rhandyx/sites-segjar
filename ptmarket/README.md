# ptmarket.pt — Website Institucional e Comercial (Next.js App Router + Payload CMS 3)

Website institucional, comercial e painel de gestão editorial em **Português de Portugal (`pt-PT`)** para a plataforma **ptmarket.pt**, operada pela **Segjar Soluções, Lda** (NIPC `506925544`).

## Stack Técnica

- **Framework & CMS:** Next.js (App Router) + Payload CMS 3 (`@payloadcms/next`)
- **Base de Dados:** SQLite (`@payloadcms/db-sqlite`) pronto a arrancar sem dependências externas, preparado para trocar para PostgreSQL (`@payloadcms/db-postgres`) via `.env`
- **UI & Animações:** Tailwind CSS v4 + `lucide-react` + `framer-motion`
- **Formulário Seguro:** Validação `zod` (frontend e backend), *honeypot* anti-spam, *rate limiting* por IP, gravação obrigatória em `ContactSubmissions`, email via `nodemailer` e alerta opcional para **Telegram**

## Arranque Rápido em Desenvolvimento

1. Copie e ajuste as variáveis de ambiente:
   ```bash
   cp .env.example .env
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Aplique a migração inicial e carregue os conteúdos completos em `pt-PT`:
   ```bash
   npm run migrate
   npm run seed
   ```
4. Inicie o servidor:
   ```bash
   npm run dev
   ```

Aceda ao website em `http://localhost:3000` e ao painel de administração em `http://localhost:3000/admin`.

## Produção e Docker

```bash
docker compose up -d --build
```

Os volumes `./data` e `./media` persistem a base de dados SQLite e os ficheiros multimédia carregados no backoffice. Para utilizar PostgreSQL, defina `DATABASE_PROVIDER=postgres` e `DATABASE_URI` no `.env` e arranque com `docker compose --profile postgres up -d`.
