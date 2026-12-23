# Amanda Nails — Nail Design & Beauty

Portfólio e catálogo comercial demonstrativo de manicure, com identidade editorial feminina adulta, paleta vinho/rosé/creme e agendamento direto via WhatsApp. Angular standalone, TypeScript estrito, SCSS, conteúdo JSON e testes Vitest. Sem backend, banco, cadastro ou novas dependências além da base Angular.

## Executar
Node/npm conforme .node-version e package.json.

```bash
git clone https://github.com/chmoreira12/amanda-nails.git
cd amanda-nails
npm ci
npm run validate
npm start
```
Acesse http://localhost:4200.

## Personalização
Edite `src/app/data/studio.json`: número internacional WhatsApp, catálogo, valores numéricos em reais, categorias, duração, imagens e relatos. O WhatsApp já aponta para o número comercial publicado nos portfólios do proprietário; confirme antes de publicar. O link codifica automaticamente nome e preço do serviço. Não envia mensagens sem ação do visitante.

Conteúdo inicial demonstrativo: preços/durações sugeridos, fotografias de referência de terceiros (créditos abaixo e em cada foto), relatos explicitamente fictícios. Substitua por material autorizado, revise preços e contatos e só então desative o modo demo. Mantenha noindex até aprovação; revisão da galeria/avisos/SEO necessária antes do lançamento real. Fotos externas do CDN Pexels, carregamento ainda não verificado nesta sessão; para produção, baixar e otimizar com licença confirmada, versionar em public/images e atualizar JSON.

## Continuidade
Leia AGENTS.md e docs/PROJECT.md, docs/DESIGN.md, docs/CONTEXT.md e docs/RELEASE.md. Não modificar outros repositórios. Cloudflare preparada, não publicada.

## Créditos de imagens
- Hero: fotografia ilustrativa gerada por inteligência artificial (não representa a profissional real).
- Valeria Boltneva — https://www.pexels.com/photo/person-s-hand-with-pink-manicure-939835/ ; https://www.pexels.com/photo/woman-with-pink-manicure-939834/ ; https://www.pexels.com/photo/pink-manicure-939836/
- Oswal Darks — https://www.pexels.com/pt-br/foto/maos-com-manicure-profissional-feita-16363470/
- abolfazl zarghami — https://www.pexels.com/pt-br/foto/maos-mulher-profissional-esmalte-de-unha-17471377/
- Salim Da — https://www.pexels.com/photo/elegant-hand-with-pink-nail-art-and-gold-ring-34885844/
- Licença: https://www.pexels.com/license/ . Uso ilustrativo; não afirmar autoria ou vínculo comercial.
