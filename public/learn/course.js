/*
 * Shared engine for the /learn courses. A course page defines window.COURSE
 * (see learn/nlp.js) and then loads this file.
 *
 * Every text is a pair: [English, Hinglish]. A plain string is used as is in
 * both languages. ~word~ inside a text links to the glossary in COURSE.words.
 */
(() => {
const C=window.COURSE,L=C.lessons,WORDS=C.words,ST=C.stages;
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const col=s=>s==="ink"?"var(--black)":`var(--${s})`;
const KEY=`learn-${C.id}-v1`,UK="fastapi-ui"; // the language choice is shared by all courses
let S={ok:{},done:{},d:{}},P={};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){}
try{P=JSON.parse(localStorage.getItem(UK)||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem(UK,JSON.stringify(P))}catch(e){}};

// G: language of the page. V: language of the block being drawn (one block can differ from the page)
let G=P.lang==="hi"?"hi":"en",V=G;
const pick=(p,g)=>p==null?"":Array.isArray(p)?p[g==="hi"?1:0]??p[0]:p;
const t=p=>pick(p,V),bound=()=>{const g=V;return p=>pick(p,g)};
const word=w=>{const k=w.toLowerCase();return WORDS[k]?k:WORDS[k.replace(/s$/,"")]?k.replace(/s$/,""):null};
const tx=h=>h.replace(/~([^~]+)~/g,(_,w)=>word(w)?`<button class="t" data-w="${word(w)}">${w}</button>`:w);
const lab=k=>C.caps?.[k]||k[0].toUpperCase()+k.slice(1);
const cpy=()=>t(["Copy","Copy karo"]);
const copy=(name,c)=>`<div class="cp"><header><span>${esc(name)}</span><button data-copy="${esc(c)}">${cpy()}</button></header><pre>${esc(c)}</pre></div>`;

/* ---------- figures ---------- */
const F={
  // boxes joined by arrows: items are [title, small text]
  flow:(items,on)=>`<ol class="fl">${items.map((x,i)=>`<li class="${i===on?"on":""}">${esc(x[0])}${x[1]?`<small>${esc(x[1])}</small>`:""}</li>`).join("")}</ol>`,
  // horizontal bars: rows are [label, value, series 1-3]
  bars:(rows,o={})=>{const m=o.max||Math.max(...rows.map(r=>r[1]))||1,f=o.fmt||(v=>v);return`${o.title?`<p class="ft">${esc(o.title)}</p>`:""}<div class="bs" style="--lw:${o.lw||84}px">${rows.map(r=>`<div><span class="lb">${esc(r[0])}</span><span class="br"><i class="s${r[2]||1}" style="width:calc((100% - 64px)*${Math.max(0,r[1]/m)})"></i><span class="vl">${esc(f(r[1]))}</span></span></div>`).join("")}</div>`},
  // table of numbers: rows are [label, [values]]; hl(r,c) marks a cell
  matrix:(cols,rows,hl=()=>false,corner="")=>`<div class="tw"><table class="tb mx"><thead><tr><th>${esc(corner)}</th>${cols.map(c=>`<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((r,i)=>`<tr><th scope="row">${esc(r[0])}</th>${r[1].map((v,j)=>`<td class="${hl(i,j)?"hl":""}">${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`,
  tokens:(a)=>`<div class="tk">${a.map(x=>Array.isArray(x)?`<span class="${x[1]}">${esc(x[0])}</span>`:`<span>${esc(x)}</span>`).join("")}</div>`,
  legend:a=>`<div class="lg">${a.map(([n,s])=>`<span style="--k:var(--s${s})">${esc(n)}</span>`).join("")}</div>`,
  // x-y chart: pts {x,y,l,s,dx,dy,a}, lines {d:[[x,y]],s,dash,l}, arrows {a:[x,y],b:[x,y],s}
  plot:o=>{const W=o.w||(innerWidth<600?380:600),H=o.h||360,l=o.yl?58:44,r=18,tp=14,b=o.xl?48:32,X=v=>l+(v-o.x[0])/(o.x[1]-o.x[0])*(W-l-r),Y=v=>H-b-(v-o.y[0])/(o.y[1]-o.y[0])*(H-b-tp),id="m"+Math.random().toString(36).slice(2,7);
    const xt=o.xt||[],yt=o.yt||[],c=s=>s?`var(--s${s})`:"var(--soft)";
    return`<svg class="pl" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.alt||"")}"><defs>${[0,1,2,3].map(s=>`<marker id="${id+s}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c(s)}"/></marker>`).join("")}</defs>`
    +yt.map(v=>`<path d="M${l} ${Y(v)}H${W-r}" stroke="var(--grid)"/><text class="mut" x="${l-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join("")
    +xt.map(v=>`<text class="mut" x="${X(v)}" y="${H-b+18}" text-anchor="middle">${v}</text>`).join("")
    +`<path d="M${l} ${tp}V${H-b}H${W-r}" fill="none" stroke="var(--soft)"/>`
    +(o.xl?`<text x="${(l+W-r)/2}" y="${H-8}" text-anchor="middle">${esc(o.xl)}</text>`:"")+(o.yl?`<text transform="translate(16 ${(tp+H-b)/2}) rotate(-90)" text-anchor="middle">${esc(o.yl)}</text>`:"")
    +(o.lines||[]).map(q=>`<path d="M${q.d.map(p=>X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1)).join("L")}" fill="none" stroke="${c(q.s)}" stroke-width="2" stroke-linejoin="round" ${q.dash?'stroke-dasharray="6 4"':""}/>${q.l?`<text x="${X(q.d.at(-1)[0])+(q.dx??-6)}" y="${Y(q.d.at(-1)[1])+(q.dy??-8)}" text-anchor="${q.a||"end"}">${esc(q.l)}</text>`:""}`).join("")
    +(o.arrows||[]).map(q=>`<path d="M${X(q.a[0])} ${Y(q.a[1])}L${X(q.b[0])} ${Y(q.b[1])}" stroke="${c(q.s)}" stroke-width="2" marker-end="url(#${id+(q.s||0)})" ${q.dash?'stroke-dasharray="6 4"':""}/>`).join("")
    +(o.pts||[]).map(p=>`<g><circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.r||6}" fill="${c(p.s)}" stroke="var(--bg)" stroke-width="2"/><title>${esc(p.l||`${+p.x.toFixed(3)}, ${+p.y.toFixed(3)}`)}</title>${p.l&&!p.q?`<text x="${X(p.x)+(p.dx??10)}" y="${Y(p.y)+(p.dy??5)}" text-anchor="${p.a||"start"}">${esc(p.l)}</text>`:""}</g>`).join("")+"</svg>"}
};

/* ---------- blocks: every section can be redrawn in the other language on its own ---------- */
const B={},A4={};
const head=(k,h)=>`<div class="sh"><h2>${h}</h2><button data-flip="${k}">${t(["Hinglish","English"])}</button></div>`;
function draw(k,lg){const e=document.querySelector(`[data-bk="${k}"]`);if(!e)return;V=lg;e.dataset.l=lg;e.lang=lg==="hi"?"hi-Latn":"en";e.innerHTML=B[k]();A4[k]?.(e);V=G}
const code=p=>{const src=p.rows.map(r=>r[0]).join("\n");return`<div class="cx"><header><span>${esc(t(p.code))}</span><button data-copy="${esc(src)}">${cpy()}</button></header>${p.rows.map(r=>`<div class="ln ${r[0]?"":"e"}"><code>${esc(r[0])}</code><span>${tx(r[1]?t([r[1],r[2]]):"")}</span></div>`).join("")}</div>`};
const out=s=>`<div class="out"><b>${t(["What it prints","Yeh print hoga"])}</b><pre>${esc(s)}</pre></div>`;
function part(p,k,i){
  if(Array.isArray(p)||typeof p==="string"){const h=t(p);return tx(/^<(p|ul|ol|h4|div)\b/.test(h)?h:`<p>${h}</p>`)}
  if(p.like)return`<div class="like"><h3>${t(["Think of it like this: ","Aise socho: "])+esc(t(p.like[0]))}</h3><p>${tx(t(p.like[1]))}</p></div>`;
  if(p.rows)return code(p)+(p.out?out(p.out):"");
  if(p.snip)return copy(t(p.snip),p.src)+(p.out?out(p.out):'<div style="height:16px"></div>');
  if(p.fig)return`<figure class="fig">${p.fig(bound(),F)}${p.cap?`<figcaption>${tx(t(p.cap))}</figcaption>`:""}</figure>`;
  if(p.table)return`<div class="tw"><table class="tb"><thead><tr>${p.table[0].map(c=>`<th scope="col">${tx(t(c))}</th>`).join("")}</tr></thead><tbody>${p.table.slice(1).map(r=>`<tr>${r.map(c=>`<td>${tx(t(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  if(p.math)return`<div class="math">${t(p.math)}</div>`;
  if(p.note)return`<div class="warn">${tx(t(p.note))}</div>`;
  if(p.demo)return`<div class="box dem" data-demo="${i}"></div>`;
  return""}
const list=(a,g="ul")=>`<${g}>${a.map(x=>`<li>${tx(t(x))}</li>`).join("")}</${g}>`;

/* ---------- map ---------- */
const LT=l=>t(l.t);
function map(){V=G;const n=L.findIndex(l=>!S.done[l.id]);
  $("lines").innerHTML=ST.map((s,i)=>{const ls=L.map((l,j)=>[l,j]).filter(x=>x[0].s===i);return`<section class="st ${s.c}" style="--c:${col(s.c)};--k:${ls.length}"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M5 0V5L38 38H60"/></svg><h2>${t(s.t)}</h2><ol>${ls.map(([l,j])=>`<li><a href="#${l.id}" class="${S.done[l.id]?"ok ":""}${j===n?"now":""}"><i>${S.done[l.id]?"✓":j+1}</i><span>${LT(l)}</span></a></li>`).join("")}</ol></section>`}).join("");
  const c=L.filter(l=>S.done[l.id]).length;$("pr").textContent=c?t([`${c} of ${L.length} lessons done`,`${L.length} mein se ${c} lessons poore`]):"";
  const a=$("cont");a.href="#"+(n<0?"practice":L[n].id);
  a.textContent=n<0?t(["All done. Go to practice","Sab poora! Practice par jao"]):c?t(["Continue with lesson","Aage badho: lesson"])+` ${n+1}: ${LT(L[n])}`:t(["Start lesson 1","Lesson 1 shuru karo"])}

/* ---------- exercises: {mc,o,a,why,code} {fill,code,a,why,hint} {order,o,why} ---------- */
const mixed=(n,seed)=>{const a=[...Array(n).keys()];let x=seed*7919+13;for(let i=n-1;i>0;i--){x=(x*1103515245+12345)%2147483648;const j=Math.floor(x/65536)%(i+1);[a[i],a[j]]=[a[j],a[i]]}if(n>2&&a.every((v,i)=>v===i))a.reverse();return a};
const T={},seedOf=k=>([...k].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>1)%9973;
function task(k,id,i){T[k]=[id,i];const q=L.find(l=>l.id===id).tasks[i],ok=S.ok[k],sd=seedOf(k),op=(q.o||[]).map(t),mono=q.order&&/[=(@]/.test(q.o.map(x=>pick(x,"en")).join(""));
  let h=`<div class="q" data-k="${k}" data-l="${V}"><p>${esc(t(q.mc||q.fill||q.order))}</p>`;
  if(q.mc){if(q.code)h+=`<pre style="margin-bottom:12px">${esc(q.code)}</pre>`;h+=`<div class="ops">${mixed(op.length,sd).map(j=>`<button data-o="${j}" ${ok?"disabled":""} class="${ok&&j===q.a?"yes":""}">${esc(op[j])}</button>`).join("")}</div>`}
  if(q.fill){let n=0;const d=S.d[k]||[];h+=`<pre>${esc(q.code).replace(/___/g,()=>{const a=q.a[n],v=ok?(typeof ok==="object"&&ok[n])||a[0]:d[n]||"";return`<input data-b="${n}" aria-label="${t(["Blank","Khaali jagah"])} ${++n}" value="${esc(v)}" size="${Math.max(6,a[0].length+2)}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" ${ok?"disabled":""}>`})}</pre>`+(ok?"":`<div class="row" style="margin-top:12px"><button class="go" data-chk>${t(["Check","Check karo"])}</button><button data-hint>Hint</button><button data-ans hidden>${t(["Show answer","Jawab dikhao"])}</button></div>`)}
  if(q.order){const p=ok?q.o.map((_,j)=>j):S.d[k]||[];h+=`<div class="or ${mono?"mono":""}">${p.length?p.map(j=>`<button data-out="${j}" ${ok?"disabled":""}>${esc(op[j])}</button>`).join(""):`<span style="padding:6px;color:var(--soft)">${t(["Tap the lines below in the right order","Neeche ki lines ko sahi order mein tap karo"])}</span>`}</div><div class="ops ${mono?"mono":""}">${mixed(op.length,sd).filter(j=>!p.includes(j)).map(j=>`<button data-in="${j}">${esc(op[j])}</button>`).join("")}</div>`+(ok?"":`<div class="row" style="margin-top:12px"><button class="go" data-chk ${p.length<op.length?"disabled":""}>${t(["Check","Check karo"])}</button><button data-ans hidden>${t(["Show answer","Jawab dikhao"])}</button></div>`)}
  return h+`<p class="fb ${ok?"k":""}" aria-live="polite">${ok?t(["Right. ","Sahi! "])+esc(t(q.why)):""}</p></div>`}
function redo(q,k){V=q.dataset.l;q.outerHTML=task(k,...T[k]);V=G}
function right(q,k,v){S.ok[k]=v||1;delete S.d[k];redo(q,k);document.querySelector(`[data-k="${k}"] .fb`)?.scrollIntoView({block:"nearest"});const l=L.find(x=>x.id===k.split("|")[0]);if(l&&l.tasks.every((_,i)=>S.ok[l.id+"|"+i]))S.done[l.id]=1;save();map();end()}
const clean=s=>s.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\s+/g," ").trim(),fits=(a,v)=>a.some(x=>clean(x)===clean(v));

/* ---------- lesson ---------- */
let cur=null;
const vid=([id,name])=>`<a class="vid" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="var(--red)"/><path d="M16 12.500l13 7.500-13 7.500z" fill="#fff"/></svg><span><b>${t(["Watch this topic","Is topic ka video dekho"])}</b><small>${esc(name)}. ${t(["CampusX on YouTube, in Hindi","CampusX, YouTube par, Hindi mein"])}</small></span></a>`;
B.vid=()=>cur.v.map(vid).join("");
B.mis=()=>head("mis",t(["Common mistakes","Aam galtiyan"]))+`<div class="mis">${list(cur.mis)}</div>`;
B.tasks=()=>head("tasks","Practice")+cur.tasks.map((_,j)=>task(cur.id+"|"+j,cur.id,j)).join("");
B.iq=()=>head("iq",t(["Asked in interviews","Interview mein poocha jaata hai"]))+`<p>${t(["Say your answer out loud first, then open it.","Pehle apna jawab bol kar dekho, phir kholo."])}</p><div class="iq">${cur.iq.map(q=>`<details><summary>${esc(t(q[0]))}</summary><p>${tx(t(q[1]))}</p></details>`).join("")}</div>`;
B.recap=()=>head("recap",t(["Remember","Yaad rakho"]))+list(cur.recap);
function end(){const e=$("end");if(!e||!cur)return;V=G;const i=L.indexOf(cur),n=L[i+1],d=S.done[cur.id];
  e.innerHTML=`${d?`<p class="say" style="margin:0 0 14px!important">${t([`Lesson ${i+1} done. Well done!`,`Lesson ${i+1} poora. Shabash!`])}</p>`:""}<div class="row">${i?`<a class="btn" href="#${L[i-1].id}">${t(["Back","Peeche"])}</a>`:""}<a class="btn ${d?"go":""}" href="#${n?n.id:"practice"}">${n?t(["Next: ","Agla: "])+LT(n):t(["Go to practice","Practice par jao"])}</a>${d?"":`<button id="md">${t(["Mark as done","Poora mark karo"])}</button>`}</div>`}
function lhead(){V=G;const l=cur,i=L.indexOf(l),s=ST[l.s];$("lesson").style.setProperty("--c",col(s.c));$("lh").className=s.c;
  $("lh").firstElementChild.innerHTML=`<p>${t([`Lesson ${i+1} of ${L.length}`,`Lesson ${i+1} / ${L.length}`])}, ${t(s.t)}</p><h1>${LT(l)}</h1><p class="g">Goal: ${t(l.goal)}</p>`}
function lesson(l){cur=l;lhead();Object.keys(B).filter(k=>/^b\d+$/.test(k)).forEach(k=>{delete B[k];delete A4[k]});
  l.b.forEach((s,i)=>{const k="b"+i;B[k]=()=>head(k,t(s.h))+s.p.map((p,j)=>part(p,k,j)).join("");A4[k]=e=>e.querySelectorAll("[data-demo]").forEach(d=>s.p[+d.dataset.demo].demo(d,bound(),F))});
  const ks=[l.v?.length&&"vid",...l.b.map((_,i)=>"b"+i),"mis","tasks","iq","recap"].filter(Boolean);
  $("lb").innerHTML=ks.map(k=>`<section data-bk="${k}"></section>`).join("")+'<div id="end" style="margin-top:28px"></div>';ks.forEach(k=>draw(k,G));end()}

/* ---------- practice and words pages ---------- */
let MX=[];
function mix(){let p=L.filter(l=>S.done[l.id]);if(p.length<2)p=L.slice(0,3);const a=p.flatMap(l=>l.tasks.map((q,i)=>[l.id,i,q])).filter(q=>!q[2].order);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}for(const o of[S.ok,S.d])Object.keys(o).forEach(k=>k.startsWith("mix")&&delete o[k]);MX=a.slice(0,5)}
B.mix=()=>head("mix","Quick mix")+`<p>${t(["Five random questions from the lessons you have finished. A few minutes a day helps you remember.","Aapke poore kiye lessons se paanch random sawaal. Roz kuch minute karoge to yaad rahega."])}</p>`+MX.map((m,i)=>task("mix|"+i,m[0],m[1])).join("")+`<button id="again">${t(["Give me five more","Paanch aur do"])}</button>`;
const para=h=>/^<(p|ul|ol)\b/.test(h)?h:`<p>${h}</p>`;
B.pj=()=>head("pj","Mini projects")+`<p>${t(["Build these on your own computer. Try for ten minutes before you open a hint. Getting stuck is part of learning.","Inhe apne computer par banao. Hint kholne se pehle das minute try karo. Atakna bhi seekhne ka hissa hai."])}</p>`+C.projects.map(p=>`<section style="border-top:4px solid var(--red);padding:18px 0"><h3>${t(p.t)}</h3><p style="color:var(--soft);margin:4px 0 10px">${t(p.when)}</p>${tx(para(t(p.x)))}${p.hints.map((x,j)=>`<details><summary>Hint ${j+1}</summary><p>${t(x)}</p></details>`).join("")}<details><summary>${t(["See one solution","Ek solution dekho"])}</summary>${copy(p.file,p.sol.trim())}</details></section>`).join("");
B.cs=()=>head("cs","Cheat sheet")+`<div class="wd">${C.cheats.map(r=>`<div><code>${esc(r[0])}</code><p>${t([r[1],r[2]])}</p></div>`).join("")}</div>`;
let WQ="";
B.wl=()=>head("wl",t(["Words in plain language","Words ka aasan matlab"]))+`<label for="wq" style="display:block;max-width:420px;font-weight:600">${t(["Find a word","Word dhoondho"])}<input id="wq" type="search" autocomplete="off" value="${esc(WQ)}"></label><div class="wd" id="wls" style="margin-top:18px"></div>`;
A4.wl=()=>{const b=bound(),r=()=>{WQ=$("wq").value;const q=WQ.toLowerCase().trim(),a=Object.keys(WORDS).sort().filter(k=>(k+" "+b(WORDS[k])).toLowerCase().includes(q));$("wls").innerHTML=a.length?a.map(k=>`<div><b>${lab(k)}</b><p>${esc(b(WORDS[k]))}</p></div>`).join(""):`<p>${b(["No word like that yet.","Aisa koi word nahi mila."])}</p>`};$("wq").oninput=r;r()};

/* ---------- language and theme ---------- */
const root=document.documentElement,dark=()=>root.dataset.theme==="dark";
function ui(){V=G;root.lang=G==="hi"?"hi-Latn":"en";document.querySelectorAll("[data-t]").forEach(e=>{e.innerHTML=t(C.ui[e.dataset.t])});document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===G));$("th").textContent=dark()?"Light":"Dark";$("th").setAttribute("aria-label",dark()?"Switch to light mode":"Switch to dark mode")}
function setLang(g){const y=scrollY,h=root.scrollHeight;P.lang=G=g;save();ui();map();if(cur)lhead();document.querySelectorAll("main:not([hidden]) [data-bk]").forEach(e=>draw(e.dataset.bk,G));end();scrollTo(0,y*root.scrollHeight/h)}

/* ---------- events ---------- */
let tipFrom=null;const shut=()=>{$("tip").hidden=true};
function tip(w,lg){V=lg;$("tip").innerHTML=`<b>${lab(w)}</b><br>${esc(t(WORDS[w]))}<br><button class="tf" data-tw="${w}" data-tl="${lg==="hi"?"en":"hi"}">${lg==="hi"?"English":"Hinglish"}</button><button class="cl" aria-label="Close" data-x>✕</button>`;$("tip").hidden=false;V=G}
async function toClip(s){try{await navigator.clipboard.writeText(s);return true}catch(e){const a=document.createElement("textarea");a.value=s;a.style.position="fixed";a.style.opacity=0;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(x){}a.remove();return ok}}
document.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b){if(!e.target.closest("#tip"))shut();return}const d=b.dataset;
  if(d.w){tipFrom=b;return tip(d.w,b.closest("[data-bk]")?.dataset.l||G)}if(d.tw)return tip(d.tw,d.tl);
  shut();if(d.x!=null){tipFrom?.focus();return}
  if(d.lang)return setLang(d.lang);
  if(b.id==="th"){root.dataset.theme=dark()?"light":"dark";try{localStorage.setItem("iitmbshub-theme",root.dataset.theme)}catch(x){}return ui()}
  if(d.flip){const s=b.closest("[data-bk]");draw(d.flip,s.dataset.l==="hi"?"en":"hi");s.querySelector("[data-flip]").focus({preventScroll:true});return}
  if(d.copy!=null){const o=b.textContent,hi=o==="Copy karo";b.textContent=await toClip(d.copy)?(hi?"Copy ho gaya":"Copied"):(hi?"Khud select karke copy karo":"Select and copy by hand");setTimeout(()=>b.textContent=o,1500);return}
  if(b.id==="again"){const s=b.closest("[data-bk]");mix();draw("mix",s.dataset.l);s.scrollIntoView();return}
  if(b.id==="md"){S.done[cur.id]=1;save();map();end();return}
  const q=b.closest(".q");if(!q)return;const k=q.dataset.k,[id,i]=T[k],c=L.find(l=>l.id===id).tasks[i],f=q.querySelector(".fb"),lg=q.dataset.l,no=p=>{f.className="fb x";f.textContent=pick(p,lg)};
  if(d.o!=null){if(+d.o===c.a)right(q,k);else{b.className="no";b.disabled=true;no(["Not this one. Try again.","Yeh nahi. Phir se try karo."])}}
  if(d.in!=null||d.out!=null){const p=S.d[k]||[];S.d[k]=d.in!=null?[...p,+d.in]:p.filter(x=>x!==+d.out);save();redo(q,k)}
  if(d.hint!=null){f.className="fb";f.textContent="Hint: "+pick(c.hint,lg)}
  if(d.ans!=null)right(q,k);
  if(d.chk!=null){let bad=0;if(c.fill)q.querySelectorAll("input").forEach((x,j)=>{const g=fits(c.a[j],x.value);x.className=g?"yes":"no";if(!g)bad++});else bad=S.d[k].findIndex((x,j)=>x!==j)+1;
    if(!bad)right(q,k,c.fill?[...q.querySelectorAll("input")].map(x=>x.value):0);else{q.querySelector("[data-ans]").hidden=false;c.fill?no(["Not yet. Look at the blank with the red border.","Abhi nahi. Laal border wali jagah dekho."]):no([`Line ${bad} isn't in the right place. Tap a line to take it out.`,`Line ${bad} sahi jagah par nahi hai. Hatane ke liye line par tap karo.`])}}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")shut();if(e.key==="Enter"&&e.target.dataset?.b)e.target.closest(".q").querySelector("[data-chk]").click()});
document.addEventListener("input",e=>{const q=e.target.closest?.(".q");if(q&&e.target.dataset.b){S.d[q.dataset.k]=[...q.querySelectorAll("input")].map(x=>x.value);save()}});
addEventListener("storage",e=>{if(e.key==="iitmbshub-theme"&&(e.newValue==="dark"||e.newValue==="light")){root.dataset.theme=e.newValue;ui()}});
function show(){shut();const h=location.hash.slice(1),l=L.find(x=>x.id===h),v=l?"lesson":["practice","words"].includes(h)?h:"map";
  ["map","lesson","practice","words"].forEach(i=>$(i).hidden=i!==v);
  document.querySelectorAll("#top a").forEach(a=>a.hash==="#"+(l?"map":v)?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  if(l)lesson(l);else{cur=null;$("lb").innerHTML=""}
  if(v==="practice"){if(!MX.length)mix();draw("mix",G);draw("pj",G)}
  if(v==="words"){draw("cs",G);draw("wl",G)}scrollTo(0,0)}
addEventListener("hashchange",show);
ui();map();show();
})();
