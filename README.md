# Leilão Premiado 💎

Site **mobile first** para apresentar a venda de um PlayStation 4 em formato de campanha, com meta de referência, barra de progresso, simulação de lances e painel administrativo para editar todo o conteúdo sem mexer no código.

🔗 **No ar:** https://leilao-premiado.vercel.app

> ⚠️ **Versão demonstrativa.** Não há cobrança, PIX, sorteio, premiação nem participação real. Os lances são só uma simulação na tela de quem visita e não são gravados. Qualquer operação real dependeria de análise jurídica e das autorizações aplicáveis.

## Funcionalidades

**Site público**
- Primeira tela pensada para celular: produto, meta, progresso, mecânica resumida e botão principal visíveis sem rolar (testado de 320 px até desktop).
- Simulação de lances em 2 etapas: cadastro (apelido e telefone, validados e descartados em seguida) e depois quantos lances a pessoa quiser, com o indicador subindo na hora.
- Seções de mecânica, sobre a venda, detalhes do produto com galeria de fotos reais, grupo do WhatsApp, entrega e perguntas frequentes.
- Páginas de termos de uso e política de privacidade.

**Painel administrativo (`/admin`)**
- Login com e-mail e senha (Supabase Auth) e permissão de administrador conferida no servidor.
- Edição de produto, campanha (meta e valores), link do WhatsApp, nome do site e texto de entrega.
- Envio de fotos direto do navegador para o Supabase Storage, com troca da foto principal e até 8 fotos extras.
- Tudo o que é salvo aparece no site na hora (invalidação de cache por tag).

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router, Server Components, Server Actions, Cache Components, Turbopack)
- React 19 e TypeScript
- Tailwind CSS 4
- [Supabase](https://supabase.com): Postgres, Auth e Storage
- Zod para validação, lucide-react para ícones
- Hospedagem na [Vercel](https://vercel.com)

## Segurança

- **Row Level Security** em todas as tabelas: visitantes só leem; só administradores (função `is_admin()`) alteram dados ou enviam imagens.
- O modo demonstração é travado no banco (`CHECK (demonstration_mode = true)`), então não dá para ligar pagamentos nem pelo painel.
- Rotas `/admin` protegidas em duas camadas: `proxy.ts` redireciona quem não está logado, e cada página e cada Server Action confere de novo se o usuário é administrador.
- Só a chave **pública** do Supabase é usada. Nenhuma chave secreta existe no projeto.
- Cabeçalhos de segurança (`X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` etc.) e `noindex` no painel.
- Dados de visitantes não são coletados nem armazenados.

## Estrutura

```
app/            páginas (site, termos, privacidade e /admin) e Server Actions
components/     componentes do site, do painel (admin/) e da simulação de lances (bid-demo/)
lib/            acesso ao Supabase, autenticação, validações e conteúdo do site
supabase/       SQL com tabelas, regras de acesso (RLS), bucket de imagens e dados iniciais
scripts/        teste que confere se o banco está protegido
proxy.ts        proteção das rotas /admin
```

## Como rodar

Pré-requisitos: Node.js 20 ou mais novo e um projeto no Supabase.

1. No Supabase, abra o **SQL Editor** e rode o arquivo `supabase/migrations/20261216000000_estrutura_inicial.sql`.
2. Copie `.env.example` para `.env.local` e preencha a URL do projeto e a chave **publishable** (nunca a secreta).
3. Instale e rode:

   ```bash
   npm install
   npm run dev
   ```

4. Confira se o banco está protegido:

   ```bash
   npm run testar:supabase
   ```

5. Para usar o painel, crie um usuário em **Authentication → Users** e dê permissão de administrador:

   ```sql
   insert into public.admin_profiles (user_id)
   select id from auth.users where email = 'seu-email@exemplo.com';
   ```

## Autor

Ruan, com apoio do Claude (IA da Anthropic) como assistente de programação.
