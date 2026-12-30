/* AISUL constructor: state lives in the hash (#/r/round/solo/prong/100/white/585/white/170), so a link reopens the same ring. */
const WA='77006899152';
const SHAPES={round:'Круг',princess:'Принцесса',radiant:'Радиант',cushion:'Кушон',oval:'Овал',pear:'Груша',heart:'Сердце',marquise:'Маркиз',emerald:'Изумруд',asscher:'Ашер'};
const BANDS={solo:['Solo','Гладкая шинка'],pave:['Solo Pavé','Дорожка мелких бриллиантов на шинке'],trio:['Trio','Два бриллианта по бокам'],triopave:['Trio Pavé','Боковые бриллианты и дорожка на шинке']};
const SETS={prong:['Крапаны','Камень держат лапки, он открыт свету'],halo:['Ореол','Кольцо мелких бриллиантов вокруг камня'],bezel:['Безель','Камень в сплошной золотой рамке']};
const PRICE={solo:550,pave:650,bezel:650,halo:700,trio:800,pavehalo:800,triopave:900,triohalo:950,triopavehalo:1050}; // тыс. ₸ за 1 карат, 585
const METAL={white:['Белое','w','#DADDE2'],yellow:['Жёлтое','y','#E3B75E'],rose:['Розовое','r','#DE9C82']};
const COL={white:['Белый','#F6F8FB'],green:['Зелёный','#1F9A5C',[8,134,72]],yellow:['Жёлтый','#F2CF3E',[246,200,20]],pink:['Розовый','#F29CBC',[244,128,172]],blue:['Синий','#2F66D0',[28,84,206]],ruby:['Рубин','#A80F38',[172,6,50]],red:['Красный','#DC2A24',[216,26,26]],violet:['Фиолетовый','#7443BE',[108,54,196]],black:['Чёрный','#24262C',[34,36,44]],orange:['Оранжевый','#EE8B2D',[240,116,16]]};
const CT=[100,150,200,300,400,500],SIZES=Array.from({length:17},(_,i)=>150+i*5);
const app=document.getElementById('app'),$=(q,r=document)=>r.querySelector(q);
const D={shape:'round',band:'solo',set:'prong',ct:100,metal:'white',proof:585,color:'white',size:170,type:'ring',stud:'classic'};let S={...D},ST={},filter='all',shapeF='',lim=8,homeY=null;history.scrollRestoration='manual';
const WORKS=[['o1','Маркиз, жёлтое золото'],['o2','Бриллиант огранки «изумруд» 2\u00a0ct, белое золото\u00a0750'],['o3','Круглый бриллиант на гладкой шинке'],['o4','Два камня: маркиз и коньячный бриллиант'],['o5','Груша с двумя боковыми бриллиантами'],['o6','Кольцо-дорожка из камней огранки «изумруд»']];
const STUDIO=['Кольцо, круглый бриллиант и дорожка на шинке','Кольцо, огранка «изумруд»','Кольцо, овал в глухой оправе, жёлтое золото','Кольцо, маркиз с боковыми бриллиантами','Кольцо-цветок, круглый бриллиант','Кольцо, маркиз в ореоле','Кольцо, круглый бриллиант на гладкой шинке','Кольцо, португальская огранка','Кольцо-дорожка','Пусеты, круглые бриллианты','Пусеты мартини','Пусеты с ореолом','Серьги, груша в ореоле','Теннисный браслет'];
const style=s=>s.set==='bezel'?'bezel':s.set==='halo'?(s.band==='solo'?'halo':s.band+'halo'):s.band;
const file=s=>s.type==='stud'?`${s.shape}_stud${s.stud}`:`${s.shape}_${style(s)}`;
const img=s=>`img/${file(s)}_${METAL[s.metal][1]}.webp`,thumb=s=>`img/t/${file(s)}_${METAL[s.metal][1]}.webp`;
const price=s=>s.type==='stud'?0:(PRICE[style(s)]+(s.ct-100)*2+(s.proof===750?100:0)+(s.color!=='white'?s.ct:0))*1000;
const fmt=n=>n.toLocaleString('ru-RU').replace(/,/g,' ')+' ₸',ctT=c=>String(c/100).replace('.',',')+'\u00a0ct',szT=v=>String(v/10).replace('.',',');
const name=s=>s.type==='stud'?`Пусеты ${s.stud==='halo'?'с ореолом':'классика'}`:s.set==='bezel'?'Bezel':BANDS[s.band][0]+(s.set==='halo'?' Halo':'');
const hash=s=>s.type==='stud'?`#/s/${s.shape}/${s.stud}/${s.metal}/${s.proof}/${s.color}`:`#/r/${s.shape}/${s.band}/${s.set}/${s.ct}/${s.metal}/${s.proof}/${s.color}/${s.size}`;
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a=>a.href=waLink('Здравствуйте! Хочу подобрать украшение с бриллиантом AISUL.'));
/* carats: the shot shows a 2 ct stone on a size 17 band; diameter goes with the cube root of the weight */
const K=s=>s.type==='stud'?1:Math.cbrt(s.ct/200),plate=s=>`img/plate_${style(s).includes('pave')?'pave':'solo'}_${METAL[s.metal][1]}.webp`;
const orig=s=>{const b=ST[`${s.shape}_solo`];return b?`${(b[0]+b[2])/2}% ${(b[1]+b[3])/2}%`:'50% 40%'};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2200)};

function home(){document.body.className='';document.title='AISUL. Соберите своё кольцо с бриллиантом';
 app.innerHTML=`<section class="hero"><div><h1>Соберите своё кольцо</h1><p>Выберите форму бриллианта, оправу и золото. Цена считается сразу.</p><a class="btn" href="${hash({...D,shape:'round'})}">Собрать кольцо</a></div><img src="${img({...D,shape:'oval',band:'pave',set:'halo'})}" alt="Кольцо с овальным бриллиантом в ореоле, белое золото" width="1100" height="1100"></section>
 <section id="shapes"><h2>Форма бриллианта</h2><div class="shapes">${Object.entries(SHAPES).map(([k,v])=>`<a class="card" style="--o:${orig({shape:k})}" href="${hash({...D,shape:k})}"><div class="ph"><img loading="lazy" src="${thumb({...D,shape:k})}" alt="" width="360" height="360"></div><b>${v}</b></a>`).join('')}</div></section>
 <section id="catalog"><h2>Каталог</h2><div class="row" style="margin-top:20px" id="ft"></div><div class="row scroll" style="margin-top:10px" id="fs"></div><div class="grid" id="gr"></div><p style="text-align:center;margin-top:24px"><button class="btn ghost" id="more">Показать ещё</button></p></section>
 <section id="studio"><h2>Украшения AISUL</h2><div class="studio">${STUDIO.map((t,i)=>`<button data-i="${i}"><img loading="lazy" src="real/s${i+1}.webp" alt="${t}" width="700" height="700"></button>`).join('')}</div></section>
 <section id="works"><h2>Наши работы</h2><div class="works">${WORKS.map(([f,t])=>`<button data-ph="${f}"><img loading="lazy" src="real/${f}.webp" alt="" width="1200" height="1600"><span>${t}</span></button>`).join('')}</div></section>
 <section><h2>Как мы работаем</h2><div class="facts"><div><b>Геммолог подбирает камень</b><span>Лабораторный или натуральный бриллиант, изумруд, сапфир, рубин.</span></div><div><b>Сертификат на бриллианты</b><span>GIA, IGI, Spectrum или IDT.</span></div><div><b>Ателье в Дубае</b><span>Делаем и по вашему эскизу.</span></div><div><b>Бесплатная доставка по миру</b><span>И пожизненная гарантия на изделие.</span></div></div></section>`;
 const list=()=>{const R=[];for(const sh of (shapeF?[shapeF]:Object.keys(SHAPES))){if(filter!=='stud')for(const [b,st] of [['solo','prong'],['pave','prong'],['solo','halo'],['trio','prong'],['solo','bezel'],['pave','halo'],['triopave','prong'],['trio','halo'],['triopave','halo']])R.push({...D,shape:sh,band:b,set:st});if(filter!=='ring')for(const t of ['classic','halo'])R.push({...D,type:'stud',shape:sh,stud:t});}
   if(!shapeF){const k=Object.keys(SHAPES).length,per=R.length/k,o=[];for(let i=0;i<per;i++)for(let j=0;j<k;j++)o.push(R[j*per+(i+j)%per]);return o}return R};
 const draw=()=>{$('#ft').innerHTML=[['all','Все'],['ring','Кольца'],['stud','Пусеты']].map(([k,v])=>`<button class="chip" aria-pressed="${filter===k}" data-f="${k}">${v}</button>`).join('');
   $('#fs').innerHTML=[['','Любая форма'],...Object.entries(SHAPES)].map(([k,v])=>`<button class="chip" aria-pressed="${shapeF===k}" data-s="${k}">${v}</button>`).join('');
   const L=list();$('#gr').innerHTML=L.slice(0,lim).map(s=>`<a class="card" href="${hash(s)}"><div class="ph"><img loading="lazy" src="${thumb(s)}" alt="" width="360" height="360"></div><b>${name(s)}</b><span>${SHAPES[s.shape]}<br>${s.type==='stud'?'Цена по запросу':'от '+fmt(price(s))}</span></a>`).join('');$('#more').style.display=L.length>lim?'':'none';$('#more').textContent=`Показать ещё ${Math.min(12,L.length-lim)}`};
 $('#studio').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const d=$('#photo');$('img',d).src=`real/s${+b.dataset.i+1}.webp`;$('img',d).alt=STUDIO[b.dataset.i];$('p',d).textContent='';d.showModal()};
 $('#works').onclick=e=>{const b=e.target.closest('[data-ph]');if(!b)return;const w=WORKS.find(x=>x[0]===b.dataset.ph),d=$('#photo');$('img',d).src=`real/${w[0]}.webp`;$('img',d).alt=w[1];$('p',d).textContent=w[1];d.showModal()};
 $('#catalog').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='more')lim+=12;else{lim=8;if('f' in b.dataset)filter=b.dataset.f;if('s' in b.dataset)shapeF=b.dataset.s}const x=$('#fs').scrollLeft;draw();$('#fs').scrollLeft=x};draw();}

/* picture: metal variant + coloured centre stone. The stone keeps its own light: dark facets go deep, middle ones take the colour, sparks stay white. */
const cache={},ready={},load=u=>cache[u]||(cache[u]=new Promise((r,j)=>{const i=new Image();i.onload=()=>{ready[u]=1;r(i)};i.onerror=()=>{delete cache[u];j(u)};i.src=u}));let job=0;
const N=1100,mk=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function tint(x,a,m,s){const c=COL[s.color][2],B=ST[file(s)]||[10,10,90,90],k=N/100,X=Math.max(0,Math.floor((B[0]-2)*k)),Y=Math.max(0,Math.floor((B[1]-2)*k)),w=Math.min(N-X,Math.ceil((B[2]-B[0]+4)*k)),h=Math.min(N-Y,Math.ceil((B[3]-B[1]+4)*k));
 const M=mk(w,h).getContext('2d',{willReadFrequently:true});M.drawImage(m,-X,-Y,N,N);const A=M.getImageData(0,0,w,h).data,I=x.getImageData(X,Y,w,h),d=I.data,H=new Uint32Array(256);let n=0;
 for(let i=0;i<d.length;i+=4)if(A[i+3]>200){H[(d[i]*77+d[i+1]*150+d[i+2]*29)>>8]++;n++}
 const q=f=>{let t=0;for(let v=0;v<256;v++){t+=H[v];if(t>=n*f)return v}return 255},lo=q(.03),hi=Math.max(lo+40,q(.985)),bl=s.color==='black';
 const st=bl?[[0,.12,0],[.55,.62,0],[.82,1.5,.05],[1,1,.62]]:[[0,.16,0],[.38,.62,0],[.72,1.02,.06],[.9,1.08,.34],[1,1,.86]],L=new Uint8ClampedArray(768);
 for(let v=0;v<256;v++){const t=Math.min(1,Math.max(0,(v-lo)/(hi-lo)));let j=1;while(st[j][0]<t)j++;const p=st[j-1],e=st[j],u=(t-p[0])/(e[0]-p[0]),g=p[1]+(e[1]-p[1])*u,wh=p[2]+(e[2]-p[2])*u;for(let i=0;i<3;i++)L[v*3+i]=c[i]*g*(1-wh)+255*wh}
 for(let i=0;i<d.length;i+=4){const al=A[i+3]/255;if(!al)continue;const v=((d[i]*77+d[i+1]*150+d[i+2]*29)>>8)*3;for(let j=0;j<3;j++)d[i+j]+=(L[v+j]-d[i+j])*al}
 x.putImageData(I,X,Y)}
/* layers: bare band, side stones, head. Only the stones move with the carats, the band stays (src/head.py builds the masks and draws the same way) */
let lay=null,kNow=0,raf=0;
function layers(o,p,h,B){const cut=(row,x0,w)=>{const c=mk(N),x=c.getContext('2d');x.drawImage(h,0,row*550,550,550,0,0,N,N);x.globalCompositeOperation='source-in';x.drawImage(o,0,0);if(w){x.globalCompositeOperation='destination-in';x.fillRect(x0,0,w,N)}return c};
 const cx=(B[0]+B[2])/200*N,cy=(B[1]+B[3])/200*N;return {p,cx,cy,head:cut(0),side:B.length>4?[[cut(1,0,cx),B[4]/100*N,B[5]/100*N],[cut(1,cx,N-cx),B[6]/100*N,B[7]/100*N]]:[]}}
function compose(x,L,k){const put=(c,k,ax,ay,bx,by)=>x.drawImage(c,bx-ax*k,by-ay*k,N*k,N*k),q=k**.45;x.imageSmoothingQuality='high';x.drawImage(L.p,0,0,N,N);
 for(const [c,ax,ay] of L.side)put(c,q,ax,ay,L.cx+(ax-L.cx)*k,L.cy+(ay-L.cy)*k);put(L.head,k,L.cx,L.cy,L.cx,L.cy)}
function grow(x,to){cancelAnimationFrame(raf);const from=kNow||to,t0=performance.now(),T=matchMedia('(prefers-reduced-motion:reduce)').matches||from===to?0:380;
 const f=()=>{const t=T?Math.min(1,(performance.now()-t0)/T):1,e=1-(1-t)**3;kNow=from+(to-from)*e;compose(x,lay,kNow);if(t<1)raf=requestAnimationFrame(f)};f()}
async function paint(){const id=++job,s={...S},cv=$('#cv');if(!cv)return;const x=cv.getContext('2d'),u=img(s),st=s.type==='stud',k=K(s),key=[file(s),s.metal,s.color].join();cv.setAttribute('aria-label',`${name(s)}, ${SHAPES[s.shape]}${st?'':', '+ctT(s.ct)}, ${METAL[s.metal][0].toLowerCase()} золото`);
 const B=ST[file(s)];cv.style.objectPosition=!st&&B&&(B[1]+B[3])/2-(B[3]-B[1]+8)/2*k<14?'50% 22%':'';
 if(!st&&lay&&lay.key===key&&cv.dataset.on)return grow(x,k);
 try{let done=0;if(!ready[u]&&!cv.dataset.on)load(thumb(s)).then(t=>{if(id===job&&!done)x.drawImage(t,0,0,N,N)}).catch(()=>{});
  const [a,m,p,h]=await Promise.all([load(u),!st&&COL[s.color][2]?load(`img/${file(s)}_m.webp`):null,st?null:load(plate(s)),st?null:load(`img/${file(s)}_h.webp`)]);if(id!==job)return;done=1;cancelAnimationFrame(raf);
  if(st){lay=null;x.drawImage(a,0,0,N,N)}else{const o=mk(N),y=o.getContext('2d',{willReadFrequently:true});y.drawImage(a,0,0,N,N);if(m)tint(y,a,m,s);lay=layers(o,p,h,B);lay.key=key;if(!cv.dataset.on)kNow=k;grow(x,k)}cv.dataset.on=1}catch(e){if(id===job)toast('Фото не загрузилось. Проверьте интернет')}}

function text(){const st=S.type==='stud';return `Здравствуйте! Собрал(а) украшение на сайте AISUL:\n${name(S)}, ${SHAPES[S.shape]}${st?'':', '+ctT(S.ct)}\n${METAL[S.metal][0]} золото\u00a0${S.proof}${st?'':`\nЦентральный камень: ${COL[S.color][0].toLowerCase()}\nРазмер: ${szT(S.size)}\nОриентировочная цена: ${fmt(price(S))}`}\n${location.href}`}
const line=()=>S.type==='stud'?`${name(S)}, ${SHAPES[S.shape].toLowerCase()}, ${METAL[S.metal][0].toLowerCase()} золото\u00a0${S.proof}.`:`${name(S)}, ${SHAPES[S.shape].toLowerCase()} ${ctT(S.ct)}, ${METAL[S.metal][0].toLowerCase()} золото\u00a0${S.proof}, камень ${COL[S.color][0].toLowerCase()}, размер ${szT(S.size)}.`;
let io;function product(){document.body.className='p';const st=S.type==='stud';const chips=(k,L)=>`<div class="row">${L.map(([v,t,c])=>`<button class="chip ${c?'sw':''}" ${c?`style="--c:${c}"`:''} data-k="${k}" data-v="${v}" aria-pressed="${String(S[k])===String(v)}">${t}</button>`).join('')}</div>`;
 const ths=(k,L,z)=>`<div class="row scroll">${L.map(([v,t])=>`<button class="th ${z?'z':''}" style="--o:${orig({shape:k==='shape'?v:S.shape})}" data-k="${k}" data-v="${v}" aria-pressed="${S[k]===v}"><i><img src="${thumb({...S,...(k==='band'&&S.set==='bezel'?{set:'prong'}:{}),[k]:v})}" alt=""></i>${t}</button>`).join('')}</div>`;
 const o=(t,v,b,n)=>`<div class="opt"><h4>${t}<em>${v}</em></h4>${b}${n?`<small>${n}</small>`:''}</div>`;
 const keep=[...document.querySelectorAll('.opt .scroll')].map(e=>e.scrollLeft),old=$('#cv');
 const opts=o('Форма бриллианта',SHAPES[S.shape],ths('shape',Object.entries(SHAPES),1))+(st?o('Модель',S.stud==='halo'?'С ореолом':'Классика',ths('stud',[['classic','Классика'],['halo','С ореолом']])):
   o('Каста',SETS[S.set][0],ths('set',Object.entries(SETS).map(([k,v])=>[k,v[0]]),1),SETS[S.set][1])+o('Шинка',S.set==='bezel'?'Solo':BANDS[S.band][0],ths('band',Object.entries(BANDS).map(([k,v])=>[k,v[0]])),S.set==='bezel'?'Безель делаем с гладкой шинкой. Другая шинка вернёт крапаны.':BANDS[S.band][1])+o('Караты',ctT(S.ct),chips('ct',CT.map(c=>[c,ctT(c)])),'Вес центрального камня. Камень на картинке растёт вместе с каратами.'))+
   o('Золото',METAL[S.metal][0],chips('metal',Object.entries(METAL).map(([k,v])=>[k,v[0],v[2]])))+o('Проба',S.proof,chips('proof',[[585,'585'],[750,'750']]))+(st?'':o('Цвет центрального камня',COL[S.color][0],chips('color',Object.entries(COL).map(([k,v])=>[k,v[0],v[1]]))))+
   (st?'':o('Размер кольца',szT(S.size),`<div class="row scroll">${SIZES.map(v=>`<button class="chip" data-k="size" data-v="${v}" aria-pressed="${S.size===v}">${szT(v)}</button>`).join('')}</div><button class="lnk" data-size>Как узнать размер</button>`));
 const P=st?'Цена по запросу':fmt(price(S)),sum=`<div class="price">${P}</div><p>${line()}<br>${st?'Менеджер посчитает стоимость под ваш камень.':'Ориентировочная цена. Точную стоимость подтвердит менеджер.'}</p><div class="row"><a class="btn" target="_blank" rel="noopener" href="${waLink(text())}">Оформить заявку</a><button class="btn ghost" data-share>Поделиться</button></div>`;
 if(!old){app.innerHTML=`<a class="back" href="#catalog">← В каталог</a><div class="prod" style="padding-bottom:40px"><div class="stage"><div class="pic"><canvas id="cv" width="1100" height="1100" role="img"></canvas></div></div><div><h2 id="h"></h2><p class="cap" id="nm"></p><div id="op"></div><div class="sum" id="su"></div></div></div><div class="bar"><b id="bp"></b><a class="btn" id="bw" target="_blank" rel="noopener">Заявка</a></div>`;
   app.querySelector('.prod').onclick=click;io&&io.disconnect();io=new IntersectionObserver(([e])=>$('.bar')&&$('.bar').classList.toggle('off',e.isIntersecting||e.boundingClientRect.top<0),{rootMargin:'0px 0px -120px'});io.observe($('#su'));scrollTo({top:0,behavior:'instant'})}
 $('#op').innerHTML=opts;$('#su').innerHTML=sum;$('#h').textContent=name(S);$('#nm').textContent=`${SHAPES[S.shape]}${st?'':' '+ctT(S.ct)}, ${METAL[S.metal][0].toLowerCase()} золото\u00a0${S.proof}`;$('#bp').textContent=P;$('#bw').href=waLink(text());document.title=`${name(S)}, ${SHAPES[S.shape]}. AISUL`;
 document.querySelectorAll('.opt .scroll').forEach((e,i)=>{if(old&&keep[i]!=null)e.scrollLeft=keep[i];else{const a=e.querySelector('[aria-pressed=true]');if(a)e.scrollLeft=a.offsetLeft-e.offsetLeft-e.clientWidth/2+a.offsetWidth/2}});paint();}
async function click(e){if(e.target.closest('[data-size]'))return $('#size').showModal();if(e.target.closest('[data-share]')){try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);toast('Ссылка скопирована')}}catch(_){}return}
 const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,v=b.dataset.v;S[k]=['ct','proof','size'].includes(k)?+v:v;if(k==='band'&&S.set==='bezel')S.set='prong';if(k==='set'&&v==='bezel')S.band='solo';history.replaceState(null,'',hash(S));product();const f=app.querySelector(`[data-k="${k}"][data-v="${v}"]`);if(f)f.focus({preventScroll:true})}
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('button'))d.close()}));
app.addEventListener('click',e=>{if(e.target.closest('.card'))homeY=scrollY});
function route(){document.querySelectorAll('dialog[open]').forEach(d=>d.close());const p=location.hash.slice(2).split('/'),ok=(o,k,d)=>k in o?k:d,num=(L,v,d)=>L.includes(+v)?+v:d;
 if(location.hash.startsWith('#/r/')){S={...D,shape:ok(SHAPES,p[1],'round'),band:ok(BANDS,p[2],'solo'),set:ok(SETS,p[3],'prong'),ct:num(CT,p[4],100),metal:ok(METAL,p[5],'white'),proof:num([585,750],p[6],585),color:ok(COL,p[7],'white'),size:num(SIZES,p[8],170)};if(S.set==='bezel')S.band='solo';return product()}
 if(location.hash.startsWith('#/s/')){S={...D,type:'stud',shape:ok(SHAPES,p[1],'round'),stud:p[2]==='halo'?'halo':'classic',metal:ok(METAL,p[3],'white'),proof:num([585,750],p[4],585)};return product()}
 const back=!$('#catalog')&&homeY!=null&&['','#','#catalog'].includes(location.hash);if(!$('#catalog'))home();if(back){scrollTo({top:homeY,behavior:'instant'});homeY=null;return}const t=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView({behavior:'instant'});else if(!location.hash||location.hash==='#')scrollTo({top:0,behavior:'instant'})}
fetch('data/stones.json').then(r=>r.json()).then(j=>ST=j).catch(()=>{}).finally(()=>{addEventListener('hashchange',route);route()});
