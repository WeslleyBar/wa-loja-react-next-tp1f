# WA Loja — Trabalho Prático 2

Projeto Next.js + React + TypeScript desenvolvido sobre o TP1.

## Recursos do TP2

- Bootstrap JS carregado por `useEffect` em `BootstrapClient`;
- Axios e TanStack React Query;
- GET de produtos da Ranek API;
- POST, GET e DELETE de favoritos com feedback por React Toastify;
- Atualização de favoritos por `invalidateQueries`;
- Rota `/favorites`;
- Rotas `/login` e `/register`, Navbar condicional com `usePathname`;
- Rota dinâmica `/product/[product]` usando `useParams`, `useQuery` e `useRouter`;
- Formulários com React Hook Form (atividade opcional/pontuação extra);
- API local de favoritos em `/api/favorites`, para o projeto rodar sem configuração externa.

## Executar

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Teste de produção

```bash
npm run build
npm start
```

## API externa de favoritos

O trabalho pede uma fake REST API publicada. Depois de criar e publicar o projeto `favorites-json-server`, crie `.env.local`:

```env
NEXT_PUBLIC_FAVORITES_API_URL=https://SEU-PROJETO.vercel.app
```

Reinicie `npm run dev`. A API deve possuir o recurso `/favorites` e aceitar GET, POST e DELETE em `/favorites/:id`.
