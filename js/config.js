/* Configuração do site: dados da empresa, contato, menu e diferenciais.
   Para atualizar o site, edite apenas este arquivo e js/products.js. */
/* ===== CONFIGURAÇÃO CENTRALIZADA: edite aqui ===== */
const SITE={
 name:"Bentogran Stones", legalName:"Bentogran Stones LTDA", cnpj:"39.932.656/0001-88",
 whatsapp:"5528999160880", waLabel:"+55 28 99916-0880", /* usados no cabeçalho, no botão flutuante e no rodapé */
 waContacts:[ /* lista exibida na seção Contato: nome, número internacional (só dígitos) e como aparece na tela */
  {nome:"Rogério Bento",numero:"5528999160880",exibicao:"+55 28 99916-0880"}],
 waMessage:"Olá! Gostaria de conhecer melhor os materiais e produtos da empresa.",
 phone:"(28) 99916-0880", address:"Rua José Antônio do Amaral, 100 – Galpão frente 01, Aeroporto, Cachoeiro de Itapemirim – ES, CEP 29314-085",
 email:"", /* opcional: se vazio, o e-mail some do site */
 instagram:"", /* opcional: se vazio, a coluna "Redes" some do rodapé; use o link completo https://... */
 short:"Venda de blocos e chapas de mármore em Cachoeiro de Itapemirim, ES.",
 about:["A Bentogran Stones atua na venda de blocos e chapas de mármore, em Cachoeiro de Itapemirim (ES).","[História e experiência: inserir informações reais da trajetória da empresa.]","Nosso compromisso é com a qualidade dos materiais, o atendimento personalizado e o cuidado com cada detalhe do acabamento."],
 formEndpoint:"" /* URL do serviço de envio (Formspree, API própria etc.). Vazio = envio não configurado. */
};
const NAV=[["inicio","Início"],["sobre","Sobre nós"],["produtos","Produtos"],["aplicacoes","Aplicações"],["diferenciais","Diferenciais"],["contato","Contato"]];
/* Textos da seção "Diferenciais": [título, descrição, caminho do ícone SVG] */
const DIFFS=[["Seleção de materiais de qualidade","[Descreva como a empresa seleciona seus materiais.]","M12 3l8 4v5c0 4.500-3.400 8-8 9-4.600-1-8-4.500-8-9V7z"],["Atendimento personalizado","[Descreva como funciona o atendimento a cada cliente.]","M4 5h16v11H8l-4 4z"],["Acabamento cuidadoso","[Descreva o cuidado com o acabamento e os detalhes.]","M12 3l2.500 6.500L21 12l-6.500 2.500L12 21l-2.500-6.500L3 12l6.500-2.500z"],["Variedade de materiais","[Descreva a variedade de pedras e superfícies disponíveis.]","M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],["Compromisso com cada projeto","[Descreva o acompanhamento do projeto do início ao fim.]","M5 12l5 5L20 7"]];
