const C=window.CONTEUDO,$=s=>document.querySelector(s);
const romano=n=>["","I","II","III","IV","V","VI","VII","VIII","IX","X"][n];
const zap=t=>C.whatsapp?`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`:"#";
document.title=C.nome+" | "+C.subtitulo;
document.querySelectorAll(".js-nome").forEach(e=>e.textContent=C.nome);
document.querySelectorAll(".js-sub").forEach(e=>e.textContent=C.subtitulo);
const rod=$("#rodape");if(rod){rod.innerHTML=[["WhatsApp",C.whatsapp&&zap("Olá! Vim pelo site.")],["Instagram",C.instagram],["TikTok",C.tiktok]].filter(x=>x[1]).map(x=>`<a href="${x[1]}">${x[0]}</a>`).join("")+`<span class="arroba">${C.arroba||""}</span><p>© ${C.nome}. Leituras de caráter simbólico e de orientação.</p>`}
const ind=$("#indice");
if(ind){
ind.innerHTML=C.capitulos.map((c,i)=>`<li><a href="#${c.id}"><span class="rom">${romano(i+1)}</span>${c.titulo}</a></li>`).join("");
$("#capitulos").innerHTML=C.capitulos.map((c,i)=>`<section class="cap pintura" id="${c.id}" data-img="imagens/${c.id}.jpg"><div class="wrap"><span class="num">${romano(i+1)}</span><h2>${c.titulo}</h2>`+
c.itens.map(([n,p])=>`<a class="lin" href="${zap("Olá! Gostaria de pedir: "+n+".")}"><span class="n">${n}</span><span class="p">R$ ${p},00</span></a>`).join("")+`</div></section>`).join("")}
const pol=$("#politicas");
if(pol){
if(C.minuta)$("#aviso").hidden=false;
pol.innerHTML=C.politicas.map(([t,x],i)=>`<details${i?"":" open"}><summary>${t}</summary>${[].concat(x).map(p=>`<p>${p.replace(/\[([^\]]+)\]/g,"<mark>[$1]</mark>")}</p>`).join("")}</details>`).join("")+`<p><a class="btn" style="color:var(--vinho);border-color:var(--vinho)" href="${zap("Olá! Gostaria de agendar uma tiragem.")}">Agende pelo WhatsApp</a></p>`}

document.querySelectorAll("[data-img]").forEach(e=>{const i=new Image();i.onload=()=>e.style.setProperty("--img",`url(${i.src})`);i.src=e.dataset.img});

/* Ornamentos desenhados em código */
const ESTRELA="M0-10C1-3 3-1 10 0C3 1 1 3 0 10C-1 3-3 1-10 0C-3-1-1-3 0-10z";
const asa=()=>[[-64,72],[-46,94],[-28,110],[-10,116],[8,104],[24,84]].map(([g,l])=>`<path transform="rotate(${g})" d="M0 0Q${l*.45} -10 ${l} 0Q${l*.45} 10 0 0z"/>`).join("")+[[-52,46],[-34,60],[-16,70],[2,68],[18,54]].map(([g,l])=>`<path transform="rotate(${g})" d="M0 0Q${l*.45} -7 ${l} 0Q${l*.45} 7 0 0z" opacity=".6"/>`).join("");
const ornHero=()=>`<svg class="asas" viewBox="0 0 380 140" fill="rgba(217,179,106,.08)" stroke="#d9b36a" stroke-width="1" stroke-linejoin="round" aria-hidden="true"><g transform="translate(198,82)">${asa()}</g><g transform="translate(182,82) scale(-1,1)">${asa()}</g><ellipse cx="190" cy="16" rx="26" ry="7" fill="none" stroke-width="1.4"/><path transform="translate(190,60) scale(1.2)" d="${ESTRELA}" fill="#d9b36a"/></svg>`;
const folha=(x,g)=>`<path transform="translate(${x},12) rotate(${g})" d="M0 0Q7-6 15 0Q7 6 0 0z" fill="rgba(217,179,106,.25)"/>`;
const divisor=()=>`<svg class="div" viewBox="0 0 260 24" stroke="#d9b36a" stroke-width="1" aria-hidden="true"><path d="M8 12H112M148 12H252" opacity=".6"/>${[100,84,68].map((x,i)=>folha(x,-150+i*8)).join("")}${[160,176,192].map((x,i)=>folha(x,-30-i*8)).join("")}<path transform="translate(130,12)" d="${ESTRELA}" fill="#d9b36a" stroke="none"/></svg>`;
const hero=document.querySelector(".hero .wrap");
if(hero){hero.insertAdjacentHTML("afterbegin",ornHero());
const P=[[8,12,7],[18,40,5],[30,8,6],[44,26,4],[58,10,7],[70,34,5],[82,14,6],[92,30,8],[12,62,5],[88,58,5],[26,74,4],[74,70,6]];
document.querySelector(".hero").insertAdjacentHTML("afterbegin",P.map(([x,y,s],i)=>`<svg class="tw" style="left:${x}%;top:${y}%;width:${s*2.4}px;animation-delay:${(i*.7)%4}s" viewBox="-10 -10 20 20" aria-hidden="true"><path d="${ESTRELA}" fill="#e8cf9a"/></svg>`).join(""));}
document.querySelectorAll(".cap .wrap").forEach(w=>w.insertAdjacentHTML("afterbegin",divisor()));
const ind2=document.querySelector(".indice");if(ind2)ind2.insertAdjacentHTML("afterbegin",divisor());
