# Guia de Arranque e Comandos — ptmarket.pt

Este ficheiro reúne todos os comandos para arrancar, gerir, atualizar e publicar o website institucional e o painel `/admin` do **ptmarket.pt** (Segjar Soluções, Lda).

---

## 1. Endereços e Credenciais Locais

- **Website público:** `http://localhost:3000`
- **Painel de Administração (`/admin`):** `http://localhost:3000/admin`
- **Utilizador administrador inicial** *(configurado no `.env` e criado por `npm run seed`)*:
  - **Email:** `admin@ptmarket.pt`
  - **Palavra-passe:** `PtMarket2026!Admin`

> **Importante:** Antes de colocar em produção pública, altere `ADMIN_PASSWORD`, `PAYLOAD_SECRET` e a palavra-passe do utilizador dentro de `/admin` em **Utilizadores**.

---

## 2. Arranque Manual (Passo a Passo no Terminal)

Sempre que quiser iniciar o projeto manualmente no seu computador:

### Opção A — Modo de Desenvolvimento (recomendado quando está a trabalhar no código)
1. Abra o Terminal e entre na pasta do projeto:
   ```bash
   cd /Users/nuno/sites-segjar/ptmarket
   ```
2. *(Opcional — apenas na primeira vez ou após limpar a base de dados)* Crie/atualize os dados iniciais:
   ```bash
   npm run seed
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Abra no browser: `http://localhost:3000` e `http://localhost:3000/admin`.
5. Para parar o servidor manualmente, prima `Ctrl + C` no Terminal.

### Opção B — Modo de Produção Local (máxima velocidade, igual ao servidor final)
1. Entre na pasta do projeto:
   ```bash
   cd /Users/nuno/sites-segjar/ptmarket
   ```
2. Compile a versão otimizada de produção (sempre que alterar código):
   ```bash
   npm run build
   ```
3. Arranque o servidor de produção:
   ```bash
   npm run start
   ```
4. Abra no browser: `http://localhost:3000`.
5. Para parar o servidor manualmente, prima `Ctrl + C`.

*(Se outra janela ou processo tiver deixado a porta `3000` ocupada, pode arrancar noutra porta com `npx next start -p 3001` ou libertar a porta com `lsof -ti:3000 | xargs kill`.)*

---

## 3. Lista Completa de Comandos `npm`

| Comando | Para que serve |
| :--- | :--- |
| `npm install` | Instala todas as dependências do `package.json`. |
| `npm run seed` | Executa as migrações SQLite e carrega/atualiza de forma segura (idempotente) o admin, globals, páginas, 2 artigos e SVGs em `/media`. |
| `npm run dev` | Inicia o servidor Next.js + Payload CMS em modo de desenvolvimento com recarga imediata. |
| `npm run devsafe` | Limpa a cache `.next` e arranca o modo de desenvolvimento de raiz. |
| `npm run build` | Compila a aplicação Next.js + Payload CMS para produção. |
| `npm run start` | Inicia o servidor compilado de produção na porta `3000`. |
| `npm run migrate` | Aplica migrações pendentes na base de dados. |
| `npm run migrate:create` | Gera uma nova migração caso adicione novos campos/coleções no código do Payload. |
| `npm run generate:types` | Atualiza o ficheiro TypeScript `src/payload-types.ts` após alterar o schema do CMS. |
| `npm run generate:importmap` | Atualiza o mapa de componentes do `/admin` após adicionar componentes personalizados. |
| `npm run lint` | Verifica regras de código com ESLint. |

---

## 4. Docker e Deploy em Produção

### Arranque com SQLite (zero dependências externas)
Os ficheiros de base de dados (`./data`) e imagens carregadas (`./media`) ficam guardados fora do contentor através de volumes persistentes:

```bash
cd /Users/nuno/sites-segjar/ptmarket
cp .env.example .env
# Edite o .env com um PAYLOAD_SECRET forte e os seus dados SMTP/Telegram
docker compose up -d --build
```

Se estiver a subir um servidor novo com a pasta `./data` vazia e quiser popular automaticamente os textos iniciais no contentor:
```bash
docker compose exec app npx payload run src/seed/index.ts
```
*(Em alternativa, corra `npm run seed` localmente uma vez antes de enviar a pasta `./data` e `./media` para o servidor.)*

### Ver logs e parar os contentores
```bash
docker compose logs -f app
docker compose down
```

---

## 5. Configurações Opcionais no `.env`

### Ativar Envio de Email (SMTP via Nodemailer)
Preencha no ficheiro `.env`:
```env
SMTP_HOST=smtp.exemplo.pt
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=noreply@ptmarket.pt
SMTP_PASS=sua-palavra-passe-smtp
SMTP_FROM="ptmarket.pt <noreply@ptmarket.pt>"
CONTACT_TO_EMAIL=comercial@ptmarket.pt
```

### Ativar Alerta Imediato para Telegram
Preencha no ficheiro `.env` (sempre que alguém submeter o formulário, recebe alerta no Telegram além de ficar gravado no `/admin`):
```env
TELEGRAM_BOT_TOKEN=123456789:AA...
TELEGRAM_CHAT_ID=-100...
```

### Trocar de SQLite para PostgreSQL (sem alterar código)
1. Altere no `.env`:
   ```env
   DATABASE_PROVIDER=postgres
   DATABASE_URI=postgres://ptmarket:ptmarket_segjar_2026@postgres:5432/ptmarket
   ```
2. Arranque com o perfil `postgres` incluído no `docker-compose.yml`:
   ```bash
   docker compose --profile postgres up -d --build
   ```
