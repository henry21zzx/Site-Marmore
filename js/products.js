/* Catálogo de produtos e aplicações. Para adicionar um produto, copie um item de PRODUCTS e edite.
   A categoria (c) cria o filtro automaticamente. */

/* PADRÃO ÚNICO das fotos de produto. Mudou aqui, muda em todo o site (proporção dos cards e dimensões).
   Prepare todas as fotos com este tamanho (4:3) e salve em `pasta`. Formatos: .webp ou .jpg, até ~200 KB. */
const IMAGEM_PRODUTO={pasta:"assets/produtos/",largura:1200,altura:900};

/* img: nome do arquivo dentro de `pasta`. Se o arquivo não existir, o card mostra uma textura de reserva.
   m (cores da textura de reserva): [cor base, cor do veio, semente] */
const PRODUCTS=[
 {n:"Nero Marquina",c:"Mármores",img:"nero_marquina.jpg",d:"Mármore de fundo preto intenso, atravessado por veios brancos finos.",t:["Preto","Veios brancos"],m:["#1f1f21","#e9e6df",7]},
 {n:"Branco Siena",c:"Granitos",img:"branco_siena.png",d:"Granito de tom claro e aspecto neutro.",t:["Claro","Neutro"],m:["#e5e0d4","#a39b8a",5]},
 {n:"Preto São Gabriel",c:"Granitos",img:"preto_sao_gabriel.png",d:"Granito preto de aspecto uniforme, tradicional em projetos que pedem sobriedade.",t:["Preto","Uniforme"],m:["#2a2a2b","#4b4b4e",21]},
 {n:"Taj Mahal",c:"Quartzitos",img:"taj_mahal.jpg",d:"Quartzito em tons de creme e areia, com movimento suave.",t:["Creme e areia","Movimento suave"],m:["#eadfc9","#c3a272",14]},
 {n:"Quartzito Verde",c:"Quartzitos",img:"quartzito_verde.png",d:"Quartzito de tons esverdeados, para dar personalidade ao ambiente.",t:["Verde","Quartzito"],m:["#52624f","#d9dccb",19]}
];
/* Cards da seção "Aplicações": [nome, [cor base, cor do veio, semente]] */
const APPS=[["Cozinhas",[ "#efe9dd","#a8946f",4]],["Banheiros",["#e8e6e1","#7e8189",6]],["Bancadas",["#f3efe6","#b58f4d",12]],["Escadas",["#d9cdb8","#8a7a5c",8]],["Lavabos",["#2b2b2d","#c9c4b8",15]],["Áreas gourmet",["#cdbfa3","#6f624a",17]],["Revestimentos",["#e3dcc9","#9b8a68",22]]];
