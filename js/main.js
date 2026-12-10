/* Comportamento do site: textura de mármore, renderização, menu, rolagem, formulário.
   Depende de js/config.js e js/products.js (carregados antes, nesta ordem). */
/* ===== textura de mármore gerada (SVG, sem imagens externas) ===== */
function marble(b,v,s,w){w=w||.012;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice"><filter id="f" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 ${w}" numOctaves="5" seed="${s}"/><feColorMatrix type="matrix" values="0 0 0 0 ${hx(v)[0]} 0 0 0 0 ${hx(v)[1]} 0 0 0 0 ${hx(v)[2]} 1 0 0 0 0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 0 0 0 0 0 .1 .6 1 .6 .1 0 0 0 0 0 0 0"/></feComponentTransfer></filter><filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.003 ${w*2.2}" numOctaves="3" seed="${s+5}"/><feColorMatrix type="matrix" values="0 0 0 0 ${hx(v)[0]} 0 0 0 0 ${hx(v)[1]} 0 0 0 0 ${hx(v)[2]} 1 0 0 0 0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .08 .45 1 .45 .08 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0"/></feComponentTransfer></filter><rect width="600" height="450" fill="${b}"/><g transform="rotate(${s*7%40-20} 300 225)"><rect x="-200" y="-200" width="1000" height="850" filter="url(#f)" opacity=".5"/><rect x="-200" y="-200" width="1000" height="850" filter="url(#g)"/></g></svg>`;
 return `url('data:image/svg+xml,${encodeURIComponent(svg)}')`}
function hx(h){return [1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255).toFixed(3))}
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const wa=(txt,num=SITE.whatsapp)=>`https://wa.me/${String(num).replace(/\D/g,"")}?text=${encodeURIComponent(txt||SITE.waMessage)}`;

/* ===== montagem ===== */
$$("[data-c]").forEach(e=>e.textContent=SITE[e.dataset.c]);
$$("[data-wa]").forEach(e=>e.href=wa());
if(!SITE.email)$$("[data-opt=email]").forEach(e=>e.remove());if(!SITE.instagram){$$("[data-opt=instagram]").forEach(e=>e.remove());$(".fg").classList.add("fg3")}
$$("[data-ig]").forEach(e=>e.href=/^https:\/\//i.test(SITE.instagram)?SITE.instagram:"#");
/* telefone, e-mail e WhatsApp do bloco de contato viram links clicáveis */
const lk=(sel,href,txt,ext)=>$$(sel+":not(a)").forEach(e=>{const a=document.createElement("a");a.href=href;a.textContent=txt;a.dataset.c=e.dataset.c;if(ext){a.target="_blank";a.rel="noopener"}e.replaceWith(a)});
lk("[data-c=phone]","tel:+55"+SITE.phone.replace(/\D/g,""),SITE.phone);lk("[data-c=email]","mailto:"+encodeURIComponent(SITE.email).replace("%40","@"),SITE.email);$("#wa-list").innerHTML=SITE.waContacts.map(c=>`<div><a href="${wa(null,c.numero)}" target="_blank" rel="noopener">${esc(c.exibicao)}</a> - ${esc(c.nome)}</div>`).join("");
$("#yr").textContent=new Date().getFullYear();
$("#nav").innerHTML=NAV.map(([i,l])=>`<li><a href="#${i}" data-s="${i}">${l}</a></li>`).join("");
$("#mnav").innerHTML=NAV.map(([i,l])=>`<a href="#${i}">${l}</a>`).join("");
$("#fnav").innerHTML=NAV.map(([i,l])=>`<li><a href="#${i}">${l}</a></li>`).join("");
$("#about").innerHTML=SITE.about.map(t=>`<p>${esc(t)}</p>`).join("");
$("#hbg").style.backgroundImage=marble("#f4f0e8","#9a8a6b",31,.009);
$("#abg").style.backgroundImage=marble("#f1ede4","#8c8d92",13,.014);
$("#diffs").innerHTML=DIFFS.map(([t,d,p])=>`<div class="diff rv"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="${p}"/></svg><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></div>`).join("");
$("#apps").innerHTML=APPS.map(([t,m])=>`<div class="app rv"><i style="background-image:${marble(m[0],m[1],m[2])}"></i><h3>${esc(t)}</h3></div>`).join("");

const cats=["Todos",...new Set(PRODUCTS.map(p=>p.c))];
$("#flt").innerHTML=cats.map((c,i)=>`<button type="button" aria-pressed="${i==0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
function render(cat){if(!PRODUCTS.some(p=>cat=="Todos"||p.c==cat)){$("#grid").innerHTML='<p class="lead">Nenhum produto nesta categoria no momento. Fale conosco pelo WhatsApp.</p>';return}
 $("#grid").innerHTML=PRODUCTS.filter(p=>cat=="Todos"||p.c==cat).map(p=>`<article class="card rv"><div class="ph"><img src="${esc(encodeURI(IMAGEM_PRODUTO.pasta+p.img))}" alt="Amostra de ${esc(p.n)}" width="${IMAGEM_PRODUTO.largura}" height="${IMAGEM_PRODUTO.altura}" loading="lazy" decoding="async" data-i="${PRODUCTS.indexOf(p)}"></div><div class="b"><small>${esc(p.c)}</small><h3>${esc(p.n)}</h3><div class="tags">${p.t.map(x=>`<span>${esc(x)}</span>`).join("")}</div><p>${esc(p.d)}</p><a class="btn ghost" target="_blank" rel="noopener" href="${wa(`Olá! Gostaria de mais informações sobre ${p.n} (${p.c}).`)}">Solicitar informações</a></div></article>`).join("");
 observe()}
/* proporção dos cards vem do padrão central; foto ausente ou quebrada vira a textura de reserva */
document.documentElement.style.setProperty("--prod-ratio",IMAGEM_PRODUTO.largura+"/"+IMAGEM_PRODUTO.altura);
$("#grid").addEventListener("error",e=>{const im=e.target;if(im.tagName!=="IMG")return;const p=PRODUCTS[im.dataset.i],f=document.createElement("i");f.style.backgroundImage=marble(...p.m);im.parentNode.setAttribute("role","img");im.parentNode.setAttribute("aria-label","Amostra de "+p.n);im.replaceWith(f)},true);
$("#flt").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$$("#flt button").forEach(x=>x.setAttribute("aria-pressed",x==b));render(b.dataset.cat)});

/* revelar ao rolar */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
function observe(){$$(".rv:not(.in)").forEach(e=>io.observe(e))}
render("Todos");

/* menu móvel */
const bg=$("#bg"),menu=$("#menu");
function tog(o){menu.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Fechar menu":"Abrir menu");$("#bgp").setAttribute("d",o?"M6 6l12 12M18 6L6 18":"M4 8h16M4 16h16")}
bg.onclick=()=>tog(!menu.classList.contains("open"));
menu.addEventListener("click",e=>{if(e.target.closest("a"))tog(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("open")){tog(false);bg.focus()}});
matchMedia("(min-width:900px)").addEventListener("change",e=>{if(e.matches)tog(false)});

/* seção ativa + sombra do header */
const links=$$("#nav a"),so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>{const on=a.dataset.s===e.target.id;a.classList.toggle("on",on);on?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})}),{rootMargin:"-45% 0px -50% 0px"});
NAV.forEach(([i])=>so.observe($("#"+i)));
addEventListener("scroll",()=>$("#top").classList.toggle("s",scrollY>20),{passive:true});

/* formulário: validação e ponto de integração */
const rules={n:v=>v.trim().length>=2||"Informe seu nome.",t:v=>(d=>d>=10&&d<=13)(v.replace(/\D/g,"").length)||"Informe um telefone com DDD.",m:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||"Informe um e-mail válido.",a:v=>v.trim().length>=3||"Informe o assunto.",g:v=>v.trim().length>=10||"Escreva uma mensagem com pelo menos 10 caracteres.",c:v=>v===true||"Para enviar, é necessário concordar com a Política de Privacidade."};
function check(k){const i=$("#"+k),r=rules[k](i.type==="checkbox"?i.checked:i.value);$("#e-"+k).textContent=r===true?"":r;i.setAttribute("aria-invalid",r!==true);return r===true}
Object.keys(rules).forEach(k=>$("#"+k).addEventListener("blur",()=>check(k)));
Object.keys(rules).forEach(k=>$("#"+k).addEventListener("input",()=>{if($("#"+k).getAttribute("aria-invalid")==="true")check(k)}));
[["n",120],["t",30],["m",120],["a",120],["g",2000]].forEach(([k,n])=>$("#"+k).maxLength=n);
let busy=false,last=0;
/* no celular, o botão flutuante some enquanto "Enviar mensagem" está na tela, para não cobrir o botão */
new IntersectionObserver(es=>$(".fab").classList.toggle("off",es[0].isIntersecting&&matchMedia("(max-width:899px)").matches)).observe($("#sb"));
const fb=$("#fb");
function msg(t,c){fb.hidden=false;fb.className="fb "+c;fb.textContent=t}
$("#form").addEventListener("submit",async e=>{
 e.preventDefault();if(busy)return;fb.hidden=true;if($("#w").value)return;
 const ok=Object.keys(rules).map(check).every(Boolean);
 if(!ok){const f=$$("[aria-invalid=true]")[0];f&&f.focus();return msg("Revise os campos destacados.","e")}
 /* PONTO DE INTEGRAÇÃO: configure SITE.formEndpoint para entregar as mensagens. */
 if(!/^https:\/\//i.test(SITE.formEndpoint||""))return msg("O envio de mensagens ainda não está configurado neste site. Enquanto isso, fale conosco pelo WhatsApp.","e");
 if(Date.now()-last<8000)return msg("Aguarde alguns segundos antes de enviar outra mensagem.","e");last=Date.now();busy=true;const sb=$("#sb"),lb=sb.textContent,ac=new AbortController(),to=setTimeout(()=>ac.abort(),15000);sb.disabled=true;sb.textContent="Enviando…";
 try{
  const r=await fetch(SITE.formEndpoint,{method:"POST",signal:ac.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({nome:$("#n").value.trim(),telefone:$("#t").value.trim(),email:$("#m").value.trim(),assunto:$("#a").value.trim(),mensagem:$("#g").value.trim(),consentimento:true})});
  if(r.status===429)throw 429;if(!r.ok)throw 0;e.target.reset();msg("Mensagem enviada. Entraremos em contato em breve.","ok")
 }catch(x){msg(x===429?"Muitas tentativas. Aguarde um pouco e tente novamente.":"Não foi possível enviar sua mensagem. Tente novamente ou fale conosco pelo WhatsApp.","e")}finally{clearTimeout(to);busy=false;sb.disabled=false;sb.textContent=lb}
});
