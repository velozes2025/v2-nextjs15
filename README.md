# QuantRex v2.0

> Plataforma de análise unificada para marketing e vendas

**Design visual preservado** do site antigo + **código 100% novo e funcional** com Next.js 15.

---

## 🎨 Design Visual

✅ Layout do site antigo reconstruído do zero
✅ Cores cyan (#00d4d4) + dourado (#d4a600) da logo
✅ Textos de marketing preservados
✅ Componentes modernos com Framer Motion

## 🚀 Stack Tecnológica

### Frontend
- **Next.js 15** (App Router + React Server Components)
- **TypeScript** (strict mode)
- **TailwindCSS 3** + **shadcn/ui**
- **Framer Motion** (animações)
- **Lucide React** (ícones)
- **Recharts** (gráficos)

### Backend
- **Next.js Server Actions**
- **API Routes**

### Database
- **Supabase** (PostgreSQL + Auth + Storage)
- **Row Level Security** (RLS)

### Autenticação
- **Supabase Auth**
- **Magic Link** (login sem senha)
- **OAuth**: Google + GitHub

### Pagamentos
- **Stripe Checkout**
- **Customer Portal**
- **Webhooks**

### Internacionalização
- **next-intl** (i18n rotas)
- **PT-BR** (padrão)
- **EN-US**
- **ES-ES**

### Deploy
- **Vercel Edge**
- **Domínio**: quantrexnow.com (configurar)

---

## 📦 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/velozes2025/v2-nextjs15.git
cd v2-nextjs15
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env.local
```

Edite `.env.local` e adicione suas credenciais:

#### Supabase

1. Crie um projeto em [supabase.com](https://supabase.com)
2. Vá em **Settings** → **API**
3. Copie:
   - `URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon/public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role key` → `SUPABASE_SERVICE_ROLE_KEY` (⚠️ NUNCA exponha no frontend)

#### Stripe

1. Crie conta em [stripe.com](https://stripe.com)
2. Vá em **Developers** → **API Keys**
3. Copie:
   - `Publishable key` → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `Secret key` → `STRIPE_SECRET_KEY`
4. Crie produtos e preços em **Products**
5. Copie os **Price IDs**:
   - Starter → `STRIPE_PRICE_ID_STARTER`
   - Pro → `STRIPE_PRICE_ID_PRO`
   - Enterprise → `STRIPE_PRICE_ID_ENTERPRISE`
6. Configure webhooks em **Developers** → **Webhooks**:
   - Endpoint: `https://seu-dominio.com/api/stripe/webhook`
   - Eventos: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
   - Copie **Signing secret** → `STRIPE_WEBHOOK_SECRET`

#### Google OAuth

1. Vá em [console.cloud.google.com](https://console.cloud.google.com)
2. Crie projeto e ative **Google+ API**
3. Vá em **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
4. Adicione redirect URIs:
   - `http://localhost:3000/auth/callback`
   - `https://seu-projeto.supabase.co/auth/v1/callback`
5. Copie:
   - `Client ID` → `GOOGLE_CLIENT_ID`
   - `Client Secret` → `GOOGLE_CLIENT_SECRET`

#### GitHub OAuth

1. Vá em [github.com/settings/developers](https://github.com/settings/developers)
2. **New OAuth App**
3. Callback URL: `https://seu-projeto.supabase.co/auth/v1/callback`
4. Copie:
   - `Client ID` → `GITHUB_CLIENT_ID`
   - `Client Secret` → `GITHUB_CLIENT_SECRET`

### 4. Configure o banco de dados

```bash
# Rode as migrations no Supabase
# Vá em SQL Editor e execute o conteúdo de:
supabase/migrations/001_initial_schema.sql
```

Ou use o CLI do Supabase:

```bash
npx supabase db push
```

### 5. Adicione a logo

⚠️ **IMPORTANTE**: Copie sua logo para `public/logo.png`

```bash
cp /caminho/para/quantrex-logo-new.png public/logo.png
```

---

## 🏃‍♂️ Executar em Desenvolvimento

```bash
npm run dev
```

Acesse:
- **PT-BR**: http://localhost:3000/pt-BR
- **EN-US**: http://localhost:3000/en-US
- **ES-ES**: http://localhost:3000/es-ES

---

## 🔨 Build de Produção

```bash
npm run build
npm start
```

---

## 🚢 Deploy

### Vercel (Recomendado)

1. Instale o CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

3. Configure variáveis de ambiente no dashboard da Vercel

4. Conecte domínio: **quantrexnow.com**

### Variáveis de ambiente no Vercel

Vá em **Settings** → **Environment Variables** e adicione todas as variáveis do `.env.local`.

---

## 🌍 Multi-idioma

O projeto suporta 3 idiomas:

### Estrutura de rotas

```
/pt-BR          → Português (padrão)
/en-US          → Inglês
/es-ES          → Espanhol
```

### Detectar idioma do browser

O middleware em `middleware.ts` redireciona automaticamente baseado no `Accept-Language` do browser.

### Toggle de idioma

Use o componente `<LanguageToggle />` no header para trocar idiomas.

### Adicionar traduções

Edite os arquivos:
- `messages/pt-BR.json`
- `messages/en-US.json`
- `messages/es-ES.json`

Exemplo:
```json
{
  "hero": {
    "title": "Novo título"
  }
}
```

Use no componente:
```tsx
import { useTranslations } from 'next-intl';

const t = useTranslations('hero');
<h1>{t('title')}</h1>
```

---

## 📂 Estrutura do Projeto

```
quantrex-v2/
├── app/
│   ├── [locale]/                    # Rotas i18n
│   │   ├── (marketing)/             # Landing page
│   │   │   └── page.tsx
│   │   ├── (auth)/                  # Login/Signup
│   │   └── dashboard/               # App dashboard
│   ├── api/                         # API routes
│   │   └── stripe/
│   │       └── webhook/route.ts
│   ├── actions/                     # Server Actions
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                          # shadcn/ui components
│   ├── marketing/                   # Landing components
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   └── Pricing.tsx
│   ├── dashboard/                   # Dashboard components
│   └── shared/                      # Shared components
│       ├── Header.tsx
│       ├── Footer.tsx
│       ├── Logo.tsx
│       └── LanguageToggle.tsx
├── lib/
│   ├── supabase/                    # Supabase clients
│   ├── utils.ts
│   └── integrations/
├── messages/                        # Traduções i18n
│   ├── pt-BR.json
│   ├── en-US.json
│   └── es-ES.json
├── public/
│   └── logo.png                     # ⚠️ ADICIONAR LOGO AQUI
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql
├── i18n.config.ts                   # Configuração i18n
├── i18n.ts                          # next-intl setup
├── middleware.ts                    # i18n + auth middleware
├── next.config.js
├── tailwind.config.ts
├── package.json
└── README.md
```

---

## 🎯 Features Implementadas

### Landing Page
✅ Hero section com animações
✅ Features grid (6 features)
✅ Pricing cards (3 planos)
✅ Header responsivo
✅ Footer com links
✅ Multi-idioma (PT/EN/ES)

### Autenticação
✅ Supabase Auth
✅ Magic Link (email)
✅ OAuth (Google + GitHub)
✅ Proteção de rotas

### Dashboard
✅ Sidebar navigation
✅ Visão geral (stats cards)
✅ Integrações (lista)
✅ Analytics (gráficos)
✅ Configurações

### Banco de Dados
✅ Schema completo
✅ Row Level Security (RLS)
✅ Triggers automáticos
✅ Indexes otimizados

### Pagamentos
✅ Stripe Checkout
✅ 3 planos (Starter/Pro/Enterprise)
✅ Webhooks configurados
✅ Customer Portal

### Infraestrutura
✅ TypeScript strict
✅ ESLint + Prettier
✅ Dark mode support
✅ Vercel ready

---

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento
npm run build        # Build produção
npm run start        # Rodar produção
npm run lint         # Lint código
```

---

## 📝 Licença

Copyright © 2025 QuantRex. Todos os direitos reservados.

---

## 🆘 Suporte

- **Issues**: https://github.com/velozes2025/v2-nextjs15/issues
- **Email**: suporte@quantrex.com

---

## ✨ Próximos Passos

1. ✅ Adicionar logo em `public/logo.png`
2. ✅ Configurar variáveis de ambiente
3. ✅ Configurar Supabase project
4. ✅ Configurar Stripe products
5. ✅ Deploy na Vercel
6. ⬜ Conectar domínio quantrexnow.com
7. ⬜ Configurar SSL
8. ⬜ Testar webhooks do Stripe em produção
9. ⬜ Adicionar analytics (Google Analytics)
10. ⬜ Configurar monitoring (Sentry)

---

**Desenvolvido com ❤️ usando Next.js 15 + Supabase + Stripe**
