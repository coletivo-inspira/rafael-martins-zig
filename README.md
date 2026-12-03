# Landing page — Rafael Martins | Soluções Zig para produtores de eventos

Página única para captar produtores de eventos interessados nos sistemas da Zig
(**Zig Tickets** – venda de ingressos, e **ZigPay** – consumo/cashless).

Mesma base do site da Nathália: **Vite + React 19 + TypeScript + Tailwind 4 + Framer Motion**,
com deploy automático no **GitHub Pages** a cada push na `main`.

## Rodar localmente
```bash
npm install
npm run dev
```

## O que personalizar (tudo em `src/config.ts`)
| Campo | O que é |
|---|---|
| `SITE.whatsapp` | WhatsApp do Rafael só com números (ex: `5511999998888`) |
| `SITE.email`, `SITE.instagram` | Contatos do rodapé |
| `SITE.url` | Domínio final |
| `APPS_SCRIPT_URL` | URL do Web App do Google Apps Script (abaixo) |
| `GA_MEASUREMENT_ID` | ID do Google Analytics 4 (`G-...`) |
| `META_PIXEL_ID` | ID do Pixel da Meta (anúncios no Instagram/Facebook) |

Também troque `SEU-DOMINIO.com.br` em `index.html`, `public/robots.txt` e `public/sitemap.xml`,
e coloque uma imagem `public/og-image.png` (1200×630) para a prévia no WhatsApp/Instagram.

## Formulário → Google Planilhas (custo zero)
1. Crie uma planilha no Google Drive (ex: "Leads Zig").
2. Menu **Extensões → Apps Script**, apague o conteúdo e cole `apps-script/Code.gs`.
3. Troque `EMAIL_AVISO` pelo e-mail que deve receber o aviso de cada lead.
4. **Implantar → Nova implantação → Tipo: App da Web**
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
5. Autorize, copie a URL (`https://script.google.com/macros/s/.../exec`) e cole em `APPS_SCRIPT_URL`.

Cada envio cria uma linha na aba **Leads** com nome, e-mail, telefone, interesse, cidade/UF,
**origem da campanha (UTMs, gclid, fbclid)** e uma coluna `status` para o Rafael controlar o funil
(Novo → Em contato → Proposta → Fechado). Ele também recebe um e-mail com botão para abrir o WhatsApp do lead.

> Enquanto `APPS_SCRIPT_URL` estiver vazio, o formulário roda em modo teste e só mostra o lead no console.

## Eventos medidos (GA4 / Meta Pixel)
| Evento | Quando dispara |
|---|---|
| `generate_lead` (GA4) / `Lead` (Meta) | Formulário enviado — marque como **conversão principal** |
| `form_start` | Pessoa começou a preencher |
| `cta_click` | Clique em qualquer botão de "quero contato" (com o local) |
| `whatsapp_click` | Clique no WhatsApp |

## Links de campanha (UTM)
Use sempre UTM nos links de anúncio/bio para saber de onde veio cada lead, por exemplo:
```
https://www.SEU-DOMINIO.com.br/?utm_source=instagram&utm_medium=bio&utm_campaign=lancamento
https://www.SEU-DOMINIO.com.br/?utm_source=meta&utm_medium=cpc&utm_campaign=produtores_sp
https://www.SEU-DOMINIO.com.br/?utm_source=google&utm_medium=cpc&utm_campaign=ingressos
```

## Deploy
O workflow `.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main`.
Para domínio próprio: Settings → Pages → Custom domain.
