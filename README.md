# Site institucional — mármores e pedras naturais

Site estático (HTML, CSS e JavaScript puros), sem framework e sem etapa de build.
Para ver localmente, abra `index.html` no navegador. Para publicar, envie esta pasta inteira
para qualquer hospedagem de sites estáticos.

## Estrutura
- `index.html` — estrutura e textos fixos da página.
- `css/style.css` — todos os estilos e regras responsivas.
- `js/config.js` — dados da empresa (nome, WhatsApp, telefone, e-mail, endereço, Instagram),
  textos de “Sobre nós”, menu, diferenciais e o endereço do serviço de formulário (`formEndpoint`).
- `js/products.js` — catálogo de produtos e cards de aplicações.
- `js/main.js` — comportamento (menu, rolagem, filtros, formulário). Normalmente não precisa editar.
- `assets/` — imagens e ícones (hoje só o favicon; as texturas são geradas por código).
- `_headers` — cabeçalhos de segurança (Netlify/Cloudflare Pages; adapte em outros servidores).

## O que atualizar antes de publicar
1. `js/config.js`: trocar todos os valores de exemplo e os textos entre `[colchetes]`.
2. `index.html`: preencher os campos entre `[colchetes]` da Política de Privacidade.
3. `js/products.js`: ajustar produtos. Para usar fotos reais, coloque-as em `assets/`.
4. Ao configurar `formEndpoint`, liberar a origem do serviço em `connect-src` no `_headers`.

## Ordem dos scripts
`config.js` → `products.js` → `main.js` (o `main.js` depende dos dois primeiros).
"# Site-Marmore" 
"# Site-Marmore" 
"# Site-Marmore" 
