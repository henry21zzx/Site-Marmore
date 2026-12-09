/* Configuração do site: dados da empresa, contato, menu e diferenciais.
   Para atualizar o site, edite apenas este arquivo e js/products.js. */
/* ===== CONFIGURAÇÃO CENTRALIZADA: edite aqui ===== */
const SITE={
 name:"Nome da Empresa",
 whatsapp:"5500000000000", waLabel:"+55 00 00000-0000",
 waMessage:"Olá! Gostaria de conhecer melhor os materiais e produtos da empresa.",
 phone:"(00) 0000-0000", email:"contato@empresa.com.br", address:"Endereço da empresa",
 instagram:"https://instagram.com/",
 short:"Mármores, granitos e pedras naturais para projetos residenciais e comerciais. [Descrição da empresa a ser inserida.]",
 about:["[Apresentação da empresa: quem somos, o que fazemos e para quem trabalhamos.]","[História e experiência: inserir informações reais da trajetória da empresa.]","Nosso compromisso é com a qualidade dos materiais, o atendimento personalizado e o cuidado com cada detalhe do acabamento."],
 formEndpoint:"" /* URL do serviço de envio (Formspree, API própria etc.). Vazio = envio não configurado. */
};
const NAV=[["inicio","Início"],["sobre","Sobre nós"],["produtos","Produtos"],["aplicacoes","Aplicações"],["diferenciais","Diferenciais"],["contato","Contato"]];
/* Textos da seção "Diferenciais": [título, descrição, caminho do ícone SVG] */
const DIFFS=[["Seleção de materiais de qualidade","[Descreva como a empresa seleciona seus materiais.]","M12 3l8 4v5c0 4.500-3.400 8-8 9-4.600-1-8-4.500-8-9V7z"],["Atendimento personalizado","[Descreva como funciona o atendimento a cada cliente.]","M4 5h16v11H8l-4 4z"],["Acabamento cuidadoso","[Descreva o cuidado com o acabamento e os detalhes.]","M12 3l2.500 6.500L21 12l-6.500 2.500L12 21l-2.500-6.500L3 12l6.500-2.500z"],["Variedade de materiais","[Descreva a variedade de pedras e superfícies disponíveis.]","M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],["Compromisso com cada projeto","[Descreva o acompanhamento do projeto do início ao fim.]","M5 12l5 5L20 7"]];
