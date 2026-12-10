# Site institucional — mármores e pedras naturais

Site estático (HTML, CSS e JavaScript puros), sem framework e sem etapa de build.
Para ver localmente, abra `index.html` no navegador. Para publicar, envie esta pasta inteira
para qualquer hospedagem de sites estáticos.

## Estrutura
- `index.html` — estrutura e textos fixos da página.
- `css/style.css` — todos os estilos e regras responsivas.
- `js/config.js` — dados da empresa (nome, WhatsApp, telefone, e-mail, endereço, Instagram),
  lista de WhatsApp da seção Contato (`waContacts`), textos de “Sobre nós”, menu, diferenciais e o endereço do serviço de formulário (`formEndpoint`).
- `js/products.js` — catálogo de produtos e cards de aplicações.
- `js/main.js` — comportamento (menu, rolagem, filtros, formulário). Normalmente não precisa editar.
- `assets/` — imagens e ícones. `assets/produtos/` guarda as fotos dos produtos; o favicon fica na raiz de `assets/`.
- `_headers` — cabeçalhos de segurança (Netlify/Cloudflare Pages; adapte em outros servidores).

## O que atualizar antes de publicar
1. `js/config.js`: trocar os valores de exemplo restantes e os textos entre `[colchetes]`. Se `email` ou `instagram` ficarem vazios, esses itens não aparecem no site; preencha para exibi-los.
2. `index.html`: preencher os campos entre `[colchetes]` da Política de Privacidade.
3. `js/products.js`: ajustar produtos. Fotos: salve em `assets/produtos/` no tamanho padrão (1200 × 900 px, proporção 4:3, .webp ou .jpg, até ~200 KB) e informe o nome do arquivo em `img`. O tamanho padrão fica em `IMAGEM_PRODUTO`, no topo do mesmo arquivo. Sem o arquivo, o card mostra uma textura de reserva.
4. Ao configurar `formEndpoint`, liberar a origem do serviço em `connect-src` no `_headers`.

## Ordem dos scripts
`config.js` → `products.js` → `main.js` (o `main.js` depende dos dois primeiros).
