# JConde 3D — Landing page

Site institucional de página única da **JConde 3D**, especializada em impressão 3D personalizada.
Desenvolvido pela Plantel Labs com React + Vite, preparado para hospedagem estática (Cloudflare Pages ou Vercel).

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev       # ambiente de desenvolvimento em http://localhost:5173
npm run build     # gera a versão de produção em dist/
npm run preview   # serve o build de produção localmente
```

## Onde editar cada coisa

| O que | Arquivo |
| --- | --- |
| WhatsApp, Instagram, textos do hero, CTA, vídeo, analytics | `src/config/site.js` |
| Mensagens pré-preenchidas do WhatsApp | `src/config/site.js` → `mensagensWhatsApp` |
| Portfólio (fotos, nomes, categorias) | `src/data/projetos.js` |
| Serviços, diferenciais e etapas do "Como funciona" | `src/data/servicos.js` |
| Depoimentos | `src/data/depoimentos.js` |
| Cores, fontes, espaçamentos | `src/styles/variables.css` |
| Título, descrição e metadados de SEO | `index.html` |

### Trocar ou adicionar fotos do portfólio

1. Gere duas versões da foto em WebP e coloque em `public/images/projetos/`:
   - `nome-da-peca.webp`: versão ampliada, com até 1400 px no lado maior;
   - `nome-da-peca-thumb.webp`: miniatura com 640 × 800 px (proporção 4:5).
2. Adicione um item em `src/data/projetos.js` usando o mesmo `slug` (`nome-da-peca`), com nome, categoria, descrição, texto alternativo e dimensões da foto ampliada.
3. Para esconder uma peça sem apagá-la, use `ativo: false`.

As peças marcadas com `marcaTerceiros: true` exibem logotipos ou personagens de outras marcas (GTA/Rockstar, Monster, Volkswagen). Confirme com a empresa se elas devem aparecer publicamente.

### Trocar o vídeo

- **MP4 próprio:** substitua `public/videos/jconde-3d-processo.mp4` e a capa `jconde-3d-processo-capa.webp`, ou ajuste os caminhos em `site.video`. Use `proporcao: '16 / 9'` para vídeos horizontais. Recomendação: H.264, até 1080 px, idealmente com menos de 8 MB.
- **YouTube:** defina `tipo: 'youtube'` e `youtubeId: 'ID_DO_VIDEO'`.

O vídeo só é baixado depois que o visitante clica para reproduzir.

### Depoimentos

Os depoimentos atuais são **exemplos demonstrativos** e aparecem identificados como tal no site.
Antes do lançamento, substitua-os por avaliações reais, com autorização dos clientes. Se ainda não houver avaliações, oculte a seção com `site.depoimentos.exibir = false`; o link do menu é removido automaticamente.

## SEO

- O domínio final deve ser definido na variável de ambiente `VITE_SITE_URL` (ex.: `https://jconde3d.com.br`). Com ela, o build gera canonical, `og:url`, URLs absolutas de imagem e `sitemap.xml`.
- O `robots.txt` é gerado em todo build.
- Os dados estruturados (Schema.org `Organization`) ficam em `index.html`. Quando a cidade e a região de atendimento forem confirmadas, o tipo pode ser trocado para `LocalBusiness`, incluindo `areaServed`.
- Google Search Console: verifique o domínio pelo DNS na Cloudflare (recomendado) ou pela meta tag comentada em `index.html`.

## Google Analytics 4 (opcional, desativado)

Em `src/config/site.js`, preencha `analytics.measurementId` e defina `ativo: true` somente depois de publicar a política de privacidade e definir como será colhido o consentimento.
Eventos já instrumentados: `solicitar_orcamento`, `clique_whatsapp`, `clique_instagram`, `portfolio_interacao` e `video_play`. Eles registram apenas a origem do clique e o item; nenhum dado pessoal é enviado.

## Hospedagem na Cloudflare Pages

1. Em **Workers & Pages → Create → Pages → Connect to Git**, selecione este repositório.
2. Configure o build:
   - Framework preset: **Vite** (ou None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variável de ambiente (quando houver domínio): `VITE_SITE_URL = https://seu-dominio`
3. Cada push na branch `main` publica uma nova versão.

O arquivo `public/_headers` define o cache longo para imagens, vídeos e arquivos com hash.

## Estrutura

```text
public/            imagens, vídeo, ícones e manifest
src/config/        configuração central (contatos, textos, vídeo, analytics)
src/data/          projetos, serviços e depoimentos
src/components/    uma pasta por seção (JSX + CSS)
src/hooks/         animação de entrada ao rolar
src/utils/         links do WhatsApp e analytics
src/styles/        variáveis e estilos globais
```

## Pendências comerciais

- Domínio definitivo.
- Fotografia real para o hero. A atual vem do protótipo aprovado e é ilustrativa.
- Vídeo sem marca d'água do CapCut, de preferência mostrando a impressora em funcionamento.
- Depoimentos reais.
- E-mail, cidade e região atendida, se a empresa quiser divulgá-los.
- Decisão sobre a exibição das peças com marcas de terceiros.
