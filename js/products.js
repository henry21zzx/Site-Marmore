/* Catálogo de produtos e aplicações. Para adicionar um produto, copie um item de PRODUCTS e edite.
   A categoria (c) cria o filtro automaticamente. */
/* cores: [base, veio, semente] geram a textura de pedra */
const PRODUCTS=[
 {n:"Branco Carrara",c:"Mármores",d:"Fundo claro com veios acinzentados suaves, clássico em projetos atemporais.",t:["Branco e cinza","Veios suaves","Polido"],m:["#f3f1ec","#8c8d92",3]},
 {n:"Calacatta Dourado",c:"Mármores",d:"Veios marcantes em tons dourados sobre base branca, para ambientes de destaque.",t:["Branco e dourado","Veios marcantes","Polido"],m:["#f6f2ea","#b58f4d",11]},
 {n:"Nero Marquina",c:"Mármores",d:"Fundo escuro com veios brancos finos, para composições contemporâneas.",t:["Preto e branco","Veios finos","Polido ou escovado"],m:["#1f1f21","#e9e6df",7]},
 {n:"Preto São Gabriel",c:"Granitos",d:"Granito escuro e uniforme, resistente e versátil no uso diário.",t:["Preto","Uniforme","Polido"],m:["#2a2a2b","#4b4b4e",21]},
 {n:"Branco Siena",c:"Granitos",d:"Tom claro com pontilhado discreto, boa opção para bancadas e áreas de uso intenso.",t:["Claro","Pontilhado","Polido ou levigado"],m:["#e5e0d4","#a39b8a",5]},
 {n:"Taj Mahal",c:"Quartzitos",d:"Tons de creme e areia com movimento delicado, lembra a elegância do mármore.",t:["Creme e areia","Movimento suave","Polido ou escovado"],m:["#eadfc9","#c3a272",14]},
 {n:"Quartzito Verde",c:"Quartzitos",d:"Variações de verde profundo com veios claros, para um toque de personalidade.",t:["Verde","Veios claros","Polido"],m:["#52624f","#d9dccb",19]},
 {n:"Superfície Branco Neve",c:"Superfícies industrializadas",d:"Superfície uniforme e clara, para projetos de linhas limpas.",t:["Branco","Uniforme","Fosco"],m:["#f1efea","#d7d3c9",2]},
 {n:"Travertino Bege",c:"Outros materiais",d:"Textura natural em bege quente, para revestimentos e áreas internas.",t:["Bege","Textura natural","Levigado"],m:["#d9c7a6","#b49d78",9]}
];
/* Cards da seção "Aplicações": [nome, [cor base, cor do veio, semente]] */
const APPS=[["Cozinhas",[ "#efe9dd","#a8946f",4]],["Banheiros",["#e8e6e1","#7e8189",6]],["Bancadas",["#f3efe6","#b58f4d",12]],["Escadas",["#d9cdb8","#8a7a5c",8]],["Lavabos",["#2b2b2d","#c9c4b8",15]],["Áreas gourmet",["#cdbfa3","#6f624a",17]],["Revestimentos",["#e3dcc9","#9b8a68",22]]];
