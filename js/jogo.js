/* NÁUFRAGO IA — versão 24
   ÍNDICE: 1 Núcleo · 2 Mundo e simulação · 3 Eventos e civilização · 4 Som · 5 Conversas e justiça · 6 IA · 7 Desenho · 8 Interface
           9 Livro da Ilha · 10 Bichinhos · 11 Salvamento · 12 Habilidades e painel do observador · 13 Rotina e casas · 14 Autoteste · Inicialização
   REGRAS PARA EDITAR (pessoas e IAs):
   - Cada função tem UMA definição. Para mudar um comportamento, edite a função no módulo dela.
   - Não acrescente camadas no fim do arquivo (const _x=f; f=function(){...}) nem repita "function nome(". O jogo avisa na tela se isso acontecer.
   - A inicialização fica sempre na última linha. Depois de editar, abra o jogo e toque em "🧪 Testar o jogo". */
const VERSAO='26';let TESTING=false;
(function(){const t0=performance.now();let n=0;addEventListener('error',e=>{if(performance.now()-t0<6000||++n>=3){const b=document.getElementById('errbar');if(b){b.textContent='⚠ Erro: '+(e.message||'desconhecido')+(e.lineno?' (linha '+e.lineno+')':'')+' — toque para fechar';b.style.display='block'}}})})();
/* ===== MÓDULO 1 · NÚCLEO: utilitários, constantes e estado global ===== */
let RNG=Math.random,CODE='',SHOWTH=0;try{SHOWTH=localStorage.getItem('naufrago_th')=='1'?1:0}catch(e){}
const NOEL={},$=id=>document.getElementById(id)||(NOEL[id]=NOEL[id]||document.createElement('div')),R=()=>RNG(),rnd=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0],cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const cv=$('c'),ctx=cv.getContext('2d'),c2=$('c2'),ctx2=c2.getContext('2d'),BUB=[],W=1000,H0=1400,CX=500,CY=700,RX=420,RY=560,DL=130;let DP2=1;
const SEAS=['Primavera','Verão','Outono','Inverno'],TB=[18,28,13,2];
let RP=[.06,1,.04,2,.03,0,0,0];const rr=a=>1+RP[0]*Math.sin(3*a+RP[1])+RP[2]*Math.sin(5*a+RP[3])+RP[4]*Math.sin(9*a+RP[5])+RP[6]*Math.sin(2*a+RP[7]);
const landN=(x,y)=>{const dx=(x-CX)/RX,dy=(y-CY)/RY;return Math.hypot(dx,dy)/rr(Math.atan2(dy,dx))};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const near=(a,arr,f=()=>1)=>arr.filter(f).sort((p,q)=>dist(p,a)-dist(q,a))[0];
let G,SAMPLE=null,pend=false,lastAI=0,clock=0,speed=1,started=false,S=1,OX=0,OY=0,dpr=1;
const PD={x:CX-70,y:CY-70,r:30,lvl:1};
const WV=[...Array(90)].map(()=>({x:rnd(-250,W+250),y:rnd(-250,H0+250)})),TF=[...Array(190)].map(()=>({x:rnd(40,W-40),y:rnd(100,H0-100)})).filter(p=>landN(p.x,p.y)<.82),FL=[...Array(160)].map(()=>({x:rnd(40,W-40),y:rnd(100,H0-100),c:pick(['#e0455a','#e8a33d','#9a5ad0','#5aa8ff','#fff'])})).filter(p=>landN(p.x,p.y)<.8),RK=[...Array(90)].map((_,i)=>{const an=i/90*6.283,r=rr(an)*rnd(.9,.99);return{x:CX+Math.cos(an)*RX*r,y:CY+Math.sin(an)*RY*r,w:rnd(3,7)}});
const ST=k=>G.st.filter(s=>s.k==k),H=()=>(G.tt%1)*24,season=()=>((G.day-1)/15|0)%4,L=t=>{G.log.push('D'+G.day+' · '+t);if(G.log.length>30)G.log.shift();chron(t);snd(t);if(/[⛈💀👶⛵🔥💥🚨🦠]/u.test(t)){G.q={};lastAI=0}};
/* ecossistema: biomas (f floresta, c campo, r rochas), capacidade do mar (fishK()) e da caça (gameK()) */
const FK=150,AK=24,gameK=()=>Math.max(6,Math.round(AK*wq().game)),fishK=()=>FK*wq().fish*(hasCiv('porto')?1.6:1);let BIO=[.011,.013,.008,1,2,3,-.4,.15],BSH=null;
const bioV=(x,y)=>Math.sin(x*BIO[0]+BIO[3])*Math.cos(y*BIO[1]+BIO[4])+.7*Math.sin((x+y)*BIO[2]+BIO[5]);
const bioAt=(x,y)=>{const v=bioV(x,y);return v>BIO[7]?'f':v<BIO[6]?'r':'c'};
const lean=()=>season()==3||food0()<alv()*3;
/* ===== MÓDULO 2 · MUNDO E SIMULAÇÃO: criar o jogo, o que cada pessoa pode fazer, decidir, agir, necessidades, dia e passo ===== */
function spot(cx,cy,r0,r1,gap=26,ln=.72){for(let i=0;i<80;i++){const an=R()*6.283,r=rnd(r0,r1),x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r;if(landN(x,y)<ln&&[...G.trees,...G.bush,...G.st,PD].every(o=>Math.hypot(o.x-x,o.y-y)>gap+(o.r||0)))return{x,y}}return{x:cx+rnd(-60,60),y:cy+rnd(-30,30)}}
const cs=(g,rm)=>(g||24)>=24&&typeof bspot=='function'?bspot(CX+15,CY+35,18,(rm||110)*SCL[G.stage||0],g||24):spot(CX+15,CY+35,18,(rm||110)*SCL[G.stage||0],g||24,.72);
function mk(sex,name,adult,x,y,hu=90){const a={id:G.id++,born:G.day,sex,name,age:adult?20:0,kid:!adult,x,y,hu,th:hu,en:hu,hp:100,act:0,ph:0,tx:x,ty:y,wk:0,o:0,thought:'',tt:-99,pg:-1,bond:0,cd:0,sick:0,dz:'',dd:0,cl:0,mo:70,tr:pick(TRAITS),tp:rollTp(),sf:0,rp:50,mr:{b:rnd(10,90),g:rnd(10,90),v:rnd(0,85)},alive:1,cause:'',face:1,fam:pick(SOBR),rel:{},sp:null,edu:0};applyTpMr(a);G.ag.push(a);initSk(a);return a}
function setBio(p){BIO=(p||[.011,.013,.008,1,2,3]).slice(0,6);const v=[];for(let y=120;y<H0-120;y+=24)for(let x=60;x<W-60;x+=24)if(landN(x,y)<.9)v.push(bioV(x,y));v.sort((a,b)=>a-b);BIO[6]=v.length?v[Math.floor(v.length*.2)]:-.4;BIO[7]=v.length?v[Math.floor(v.length*.58)]:.15;BSH=null}
function bioShare(){if(BSH)return BSH;const c={f:0,c:0,r:0};let n=0;for(let y=120;y<H0-120;y+=24)for(let x=60;x<W-60;x+=24)if(landN(x,y)<.9){c[bioAt(x,y)]++;n++}n=n||1;return BSH={f:c.f/n,c:c.c/n,r:c.r/n}}
function spotB(b,cx,cy,r0,r1,gap,ln){let p;for(let i=0;i<10;i++){p=spot(cx,cy,r0,r1,gap,ln);if(bioAt(p.x,p.y)==b)break}return p}
/* v25 · lugar de plantar: árvores longe das casas e lavouras juntas num só campo, nunca em cima de nada. Sem lugar bom, não planta */
function spotN(cx,cy,r0,r1,gap,ln,f){for(let i=0;i<80;i++){const an=R()*6.283,r=rnd(r0,r1),x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r;if(landN(x,y)<ln&&[...G.trees,...G.bush.filter(b=>!b.pet),...G.st,PD].every(o=>Math.hypot(o.x-x,o.y-y)>gap+(o.r||0))&&(!f||f({x,y})))return{x,y}}return null}
function treeSpot(){for(let i=0;i<6;i++){const b=R()<.75?'f':'c',p=spotN(CX,CY,0,480,24,.64,q=>farTown(q)&&bioAt(q.x,q.y)==b);if(p)return p}return spotN(CX,CY,0,480,24,.64,farTown)}
function farmOK(x,y,me){if(landN(x,y)>=.66||Math.hypot(PD.x-x,PD.y-y)<PD.r+26)return false;
 for(const o of [...G.st,...G.ag.filter(a=>a!==me&&a.alive&&a.act=='farm'&&a.o&&a.o.nw).map(a=>({k:'farm',x:a.o.x,y:a.o.y}))]){const dx=Math.abs(o.x-x),dy=Math.abs(o.y-y);if(o.k=='farm'?dx<36&&dy<20:Math.hypot(dx,dy)<(o.r||(o.k=='civ'?40:o.k=='hut'?30:o.k=='pen'?34:16))+22)return false}
 return[...G.trees,...G.bush.filter(b=>!b.pet)].every(t=>Math.abs(t.x-x)>26||Math.abs(t.y-y)>18)}
function farmSpot(){const F=G.st.filter(o=>o.k=='farm');
 if(F.length){const mx=F.reduce((s,f)=>s+f.x,0)/F.length,my=F.reduce((s,f)=>s+f.y,0)/F.length;let b=null,bd=1e9;
  for(const f of F)for(const[dx,dy]of[[38,0],[-38,0],[0,22],[0,-22],[38,22],[-38,22],[38,-22],[-38,-22]]){const x=f.x+dx,y=f.y+dy,d=Math.hypot(x-mx,(y-my)*1.6);if(d<bd&&farmOK(x,y)){b={x,y};bd=d}}
  if(b)return b}
 /* primeiro campo (ou o campo não tem mais para onde crescer): terreno aberto logo depois das casas, de preferência fora da mata */
 let b=null,bd=1e9;const s=SCL[G.stage||0];for(let i=0;i<220;i++){const an=R()*6.283,r=rnd(70,230)*s,x=CX+15+Math.cos(an)*r,y=CY+35+Math.sin(an)*r*.8;if(!farmOK(x,y))continue;const d=r+(bioAt(x,y)=='f'?120:0);if(d<bd){b={x,y};bd=d}}
 return b}
function decor(){const r0=RNG;RNG=mul(hcode(CODE)^0x5bd1e995);try{TF.length=0;for(let i=0;i<190;i++){const p={x:rnd(40,W-40),y:rnd(100,H0-100)};if(landN(p.x,p.y)<.82)TF.push(p)}
FL.length=0;for(let i=0;i<160;i++){const p={x:rnd(40,W-40),y:rnd(100,H0-100),c:pick(['#e0455a','#e8a33d','#9a5ad0','#5aa8ff','#fff'])};if(landN(p.x,p.y)<.8)FL.push(p)}
RK.length=0;for(let i=0;i<90;i++){const an=i/90*6.283,r=rr(an)*rnd(.9,.99);RK.push({x:CX+Math.cos(an)*RX*r,y:CY+Math.sin(an)*RY*r,w:rnd(3,7)})}DEC=mkDec();GRs=-1}finally{RNG=r0}}
function regenWorld(){RP=[rnd(.03,.12),rnd(0,6.28),rnd(.02,.09),rnd(0,6.28),rnd(.01,.06),rnd(0,6.28),rnd(.02,.09),rnd(0,6.28)];const an=rnd(0,6.28);PD.r=rnd(24,36);PD.x=CX+Math.cos(an)*RX*.45;PD.y=CY+Math.sin(an)*RY*.45;setBio([rnd(.007,.013),rnd(.007,.013),rnd(.005,.01),rnd(0,6.28),rnd(0,6.28),rnd(0,6.28)]);decor()}
function fixEco(){if(!G)return;if(!G.world)G.world=Object.assign({},W0);if(G.code==null)G.code='';G.fish=Math.max(0,isFinite(G.fish)?G.fish:0);G.pres=Math.max(0,isFinite(G.pres)?G.pres:0);G.stone=Math.max(0,isFinite(G.stone)?G.stone:0);G.know=isFinite(G.know)?G.know:0;G.tech=G.tech||{};G.marcos=G.marcos||[];if(G.stage==null){G.stage=0;checkStage(1)}if(G.pres>0&&!G.tech.conserva)G.tech.conserva=1;if(G.tool&&!G.tech.metalurgia)G.tech.metalurgia=1;if((G.glass>0||G.st.some(f=>f.gh))&&!G.tech.vidro)G.tech.vidro=1;for(const c of G.st){if(c.k=='cist')c.w=cl(isFinite(c.w)?c.w:0,0,150);if(c.k=='hut'&&!c.lv)c.lv=1}}
function newGame(code){code=normCode(code)||genCode();CODE=code;RNG=mul(hcode(code));try{regenWorld();const WD=mkWorld();
 G={world:WD,code,tt:.3,day:1,fish:Math.round(110*WD.fish),pres:0,wood:4,fruit:3,fishI:0,crop:0,seeds:1,spear:0,ag:[],st:[],trees:[],bush:[],log:[],q:{},w:'sol',wl:0,boat:null,wom:0,births:0,deaths:0,maxp:1,over:0,id:0,fx:[],cr:[],civ:{k:0,laws:[],hist:[]},tv:0,iron:0,stone:0,know:0,tech:{},stage:0,town:'',marcos:[],ship:null,gov:{leader:null,style:'justo',since:1,next:0,low:0,hist:[]},sand:0,glass:0,hide:0,meat:0,tool:0,ore:[],an:[]};
 for(let i=0;i<Math.round(64*WD.wood);i++){const p=i%6?spotB('f',CX,CY,0,600,30,.66):spot(CX,CY,0,600,34,.66);G.trees.push({x:p.x,y:p.y,fr:2,wd:3,age:1,v:i%3})}for(let i=0;i<Math.max(3,Math.round(8*WD.ore));i++){const p=spotB('r',CX,CY,120,600,40,.66);G.ore.push({x:p.x,y:p.y,q:Math.round(rnd(2,6)*WD.ore)+1})}for(let i=0;i<Math.round(16*WD.game);i++){const p=spotB('c',CX,CY,0,560,20,.75);G.an.push({x:p.x,y:p.y,tx:p.x,ty:p.y})}
 for(let i=0;i<Math.round(30*WD.fert);i++){const p=i%4?spotB('c',CX,CY,0,600,26,.7):spot(CX,CY,0,600,26,.7);G.bush.push({x:p.x,y:p.y,fr:3})}
 gmAt=0;mk('m','Tomás',1,CX+30,CY+90);PD.lvl=1;L('Tomás acorda na praia de uma ilha deserta.');
;for(let i=0;i<7;i++){const p=spotB('f',CX,CY,60,560,30,.7);mkPet(p.x,p.y,0,4)};G.isl={rp:RP.slice(),bio:BIO.slice(0,6),pd:{x:PD.x,y:PD.y,r:PD.r}};const a=G.ag[0],an=rnd(0,6.28),r=rr(an)*.9;a.x=CX+Math.cos(an)*RX*r;a.y=CY+Math.sin(an)*RY*r;initSk(a);G.f2=rollFounder()}finally{RNG=Math.random}}
const crf=()=>{const f=ST('fire').some(f=>f.fuel>0);return G.hide>=2&&G.ag.some(o=>o.alive&&!o.cl)?'roupa':G.sand>=3&&f&&tec('vidro')&&G.glass<6?'vidro':G.iron>=2&&G.wood>=1&&!G.tool&&f&&tec('metalurgia')?'ferr':G.glass>=3&&G.wood>=3?'estufa':0},TP=()=>Math.round(TB[season()]+G.tv+(season()==1?wq().heat:0)-(season()==3?wq().cold:0)-(G.coldX>0?7:0)-(H()>=19||H()<6?8:0)-(G.w!='sol'?3:0));
const ptn=a=>{if(a.kid)return null;const s=spouse(a);if(s)return s;const c=a.cand!=null?byId(a.cand):null;return c&&c.alive&&!c.kid&&c.sp==null?c:null};
function can(a,ac){if(ac=='sleep'&&blk()=='sono'&&a.en<99)return true;const n=alv();switch(ac){
case'hut':return(G.wood>=8&&ST('hut').length+pnd('hut',x=>x.o&&!x.o.rep)<Math.min(STG[G.stage||0][2],2+Math.ceil(n/4)))||(G.wood>=2&&ST('hut').some(h=>h.hp<60));
case'farm':return ST('farm').some(f=>f.s=='ready')||(G.seeds>=1&&(ST('farm').some(f=>f.s=='empty')||(G.wood>=1&&ST('farm').length+pnd('farm',x=>x.o&&x.o.nw)<Math.min(20,4+Math.ceil(n/2)))));
case'cistern':return G.wood>=5&&ST('cist').length+pnd('cistern')<Math.min(8,3+Math.floor(n/8));
case'fire':return G.wood>=3&&ST('fire').length+pnd('fire')<Math.min(6,2+Math.floor(n/8));
case'forage':return G.fruit<30+n*4&&!!(near(a,G.trees,t=>t.age>=1&&t.fr>=1)||near(a,G.bush,b=>b.fr>=1));
case'chop':return G.wood<30+n*3&&!!near(a,G.trees,t=>t.age>=1&&t.wd>=1);
case'plant':return G.seeds>=1&&G.trees.length+pnd('plant')<Math.min(110,40+n*2);
case'pen':return!a.kid&&G.wood>=6&&ST('pen').length+pnd('pen')<2&&tamed().length>=1;
case'bond':if(n>=popCap())return false;break;
case'craft':{const c=crf();if(c=='estufa'&&ST('farm').filter(f=>f.gh).length+pnd('craft')>=Math.min(8,1+Math.floor(n/8)))return false;return!!c}}if(ac=='tame')return!a.kid&&G.fruit+G.crop>0&&pets().some(p=>!p.tame)&&tamed().length<10;
if(ac=='feed')return!a.kid&&G.fruit+G.crop+G.fishI>0&&tamed().some(p=>p.hu<75);
if(ac=='pen')return!a.kid&&G.wood>=6&&ST('pen').length<2&&tamed().length>=1;switch(ac){
 case'drink':return a.th<85;case'sleep':return a.en<88;case'rest':case'wander':return 1;
 case'eat':return a.hu<(lean()?62:80)&&food0()+a.sf>0;
 case'forage':return G.fruit<30&&!!(near(a,G.trees,t=>t.age>=1&&t.fr>=1)||near(a,G.bush,b=>b.fr>=1));
 case'chop':return G.wood<30&&!!near(a,G.trees,t=>t.age>=1&&t.wd>=1);
 case'fish':return G.fish>=fishK()*(art('defeso')?.45:.3);
 case'spear':return!G.spear&&G.wood>=2;
 case'fire':return G.wood>=3&&ST('fire').length<2;
 case'refuel':return G.wood>=2&&ST('fire').length>0;
 case'hut':return(G.wood>=8&&ST('hut').length<4)||(G.wood>=2&&ST('hut').some(h=>h.hp<60));
 case'plant':return G.seeds>=1&&G.trees.length<40;
 case'farm':return ST('farm').some(f=>f.s=='ready')||(G.seeds>=1&&(ST('farm').some(f=>f.s=='empty')||(G.wood>=1&&ST('farm').length<8)));
 case'cistern':return G.wood>=5&&ST('cist').length<3;
 case'upgrade':{const h=upTarget();if(a.kid||!h||pnd('upgrade')>=2)return false;const c=upCost(h);return G.wood>=c[0]&&(G.stone||0)>=c[1]}
 case'mediate':{if(a.kid||!G.feud||pnd('mediate'))return false;const x=byId(G.feud[0]),y=byId(G.feud[1]);return!!(x&&y&&x.alive&&y.alive&&x!==a&&y!==a&&(a.id===G.leader||a.job=='mestre'||a.job=='policial'||a.tp=='pacificador'||((a.sk||{}).convivio||0)>=5))}
 case'heal':return!a.kid&&hasCiv('enfermaria')&&G.ag.some(o=>o!==a&&o.alive&&o.sick>0);
 case'preserve':return!a.kid&&tec('conserva')&&season()!=3&&ST('fire').some(f=>f.fuel>0)&&(G.pres||0)<alv()*14&&(G.fishI+G.meat>=2||G.fruit>=Math.max(10,alv()*.5));
 case'steal':return!a.kid&&G.ag.some(o=>o!==a&&o.alive&&o.sf>0);
 case'pilfer':return!a.kid&&foodP()>=6;
 case'patrol':return!a.kid&&a.job=='policial';
 case'hoard':return!a.kid&&a.sf<6&&foodP()>=3;
 case'give':return!a.kid&&G.ag.some(o=>o!==a&&o.alive&&o.hu<55)&&(a.sf>0||foodP()>0);
 case'attack':return!a.kid&&G.ag.some(o=>o!==a&&o.alive&&!o.kid);
 case'civic':{const n=nextCiv();return!a.kid&&!!n&&!(n[7]&&pnd('civic')>0)}
 case'talk':return!a.kid&&G.ag.some(o=>o!==a&&o.alive);
 case'teach':return!a.kid&&G.ag.some(o=>o.alive&&o.kid);
 case'celebrate':return!a.kid&&G.festa!=G.day&&ST('fire').some(f=>f.fuel>0)&&G.ag.filter(o=>o.alive).length>1&&foodP()>=4;
 case'mine':return G.ore.length>0&&((G.stone||0)<Math.max(24,((civOpen()||[0,0,0])[2]||0)+8)||(G.iron<6&&G.ore.some(o=>o.q>0)));
 case'sand':return G.sand<12;
 case'hunt':return G.an.length>gameK()*(art('defeso')?.55:.4);
 case'craft':return!!crf();
 case'bond':return!!ptn(a)}return 0}
function start(a,ac){if(!NA.includes(ac)){
 if(!can(a,ac))return 0;
 const P=(o,x,y,wk)=>{a.act=ac;a.o=o;a.tx=x;a.ty=y;a.wk=wk;a.ph=0;return 1},nr=(arr,f)=>near(a,arr,f);let o;
 switch(ac){
 case'drink':{const c=nr(ST('cist'),c=>c.w>=12),w=G.st.find(x=>x.k=='civ'&&x.t=='poco');return c?P(c,c.x,c.y+10,.03):w?P(w,w.x+12,w.y+10,.03):P(PD,PD.x+PD.r*.7,PD.y+PD.r*.5,.03)}
 case'eat':{const f=nr(ST('fire'),f=>f.fuel>0);return f&&(G.fishI||G.meat)?P(0,f.x+12,f.y+8,.03):P(0,a.x,a.y,.03)}
 case'forage':{o=nr(G.trees,t=>t.age>=1&&t.fr>=1);const b=nr(G.bush,b=>b.fr>=1);if(b&&(!o||dist(a,b)<dist(a,o)))o=b;return P(o,o.x+6,o.y+4,.05)}
 case'chop':o=nr(G.trees,t=>t.age>=1&&t.wd>=1);return P(o,o.x+6,o.y+4,.07);
 case'fish':{const an=Math.atan2((a.y-CY)/RY,(a.x-CX)/RX),r=rr(an)*.96;return P(0,CX+Math.cos(an)*RX*r,CY+Math.sin(an)*RY*r,.08)}
 case'spear':return P(0,CX+15,CY+30,.05);
 case'fire':case'cistern':{const p=cs();return P(p,p.x,p.y+10,ac=='fire'?.05:.12)}
 case'refuel':o=nr(ST('fire'));return P(o,o.x+10,o.y+8,.04);
 case'hut':{const h=ST('hut').find(h=>h.hp<60);if(h&&G.wood>=2)return P({rep:h},h.x,h.y+14,.08);const p=cs(42,150);return P(p,p.x,p.y+16,.2)}
 case'plant':{const p=treeSpot();if(!p)return 0;return P(p,p.x,p.y+6,.06)}
 case'farm':{o=ST('farm').find(f=>f.s=='ready')||(G.seeds>=1&&ST('farm').find(f=>f.s=='empty'));if(o)return P(o,o.x,o.y+8,.06);const p=farmSpot();if(!p)return 0;p.nw=1;return P(p,p.x,p.y+8,.1)}
 case'sleep':{const t=nr(ST('hut'),h=>h.hp>0)||nr(ST('fire'),f=>f.fuel>0)||a;return P(0,t.x+(t==a?0:6),t.y+(t==a?0:10),0)}
 case'bond':{const p=ptn(a);return P(p,p.x+(a.x<p.x?-12:12),p.y,.1)}
 case'steal':{o=nr(G.ag,x=>x!==a&&x.alive&&x.sf>0);return P(o,o.x+10,o.y,.06)}
 case'attack':{o=rivals(a).find(x=>!x.kid)||nr(G.ag,x=>x!==a&&x.alive&&!x.kid);return P(o,o.x+(a.x<o.x?-12:12),o.y,.05)}
 case'give':{o=G.ag.filter(x=>x!==a&&x.alive&&x.hu<55).sort((p,q)=>p.hu-q.hu)[0];return P(o,o.x+10,o.y,.05)}
 case'hoard':return P(0,a.x,a.y,.04);
 case'civic':{const n=nextCiv(),p=n[0]=='porto'?coast(0):n[0]=='farol'?(G.st.find(c=>c.t=='obra')||coast(1)):cs(civGap(n[0]),190);return P({n,p:{x:p.x,y:p.y}},p.x,p.y+14,.25)}
 case'talk':case'teach':{o=nr(G.ag,x=>x!==a&&x.alive&&(ac=='talk'||x.kid));if(ac=='talk'&&R()<.6){const c=[ptn(a),...friends(a).slice(0,2)].filter(x=>x&&x.alive&&dist(a,x)<350);if(c.length)o=pick(c)}return P(o,o.x+(a.x<o.x?-14:14),o.y,.08)}
 case'celebrate':{const f=nr(ST('fire'),f=>f.fuel>0);return P(0,f.x+16,f.y+10,.12)}
 case'mine':o=nr(G.ore,q=>q.q>0)||nr(G.ore);return P(o,o.x+8,o.y+6,.1);
 case'sand':{const an=Math.atan2((a.y-CY)/RY,(a.x-CX)/RX),r=rr(an)*.9;return P(0,CX+Math.cos(an)*RX*r,CY+Math.sin(an)*RY*r,.06)}
 case'hunt':o=nr(G.an);return P(o,o.x,o.y,.08);
 case'craft':{const f=nr(ST('fire'),f=>f.fuel>0)||a;return P(0,f.x+10,f.y+8,.08)}
 case'preserve':{const f=nr(ST('fire'),f=>f.fuel>0);return P(0,f.x+12,f.y+8,.09)}
 case'upgrade':{const h=upTarget();return P(h,h.x,h.y+16,.18)}
 case'heal':{o=nr(G.ag,x=>x!==a&&x.alive&&x.sick>0);return P(o,o.x+10,o.y,.08)}
 case'mediate':{o=byId(G.feud[0]);return P(o,o.x+12,o.y,.12)}
 case'pilfer':{const c=G.st.find(s=>s.k=='civ'&&s.t=='celeiro')||{x:CX+15,y:CY+35};return P(0,c.x+rnd(-10,10),c.y+12,.05)}
 case'patrol':{const p=cs(20,150);return P(0,p.x,p.y,.06)}
 case'rest':return P(0,a.x,a.y,.08);
 default:for(let i=0;i<20;i++){const x=a.x+rnd(-70,70),y=a.y+rnd(-70,70);if(landN(x,y)<.88)return P(0,x,y,.02)}return P(0,a.x,a.y,.02)};return}if(!can(a,ac))return 0;const P=(o,x,y,wk)=>{a.act=ac;a.o=o;a.tx=x;a.ty=y;a.wk=wk;a.ph=0;return 1};
if(ac=='tame'){const o=near(a,pets(),p=>!p.tame);return P(o,o.x+10,o.y+6,.06)}
if(ac=='feed'){const o=near(a,tamed(),p=>p.hu<75);return P(o,o.x+9,o.y+5,.05)}
const p=cs(32);return P(p,p.x,p.y+10,.12)}
const INS={drink:'Sede... vou beber.',eat:'Preciso comer.',forage:'Vou colher frutas.',chop:'Falta madeira.',fish:'Vou tentar pescar.',spear:'Uma lança ajudaria.',fire:'Preciso de fogo.',refuel:'A fogueira vai apagar.',hut:'Um abrigo de verdade.',plant:'Plantar para o futuro.',farm:'Cuidar da lavoura.',cistern:'Guardar água da chuva.',sleep:'Estou exausto.',rest:'Um respiro.',wander:'Vou explorar um pouco.',bond:'Quero ficar perto dela.',mine:'Preciso de ferro.',sand:'Areia para fazer vidro.',hunt:'Hora de caçar.',craft:'Vou fabricar algo útil.',talk:'Preciso conversar com alguém.',celebrate:'Hora de celebrar!',teach:'Vou ensinar as crianças.',steal:'Ninguém precisa saber...',hoard:'Vou guardar o meu.',give:'Ele precisa mais do que eu.',attack:'Chega. Vou resolver isso.',civic:'Precisamos de algo duradouro.',upgrade:'Vou melhorar esta casa.',heal:'Vou cuidar de quem está doente.',pilfer:'Ninguém vai notar...',patrol:'Vou fazer a ronda.',mediate:'Vou acalmar essa briga.',preserve:'Vou preparar conservas para o inverno.'};
function instBase(a){if(!a.kid&&a.hu>50&&a.th>50&&a.en>35){const n=alv();
if(n>hutCap()*.75&&can(a,'hut')&&R()<.35)return'hut';if(can(a,'upgrade')&&R()<.3)return'upgrade';if(n>ST('farm').length*2&&can(a,'farm')&&R()<.35)return'farm';
const e=Object.entries(a.sk||{}).sort((p,q)=>q[1]-p[1])[0],pr=e&&{lenha:'chop',coleta:'forage',caca:'hunt',pesca:'fish',lavoura:'farm',construcao:'hut',oficio:'craft',pastoreio:'feed'}[e[0]];
if(pr&&R()<.18&&can(a,pr)&&!(pr=='chop'&&G.wood>=20)&&!(pr=='forage'&&G.fruit>=25))return pr}{if(!a.kid&&a.hu>55&&a.th>55&&a.en>35){const t=tamed();
if(t.some(p=>p.hu<45)&&can(a,'feed'))return'feed';if(!t.length&&G.day>=3&&can(a,'tame')&&R()<.5)return'tame';if(t.length&&t.length<5&&can(a,'tame')&&R()<.12)return'tame';if(t.length>=2&&!ST('pen').length&&can(a,'pen')&&R()<.3)return'pen'}const n=H()>=19||H()<6,s=season(),f=ST('fire').find(x=>x.fuel>0),fu=ST('fire').length,ok=(...l)=>l.find(x=>can(a,x))||'rest';
 if(a.th<35)return'drink';
 if(a.hu<40&&can(a,'eat'))return'eat';
 if(a.en<22||(n&&a.en<65))return'sleep';
 if(a.hu<50)return ok('forage','fish');
 if(!G.spear&&can(a,'spear'))return'spear';
 if(can(a,'preserve')&&R()<(season()==2?.6:.3))return'preserve';
 if(season()!=3&&food0()<alv()*(season()==2?10:6)&&R()<.5){const x=[pick(['forage','farm','fish','hunt','forage']),'forage','farm','fish','hunt'].find(q=>can(a,q));if(x)return x}
 const bq=bp();if(bq&&can(a,bq)&&R()<.75)return bq;
 const ok2=a.hu>50&&a.th>50&&a.en>35;if(ok2&&can(a,'bond')&&a.bond<80&&R()<.4)return a.bond<30?'talk':'bond';if(ok2&&a.mo<85&&can(a,'talk')&&R()<.2)return'talk';
 if(!fu&&can(a,'fire')&&(n||s>1))return'fire';
 if(fu&&!f&&can(a,'refuel')&&(n||s>1))return'refuel';
 if(!ST('hut').length&&can(a,'hut'))return'hut';
 if(G.wood<10&&can(a,'chop'))return'chop';
 if(can(a,'craft')&&R()<.7)return'craft';if(G.meat<3&&can(a,'hunt')&&R()<.35)return'hunt';if(!G.tool&&G.iron<2&&can(a,'mine')&&R()<.25)return'mine';if(G.sand<3&&R()<.15)return'sand';
 if(can(a,'mediate')&&R()<.5)return'mediate';
 if(a.mo<45&&can(a,'talk')&&R()<.5)return'talk';if(a.mo<55&&can(a,'celebrate')&&R()<.3)return'celebrate';if(can(a,'teach')&&R()<.2)return'teach';if(can(a,'civic')&&R()<.3)return'civic';if(a.tp=='ladrao'&&R()<.1){if(can(a,'steal')&&R()<.5)return'steal';if(can(a,'pilfer'))return'pilfer'}if(a.mr.g>60&&a.hu<55&&can(a,'steal')&&R()<.25)return'steal';if(can(a,'attack')&&((a.tp=='encrenqueiro'&&R()<.025&&rivals(a).length)||(a.mr.v>70&&a.mo<30&&R()<.12)||(a.mr.v>55&&R()<.04&&rivals(a).some(o=>!o.kid&&relOf(a,o)<=-60))))return'attack';if(a.mr.b>60&&can(a,'give')&&R()<.35)return'give';if(a.mr.g>55&&can(a,'hoard')&&R()<(art('partilha')&&a.mr.b>40&&a.tp!='ladrao'?.04:.15))return'hoard';if(a.tr=='sociável'&&can(a,'talk')&&R()<.15)return'talk';
 if(can(a,'farm')&&R()<.6)return'farm';
 if(G.fruit+G.fishI+G.crop<8)return ok(pick(['forage','fish','forage']),'fish');
 if(a.th<60)return'drink';
 if(can(a,'bond')&&R()<.5)return'bond';
 return ok(pick(['plant','chop','cistern','hut','wander','rest']),'wander')}}
function inst(a){if(a.kid)return instBase(a);if(a.tp=='preguicoso'&&a.hu>35&&a.th>35&&(blk()=='trab'||blk()=='manha')&&R()<.45){a.idle=(a.idle||0)+1;return R()<.6?'rest':'wander'}const b=blk(),lowF=food0()<Math.max(4,alv()*2);
if(a.th<30&&can(a,'drink'))return'drink';if(a.hu<25&&can(a,'eat'))return'eat';
if((a.hu<55&&!can(a,'eat'))||(a.th<45&&!can(a,'drink')))return instBase(a);
if(b=='sono'){if(a.hu<30||a.th<30)return instBase(a);return can(a,'sleep')?'sleep':'rest'}
const soc=()=>{const l=['mediate','teach','talk','celebrate','bond','give'].filter(x=>can(a,x));return l.length?l[(a.id+G.day)%l.length]:'wander'};
if(b=='manha'||b=='almoco'||b=='jantar'){if(a.th<92&&can(a,'drink'))return'drink';if(a.hu<88&&can(a,'eat'))return'eat';if(b!='manha'&&!lowF)return soc()}
if(b=='lazer'&&!lowF){if(a.th<85&&can(a,'drink'))return'drink';if(a.hu<75&&can(a,'eat'))return'eat';return soc()}
if(a.job&&a.en>30){if(season()>1&&!ST('fire').some(f=>f.fuel>0)&&can(a,'refuel'))return'refuel';if(R()<.6){const j=jobAct(a);if(j)return j}}
const r=instBase(a);if(!['wander','rest','sleep','talk','celebrate','bond','give','teach'].includes(r))return r;
for(const[k]of Object.entries(a.sk||{}).sort((p,q)=>q[1]-p[1])){const ac=SKACT[k];if(ac&&can(a,ac)&&!(ac=='chop'&&G.wood>=22)&&!(ac=='forage'&&G.fruit>=26))return ac}
return['forage','fish','chop','farm','plant','hunt','mine','hut','fire'].find(x=>can(a,x))||r}
function decide(a){if(!a.kid&&(blk()=='sono'||a.th<30||a.hu<25))G.q[a.id]=[];const q=G.q[a.id];let ac=null,w='';
 if(!(a.th<12||(a.hu<8&&can(a,'eat')))&&q)while(q.length){const it=q.shift();if(can(a,it.a)){ac=it.a;w=it.w;break}}
 if(!ac){ac=inst(a);w='⚙ '+INS[ac]}
 if(!start(a,ac)){start(a,'rest');ac='rest';w='⚙ '+INS.rest}a.hist=(a.hist||[]).concat(ac).slice(-5);a.thought=w;a.tt=clock}
const DZ={'água ruim':['disenteria',3,8],'peixe cru':['intoxicação',2,9],'carne crua':['intoxicação',2,9],'gripe':['gripe',3,5],'ferida':['infecção',5,6],'calor':['insolação',2,7]};
function sick(a,w){const d=DZ[w]||DZ.gripe;if(a.sick<=0){a.sick=d[1];a.dz=d[0];a.dd=d[2];L(a.name+' adoeceu: '+d[0]+'.')}}
function die(a,c){if(G&&a.id===G.fav&&a.alive){L('⭐ Seu favorito, '+a.name+', morreu: '+c+'.');marco('⭐ Morre '+a.name+', o favorito')}try{inherit(a)}catch(e){}G.lastDeath=G.day;a.alive=0;a.dcause=c;a.dday=G.day;try{bury(a,c)}catch(e){}G.deaths++;{const k=c.replace(/^morto por.*/,'morto por alguém').replace(/ na epidemia$/,' (epidemia)');G.dc=G.dc||{};G.dc[k]=(G.dc[k]||0)+1}a.rel={};L('💀 '+a.name+' morreu: '+c+'.');
 const s=a.sp!=null?byId(a.sp):null;if(s&&s.alive){s.sp=null;s.bond=0;s.widow=G.day;s.mo=cl(s.mo-25);remTo(s,'perdi '+(a.sex=='f'?'minha companheira ':'meu companheiro ')+a.name)}
 for(const o of G.ag){if(!o.alive||o===a||o===s)continue;const k=kin(a,o);if(k||relOf(o,a)>=40){o.mo=cl(o.mo-(k?18:10));if(k&&!o.kid&&R()<.2)harden(o,'perder '+a.name);remTo(o,(k?'perdi um familiar: ':'perdi um amigo: ')+a.name)}}
 if(!a.kid&&a.sk){const t=Object.entries(a.sk).sort((x,y)=>y[1]-x[1])[0];if(t&&t[1]>=6){const hs=kidsOf(a).filter(o=>o.alive&&o.sk);hs.forEach(o=>o.sk[t[0]]=Math.min(10,(o.sk[t[0]]||0)+.6));if(hs.length)L('🕯 '+a.name+' deixou seu saber de '+SKL[t[0]][1].toLowerCase()+' para '+hs.map(o=>o.name).join(', ')+'.')}}
 if(!G.ag.some(o=>o.alive))end()}
function doneBase(a){const ac=a.act,k=SKM[ac],w=G.wood,f=G.fruit,i=G.iron,m=G.meat,fi=G.fishI,cr=G.crop;if(ac=='craft'&&crf()=='estufa'&&ST('farm').filter(f=>f.gh).length>=Math.min(8,1+Math.floor(alv()/8))){a.act=0;return}_fim26:{const ac=a.act,o=a.o,w=G.wood,f=G.fruit,i=G.iron;
if(ac=='tame'){a.act=0;if(o&&o.pet&&!o.tame&&G.bush.includes(o)&&dist(a,o)<70&&G.fruit+G.crop>0){if(G.crop>0)G.crop--;else G.fruit--;
if(R()<.6+(a.tr=='sociável'?.15:0)){o.tame=1;o.hu=70;o.owner=a.id;o.name=pick(PNM);if(!a.mt||!a.mt.alive){a.mt=o;o.rd=a}L('🐦 '+a.name+' domesticou um bichinho: '+o.name+'!');remTo(a,'domestiquei o bichinho '+o.name);G.fx.push({x:o.x,y:o.y-30,t:clock,e:'💚'})}
else{o.tx=o.x+rnd(-120,120);o.ty=o.y+rnd(-120,120);L(a.name+' não conseguiu domesticar o bichinho; ele fugiu.')}}{break _fim26}}
if(ac=='feed'){a.act=0;let n=0;for(const p of tamed().filter(p=>p.hu<75).sort((u,v)=>u.hu-v.hu)){if(n>=3)break;if(G.crop>0)G.crop--;else if(G.fruit>0)G.fruit--;else if(G.fishI>0)G.fishI--;else break;p.hu=Math.min(100,p.hu+45);n++;G.fx.push({x:p.x,y:p.y-24,t:clock,e:'🍎'})}{break _fim26}}
if(ac=='pen'){a.act=0;if(G.wood>=6&&ST('pen').length<2&&o){G.wood-=6;G.st.push({k:'pen',x:o.x,y:o.y,hp:100});L('🏡 Um curral para os bichinhos foi construído.');0}{break _fim26}}
{const ac=a.act,o=a.o;a.act=0;
 switch(ac){
 case'drink':if(o&&o.k=='cist'&&o.w>=12){o.w-=12;a.th=cl(a.th+45)}else if(o&&o.t=='poco'){a.th=cl(a.th+50)}else{a.th=cl(a.th+50);if(R()<(PD.lvl<.3?.3:.02))sick(a,'água ruim')}break;
 case'eat':{let n=0;const lim=lean()?68:85,ck=()=>ST('fire').some(f=>f.fuel>0&&Math.hypot(f.x-a.x,f.y-a.y)<60);
  while(a.hu<lim&&n<4&&food0()>0){n++;if(G.meat>0){G.meat--;const c=ck();a.hu+=c?50:38;if(!c&&R()<.15)sick(a,'carne crua')}else if(G.fishI>0){G.fishI--;const c=ck();a.hu+=c?45:35;if(!c&&R()<.2)sick(a,'peixe cru')}else if(G.fruit>0){G.fruit--;a.hu+=20}else if(G.crop>0){G.crop--;a.hu+=32}else{G.pres--;a.hu+=40}}
  if(!n&&a.sf>0){a.sf--;a.hu+=25}a.hu=cl(a.hu);break}
 case'preserve':{let n=0;const keep=Math.max(6,alv()*.25);while(n<4&&(G.meat>0||G.fishI>0)){if(G.meat>0)G.meat--;else G.fishI--;G.pres=(G.pres||0)+1;n++}while(n<4&&G.fruit-2>=keep){G.fruit-=2;G.pres=(G.pres||0)+1;n++}if(n&&R()<.12)L('🥫 '+a.name+' preparou conservas para o inverno.');break}
 case'forage':if(o&&o.fr>=1){o.fr--;G.fruit+=2;if(R()<.3)G.seeds++}break;
 case'chop':if(o&&o.wd>=1){o.wd--;G.wood+=(G.tool?3:2)+(hasCiv('oficina')?1:0)-(art('mata')?1:0);if(R()<.012){a.hp-=38;a.cause='árvore caiu sobre ele';L('⚠ '+a.name+' foi atingido por uma árvore!')}if(o.wd<=0){G.trees=G.trees.filter(t=>t!=o);if(G.trL!==G.day){G.trL=G.day;L('Uma árvore caiu. Replantar vai ser preciso.')}}}break;
 case'fish':if(R()<(G.tool?.75:G.spear?.6:.2)*cl(G.fish/(fishK()*.5),.1,1)){G.fish=Math.max(0,G.fish-1);G.fishI++}break;
 case'spear':if(G.wood>=2){G.wood-=2;G.spear=1;L(a.name+' fez uma lança.')}break;
 case'fire':if(G.wood>=3){G.wood-=3;G.st.push({k:'fire',x:o.x,y:o.y,fuel:1.4});L('Fogueira acesa.')}break;
 case'refuel':if(G.wood>=2&&o){G.wood-=2;o.fuel=Math.min(2.5,o.fuel+1)}break;
 case'hut':if(o.rep&&G.wood>=2){G.wood-=2;o.rep.hp=100}else if(G.wood>=8&&!G.st.some(q=>(q.k=='hut'||q.k=='civ')&&Math.hypot(q.x-o.x,q.y-o.y)<(q.r||30)*.7+12)){G.wood-=8;G.st.push({k:'hut',x:o.x,y:o.y,hp:100});L('Uma cabana foi construída.')}break;
 case'plant':if(G.seeds>=1&&farTown(o)&&G.trees.every(t=>Math.hypot(t.x-o.x,t.y-o.y)>20)){G.seeds--;G.trees.push({x:o.x,y:o.y,fr:0,wd:3,age:0,v:G.trees.length%3})}break;
 case'farm':if(o.s=='ready'){G.crop+=3+(R()<.5);G.seeds++;o.s='empty';L('Colheita!')}else if(o.s=='empty'&&G.seeds>=1){G.seeds--;o.s='grow';o.g=0}else if(o.nw&&G.seeds>=1&&G.wood>=1&&farmOK(o.x,o.y,a)){G.seeds--;G.wood--;G.st.push({k:'farm',x:o.x,y:o.y,s:'grow',g:0});L('Nova lavoura plantada.')}break;
 case'cistern':if(G.wood>=5){G.wood-=5;G.st.push({k:'cist',x:o.x,y:o.y,w:0})}break;
 case'pilfer':{let n=0;while(n<3&&foodP()>0){n++;if(G.fruit>0)G.fruit--;else if(G.crop>0)G.crop--;else if(G.fishI>0)G.fishI--;else G.meat--;a.sf++}if(R()<detect(a)){crime(a,null,'furto do estoque');a.rp=cl(a.rp-8)}else if(R()<.3)L('Alguém mexeu no estoque comum sem ninguém ver...');break}
 case'hoard':{let n=0;while(n<3&&foodP()>0){n++;if(G.meat>0)G.meat--;else if(G.fishI>0)G.fishI--;else if(G.crop>0)G.crop--;else G.fruit--;a.sf++}a.rp=cl(a.rp-(art('posse')?0:2));G.ag.forEach(p=>{if(p!==a&&p.alive&&!p.kid&&dist(p,a)<130)p.mo=cl(p.mo-4)});L(a.name+' guarda comida só para si.');if(art('partilha')&&a.sf>=6&&R()<detect(a)*.3)crime(a,null,'acúmulo de comida');break}
 case'give':if(o&&o.alive&&dist(a,o)<50&&o.hu<70){if(a.sf>0)a.sf--;else if(G.meat>0)G.meat--;else if(G.fishI>0)G.fishI--;else if(G.crop>0)G.crop--;else if(G.fruit>0)G.fruit--;o.hu=cl(o.hu+30);o.mo=cl(o.mo+10);a.mo=cl(a.mo+6);a.rp=cl(a.rp+8);relAdd(o,a,15);relAdd(a,o,4);remTo(o,a.name+' me deu comida quando eu precisava');if(['ladrao','encrenqueiro'].includes(o.tp)&&R()<.08)soften(o,'a ajuda de '+a.name);G.gvL=G.gvL&&G.gvL.d==G.day?G.gvL:{d:G.day};if(!G.gvL[o.id]){G.gvL[o.id]=1;L('🤝 '+a.name+' alimenta '+o.name+'.')}}break;
 case'steal':if(o&&o.alive&&o.sf>0&&dist(a,o)<50){const t=Math.min(o.sf,3);o.sf-=t;a.sf+=t;const w=G.ag.some(p=>p!==a&&p!==o&&p.alive&&!p.kid&&dist(p,a)<130),law=G.civ.laws.some(l=>/roub|furt/i.test(l));if(R()<detect(a)){crime(a,o,'roubo');o.mo=cl(o.mo-20);a.rp=cl(a.rp-10)}else L('Algo sumiu do estoque de '+o.name+'...')}break;
 case'attack':if(o&&o.alive&&dist(a,o)<50){let d=10+(G.spear?8:0)+(G.tool?8:0)+a.mr.v/8+rnd(0,10);if(G.ag.some(p=>p!==a&&p.alive&&p.job=='policial'&&p.act!='preso'&&dist(p,a)<220))d*=.4;o.hp-=d;o.cause='morto por '+a.name;o.mo=cl(o.mo-25);a.mo=cl(a.mo-6);a.rp=cl(a.rp-15);G.fx.push({x:o.x,y:o.y-30,t:clock,e:'💥'});crime(a,o,o.hp<=0?'assassinato':'agressão');if(o.hp<=0)die(o,'morto por '+a.name)}break;
 case'civic':{const n=o.n;if(n&&G.wood>=n[1]&&(G.stone||0)>=n[2]&&!hasCiv(n[0])){G.wood-=n[1];G.stone=(G.stone||0)-n[2];if(n[7]){let s=G.st.find(c=>c.t=='obra');if(!s){s={k:'civ',t:'obra',x:o.p.x,y:o.p.y,p:0,n:n[7]};G.st.push(s);L('🏗 Começou a grande obra de '+townName()+': o Farol.');marco('🏗 início do Farol')}s.p++;if(s.p<n[7]){if(s.p%5==0)L('🏗 O Farol sobe: etapa '+s.p+' de '+n[7]+'.');break}G.st=G.st.filter(c=>c!==s);o.p={x:s.x,y:s.y}}G.st.push({k:'civ',t:n[0],x:o.p.x,y:o.p.y});G.civ.k+=3;L('🏛 Construíram: '+n[4]+' ('+n[5]+').');marco('🏗 '+n[4]);if(n[0]=='farol'){G.glass=Math.max(0,G.glass-4);L('🏆 '+townName()+' concluiu o Farol, a grande obra da cidade!');marco('🏆 Farol concluído');G.ag.forEach(a=>{if(a.alive)a.mo=cl(a.mo+20)})}}break}
 case'talk':if(o&&o.alive&&dist(a,o)<55){startConv(a,o,a.fk);a.fk=0;if(ptn(a)===o){a.bond+=8;o.bond+=8}relAdd(a,o,6,true);a.mo=cl(a.mo+14);o.mo=cl(o.mo+14);o.thought='💬 '+pick(['Concordo com você.','É verdade!','Conte mais.','Juntos somos mais fortes.','Eu precisava disso.']);o.tt=clock+.5;G.fx.push({x:(a.x+o.x)/2,y:a.y-40,t:clock,e:'💬'})}break;
 case'teach':if(o&&o.alive&&dist(a,o)<55){G.know=(G.know||0)+.3;relAdd(o,a,5,true);o.age+=1.5;a.mo=cl(a.mo+5);o.mo=cl(o.mo+10);G.fx.push({x:o.x,y:o.y-30,t:clock,e:'📚'})}break;
 case'celebrate':{const f=ST('fire').find(f=>f.fuel>0);if(f&&G.festa===G.day){a.mo=cl(a.mo+15);break}if(f&&foodP()>=4){for(let i=0;i<2;i++){if(G.meat>0)G.meat--;else if(G.fishI>0)G.fishI--;else if(G.fruit>0)G.fruit--;else G.crop--}G.ag.forEach(p=>{if(p.alive&&dist(p,f)<110){p.mo=cl(p.mo+25);p.hu=cl(p.hu+12)}});G.festa=G.day;L('🎉 '+a.name+' puxa uma festa ao redor da fogueira!');G.fx.push({x:f.x,y:f.y-50,t:clock,e:'🎉'})}break}
 case'mine':if(o.q>0){o.q--;G.iron++}G.stone=(G.stone||0)+1+(hasCiv('oficina')?1:0);break;
 case'upgrade':if(o&&G.st.includes(o)&&(o.lv||1)<3){const c=upCost(o);if(G.wood>=c[0]&&(G.stone||0)>=c[1]){G.wood-=c[0];G.stone-=c[1];o.lv=(o.lv||1)+1;o.hp=100;L('🏗 Uma casa foi melhorada: agora é uma '+(o.lv==2?'casa de madeira':'casa de pedra')+'.')}}break;
 case'mediate':if(G.feud){const x=byId(G.feud[0]),y=byId(G.feud[1]);if(x&&y&&x.alive&&y.alive){relAdd(x,y,35,true);x.mo=cl(x.mo+8);y.mo=cl(y.mo+8);a.rp=cl(a.rp+5);relAdd(x,a,6);relAdd(y,a,6);remTo(x,'fiz as pazes com '+y.name+' graças a '+a.name);remTo(y,'fiz as pazes com '+x.name+' graças a '+a.name);cnt('mediacoes');L('🕊 '+a.name+' mediou a rixa entre '+x.name+' e '+y.name+'.');G.fx.push({x:x.x,y:x.y-34,t:clock,e:'🕊'})}G.feud=null}break;
 case'heal':if(o&&o.alive&&o.sick>0&&dist(a,o)<70){o.sick=Math.max(0,o.sick-1);o.hp=cl(o.hp+12);o.mo=cl(o.mo+6);a.rp=cl(a.rp+3);relAdd(o,a,12);G.fx.push({x:o.x,y:o.y-30,t:clock,e:'🌿'});if(!o.sick)L('🌿 '+a.name+' curou '+o.name+'.')}break;
 case'sand':G.sand+=2;break;
 case'hunt':if(G.an.includes(o)&&dist(a,o)<50){if(R()<(G.tool?.8:G.spear?.55:.25)){G.an=G.an.filter(x=>x!=o);G.meat+=2;G.hide+=1+(R()<.4);L(a.name+' caçou um animal.')}if(R()<.06){a.hp-=15;sick(a,'ferida')}}break;
 case'craft':{const c=crf();if(c=='roupa'){G.hide-=2;const v=G.ag.find(x=>x.alive&&!x.cl);v.cl=1;L('🧥 '+v.name+' ganhou roupas de pele.')}else if(c=='vidro'){G.sand-=3;G.glass++;L('Vidro soprado!')}else if(c=='ferr'){G.iron-=2;G.wood--;G.tool=1;L('⚒ Ferramentas de ferro forjadas.')}else if(c=='estufa'){const p=farmSpot()||cs(28,95);G.glass-=3;G.wood-=3;G.st.push({k:'farm',x:p.x,y:p.y,s:'empty',g:0,gh:1});L('Estufa pronta: planta até no inverno.')}break}
 case'rest':a.en=cl(a.en+8);a.hp=cl(a.hp+2);break;
 case'bond':{const p=o;if(p&&p.alive&&dist(a,p)<40){a.bond+=25;p.bond+=25;relAdd(a,p,6,true);G.fx.push({x:(a.x+p.x)/2,y:a.y-26,t:clock,e:'❤'});if(a.sp==null&&p.sp==null&&a.bond>=60&&p.bond>=60&&!kin(a,p))marry(a,p);const f=a.sex=='f'?a:p;if(a.sp==p.id&&f.pg<0&&f.cd<=0&&f.bond>=35&&f.hp>45&&f.hu>35&&season()!=3&&food0()>=alv()*4&&R()<.5){f.pg=0;f.pgBy=(f===a?p:a).id;L('🤰 '+f.name+' está grávida!')}}}}}if(a.mt&&a.mt.alive&&a.mt.tame&&a.mt.hu>=25&&['chop','forage','mine','hunt'].includes(ac)){let b=0;if(G.wood>w){G.wood++;b=1}if(G.fruit>f){G.fruit++;b=1}if(G.iron>i){G.iron++;b=1}if(b){a.mt.ld=clock;a.mt.hu-=1.5}}}if(!k||!a.sk)return;const lv=a.sk[k]||0;
if(R()<Math.min(.6,lv*.06)){if(G.wood>w)G.wood++;else if(G.fruit>f)G.fruit++;else if(G.iron>i)G.iron++;else if(G.meat>m)G.meat++;else if(G.fishI>fi)G.fishI++;else if(G.crop>cr)G.crop++}
const food=food0(),need=(['forage','fish','hunt','farm','plant'].includes(ac)&&food<8)||(ac=='chop'&&G.wood<6)||(ac=='hut'&&!ST('hut').length)||a.hu<35;
a.sk[k]=Math.min(10,lv+.35*(need?2:1)*(a.tal&&a.tal.includes(k)?1.4:1)/(1+lv*.5));
if(Math.floor(a.sk[k])>Math.floor(lv)&&a.sk[k]>=4&&(a.sk[k]>=10||a.id===G.fav||alv()<20))L('📈 '+a.name+' evoluiu em '+SKL[k][1]+' (nível '+Math.floor(a.sk[k])+(need?', por necessidade':'')+')')}
function done(a){const ac=a.act;doneBase(a);
if(ac=='drink'){a.th=Math.max(a.th,96);a.hg=Math.min(100,(a.hg==null?80:a.hg)+25)}
if(ac=='eat'){for(let i=0;i<4&&a.hu<86&&can(a,'eat');i++){a.act='eat';doneBase(a)}a.act=0}
const k=SKM[ac];if(k&&a.sk){if(G.ag.some(o=>o.alive&&o!==a&&o.act==ac&&dist(o,a)<70&&(o.sk||{})[k]>(a.sk[k]||0)+1))a.sk[k]=Math.min(10,a.sk[k]+.12)}
if(ac=='teach'&&a.sk){const e=Object.entries(a.sk).sort((p,q)=>q[1]-p[1])[0];if(e&&e[1]>=3){const st=near(a,G.ag.filter(o=>o.alive&&o!==a&&o.sk&&o.sk[e[0]]<e[1]-1),o=>dist(o,a)<90);if(st){st.sk[e[0]]=Math.min(10,st.sk[e[0]]+.6);a.sk.convivio=Math.min(10,a.sk.convivio+.2);if(R()<.35)L('🎓 '+a.name+' ensinou '+SKL[e[0]][1]+' a '+st.name+'.')}}}}
function birth(m){const hut=ST('hut').length>0,risk=.06+(hut?0:.14)+(m.hp<50?.15:0),fa=spouse(m)||(m.pgBy!=null?byId(m.pgBy):null);m.pg=-1;m.cd=6;
 if(R()>(hut?.1:.3)){const sx=R()<.5?'m':'f',b=mk(sx,freeName(sx),0,m.x,m.y,80);G.births++;if(G.births==1)marco('👶 primeiro nascimento: '+b.name);for(const k of['b','g','v'])b.mr[k]=cl((m.mr[k]+(fa?fa.mr[k]:m.mr[k]))/2+rnd(-18,18));{const pt=[m,fa].filter(p=>p&&p.tp&&p.tp!='comum');b.tp=pt.length&&R()<.25?pick(pt).tp:rollTp();if(!pt.some(p=>p.tp==b.tp))applyTpMr(b,.6)}
  b.pa=[m.id,fa?fa.id:null];b.fam=m.fam;if(m.tal&&fa&&fa.tal){const t1=pick(m.tal),t2=fa.tal.find(x=>x!=t1)||pick(Object.keys(SKL).filter(x=>x!=t1));b.tal=[t1,t2]}
  for(const p of[m,fa])if(p&&p.alive){relAdd(b,p,60,true);remTo(p,'nasceu '+(b.sex=='f'?'minha filha ':'meu filho ')+b.name);p.mo=cl(p.mo+12)}
  L('👶 '+b.name+' nasceu, '+(b.sex=='f'?'filha':'filho')+' de '+m.name+(fa?' e '+fa.name:'')+' (família '+b.fam+')!');G.fx.push({x:m.x,y:m.y-30,t:clock,e:'👶'})}else L('O bebê de '+m.name+' não resistiu.');
 if(R()<risk)die(m,'complicações no parto')}
function upd(a,dd,hr){const _arg23_1=dd*.6;{let dd=_arg23_1;
 const s=season(),n=hr>=19||hr<6,k=a.kid?.6:1,sl=a.act=='sleep'&&a.ph==2,dm=(v,w)=>{a.hp-=v;a.cause=w};
 a.hu-=dd*45*k*(sl?.5:1)*(a.pg>=0?1.25:1);a.th-=dd*70*k*(sl?.5:1);
 if(a.kid){a.en=100;if(a.hu<55&&G.fruit+G.fishI+G.crop+(G.pres||0)>0){if(G.fruit>0)G.fruit--;else if(G.fishI>0)G.fishI--;else if(G.crop>0)G.crop--;else G.pres--;a.hu+=28}if(a.th<55){const c=ST('cist').find(c=>c.w>=12);if(c)c.w-=12;a.th+=45}}
 else a.en+=sl?dd*220:-dd*55*(a.tp=='incansavel'?.7:1);
 if(a.act=='preso'){if(a.hu<50&&food0()>0){if(G.fruit>0)G.fruit--;else if(G.crop>0)G.crop--;else if(G.fishI>0)G.fishI--;else if(G.meat>0)G.meat--;else G.pres--;a.hu+=30}if(a.th<50)a.th+=45;a.en=Math.max(a.en,70);a.mo=cl(a.mo-dd*4)}
 a.hu=cl(a.hu);a.th=cl(a.th);a.en=cl(a.en);
 a.mo=cl(a.mo+dd*((a.hu>50&&a.th>50?8:-14)+(a.sick>0?-12:0)+(ST('hut').some(h=>dist(h,a)<30)?6:0)+(G.ag.some(o=>o!==a&&o.alive)?0:-10)));if(a.mo<10)dm(dd*5,'desespero');
 if(a.hu<=0)dm(dd*25,'fome');if(a.th<=0)dm(dd*45,'sede');if(a.en<=0)dm(dd*10,'exaustão');
 const fn=ST('fire').some(f=>f.fuel>0&&dist(f,a)<45),sh=ST('hut').some(h=>dist(h,a)<24),tp=TP(),sd=sh||G.trees.some(t=>t.age>=1&&dist(t,a)<30);
 if(tp>30)a.th=cl(a.th-dd*(tp-30)*7);
 if(tp>35&&!sd){dm(dd*(tp-35)*4,'insolação');if(R()<dd*.8)sick(a,'calor')}
 if(tp<14){const pc=(fn?0:sh?.4:1)*(a.cl?.45:1);dm(dd*(14-tp)*1.4*pc,'frio');if(pc>.3&&R()<dd*.25)sick(a,'gripe')}
 if(G.w=='tempestade'&&!sh)dm(dd*20,'tempestade');
 if(a.sick>0){dm(dd*a.dd*(sh?.5:1)*(hasCiv('enfermaria')?.6:1),a.dz);if(a.hu>50&&a.th>50)a.hp=Math.min(100,a.hp+dd*(sh?10:5))}
 else if(a.hu>40&&a.th>40&&a.en>20&&a.hp<100)a.hp=Math.min(100,a.hp+dd*(sh?14:8));
 if(a.hp<=0)die(a,a.cause||'ferimentos')};if(a.hg==null)a.hg=80;a.hg=Math.max(0,a.hg-dd*14);if(a.hg<25&&!a.kid){a.mo=Math.max(0,a.mo-dd*6);a.hp=Math.max(2,a.hp-dd*1.2)}}
function act(a,dd){if(a.jail>0&&hasCiv('cadeia')){if(a.act!='preso'){const j=G.st.find(c=>c.k=='civ'&&c.t=='cadeia');a.act='preso';a.ph=1;a.o=0;a.x=j.x+rnd(-8,8);a.y=j.y+4;a.mt=null;a._sl=0}return}if(a.act=='sleep'&&a.ph==2&&blk()=='sono'&&a.hu>=10&&a.th>=10&&a.en>=98)a.en=96;const k=SKM[a.act];const _arg27_1=k&&a.ph==1&&a.sk?dd*(1+(a.sk[k]||0)*.07)*(G.gov&&G.gov.style=='ambicioso'&&G.leader!=null?1.08:1):dd;{let dd=_arg27_1;const m=a.mt&&a.mt.alive&&a.mt.tame&&a.mt.hu>=20;const _arg7_1=m&&a.ph==0?dd*1.8:dd;_fim7:{let dd=_arg7_1;if(a.act=='chat'){break _fim7}
 if(!a.act){if(a.kid){a.act='wander';a.tx=CX+15+rnd(-60,60);a.ty=CY+35+rnd(-40,50);a.wk=rnd(.02,.08);a.ph=0}else decide(a);{break _fim7}}
 if(a.ph==0){const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy),st=3800*dd*(a.sick>0?.7:1)*(tec('engenharia')?1.2:1);if(d<=st){a.x=a.tx;a.y=a.ty;a.ph=a.act=='sleep'?2:1}else{a.x+=dx/d*st;a.y+=dy/d*st;if(Math.abs(dx)>1)a.face=dx>0?1:-1}}
 else if(a.ph==1){a.wk-=dd*(a.mo<25?.6:1)*(a.tp=='preguicoso'?.6:a.tp=='incansavel'?1.3:1);if(a.wk<=0)done(a)}
 else if(a.th<8||a.hu<4||a.en>=98||(a.en>=75&&H()>=6&&H()<18))a.act=0}};}
function newDay(){{
 const s=season(),d=G.day;
 G.trees.forEach(t=>{if(t.age>=1){t.fr=Math.min(3,t.fr+[.45,.35,.2,.03][s]*wq().fert);t.wd=Math.min(3,t.wd+.1)}});
 G.bush.forEach(b=>b.fr=Math.min(4,b.fr+[.6,.5,.25,.05][s]*wq().fert));
 G.fish=Math.min(fishK(),G.fish+([.22,.25,.18,.08][s]*G.fish*(1-G.fish/fishK())+.5)*(G.blight>0?.35:1));
 {const N=G.an.length,g=N<2?.3:.16*N*(1-N/gameK());for(let i=Math.floor(g)+(R()<g%1?1:0);i>0;i--){const m=N?pick(G.an):null,p=m&&R()<.7?{x:m.x+rnd(-30,30),y:m.y+rnd(-30,30)}:spotB('c',CX,CY,100,540,20,.75);if(landN(p.x,p.y)<.8)G.an.push({x:p.x,y:p.y,tx:p.x,ty:p.y})}}
 G.tv=(s==1&&R()<.25?9:s==3&&R()<.25?-8:s==2&&R()<.1?-5:0)+rnd(-2,2);if(G.tv>7)L('🔥 Onda de calor! Água e sombra são vitais.');if(G.tv<-6)L('🥶 Frente fria! Fogo e roupas ajudam.');
 if(G.w=='sol'){PD.lvl=cl(PD.lvl-[.02,.06,.03,0][s],.05,1);
  const r=R(),ps=d>3?[.04,.04,.07,.1][s]*wq().storm:0,pr=[.25,.1,.3,.2][s];
  if(r<ps){G.w='tempestade';G.wl=1;L('⛈ Uma tempestade violenta atinge a ilha!');ST('hut').forEach(h=>{h.hp-=[45,25,10][(h.lv||1)-1]*(tec('calendario')?.6:1);if(h.hp<=0){G.st=G.st.filter(x=>x!=h);L('Uma cabana foi destruída.')}})}
  else if(r<ps+pr){G.w='chuva';G.wl=rnd(.5,1.5);L('🌧 Começou a chover.')}}
 if(d>1&&(d-1)%15==0){L('🍃 Chegou o(a) '+SEAS[s]+'.');if(tec('calendario')&&food0()>=alv()*3){let k=Math.ceil(alv()/3);while(k-->0){if(G.crop>0)G.crop--;else if(G.pres>0)G.pres--;else if(G.fruit>0)G.fruit--;else break}G.ag.forEach(a=>{if(a.alive)a.mo=cl(a.mo+12)});cnt('festas');L('🎊 '+townName()+' festeja a chegada d'+(s==0?'a Primavera':s==1?'o Verão':s==2?'o Outono':'o Inverno')+'.')}}
 [...G.ag].forEach(a=>{if(!a.alive)return;a.age++;if(a.age>150&&R()<(a.age-150)*.003)return die(a,'velhice');if(G.accD!==G.day&&R()<.02*Math.min(1,15/Math.max(1,alv()))){G.accD=G.day;const w=pick(['picada de cobra','queda de um barranco','afogamento']);a.hp-=w=='picada de cobra'?40:32;a.cause=w;L('⚠ '+a.name+' sofreu um acidente: '+w+'.');if(w=='picada de cobra')sick(a,'ferida')}if(a.sick>0)a.sick=Math.max(0,a.sick-(hasCiv('enfermaria')?2:1));if(a.cd>0)a.cd--;a.bond=Math.min(100,Math.max(0,a.bond-2));if(a.kid&&a.age>=10)grow(a);if(a.pg>=0){a.pg++;if(a.pg>=8)birth(a)}});
 if(d>=6&&!G.wom&&!G.boat&&G.ag.some(a=>a.alive)){G.boat={x:CX+10,y:H0+80,ph:0};L('⛵ Um barquinho surge no horizonte...')}
 G.maxp=Math.max(G.maxp,G.ag.filter(a=>a.alive).length);
 const al=G.ag.filter(a=>a.alive&&!a.kid);if(al.length>1&&food0()<al.length*2&&R()<.2){const p=pick(al),q=pick(al.filter(x=>x!=p));p.mo=cl(p.mo-15);q.mo=cl(q.mo-15);relAdd(p,q,-12,true);L('😠 '+p.name+' e '+q.name+' discutem por falta de comida.')}
 if(!ST('civ').some(c=>c.t=='celeiro')){const sp=n=>Math.max(0,n-Math.ceil(n*.08*R()*2));G.fruit=sp(G.fruit);G.fishI=sp(G.fishI);G.meat=sp(G.meat)}
 if(SAMPLE&&!jPend&&ST('civ').some(c=>c.t=='salao')&&G.ag.filter(a=>a.alive&&!a.kid).length>=2&&G.day>=lawAt+8)lei();
 if(!SAMPLE&&G.day>=6&&R()<.05)evt('destrocos','');for(const p of tamed()){p.age++;p.hu-=14;if(p.hu<=0){G.bush=G.bush.filter(b=>b!==p);if(p.rd)p.rd.mt=null;L('💔 O bichinho '+p.name+' morreu de fome.');continue}if(p.hu<30&&R()<.5)L('🍽 '+p.name+' está com fome!')}
const ad=tamed().filter(p=>p.age>=3&&p.hu>=60),pn=ST('pen').length;
for(const p of ad)if(p.sex=='f'){if(R()<.5){G.crop++;G.fx.push({x:p.x,y:p.y-26,t:clock,e:'🥚'})}if(R()<(pn?.45:.18)&&ad.some(q=>q.sex=='m')&&pets().length<18){const b=mkPet(p.x+8,p.y+6,1,0,(p.h+rnd(-15,15)+360)%360);b.hu=70;L('🐣 '+p.name+' teve um filhote: '+b.name+'!')}}
for(const a of G.ag)if(a.alive&&!a.kid&&(!a.mt||!a.mt.alive)){const f=tamed().find(p=>p.age>=3&&p.hu>=40&&!(p.rd&&p.rd.alive&&p.rd.mt===p));if(f){a.mt=f;f.rd=a}}
if(pets().filter(p=>!p.tame).length<6&&R()<.35){const q=spotB('f',CX,CY,100,560,30,.7);mkPet(q.x,q.y,0,4)};G.hist=G.hist||[];G.hist.push({d:G.day,p:G.ag.filter(a=>a.alive).length,b:tamed().length,f:food0()});if(G.hist.length>400)G.hist.shift();snap();const n=alv(),food=food0(),hut=ST('hut').length;G.maxp=Math.max(G.maxp,n);
if(G.day>=4&&G.day%2==0&&n<popCap()&&!art('fechar')&&food>=n*(season()==2?8:5)*(art('acolhimento')?.7:art('fronteira')?1.4:1)&&R()<.75*(wq().reach||1)&&season()!=3){const nm=NMS.filter(x=>!G.ag.some(a=>a.name==x));const an=R()*6.283,rr0=rr(an)*.93,a=mk(R()<.5?'m':'f','?',1,CX+Math.cos(an)*RX*rr0,CY+Math.sin(an)*RY*rr0,75);a.name=freeName(a.sex);a.age=Math.floor(rnd(18,40));if(art('fronteira'))a.prova=G.day+10;L('🚣 '+a.name+' chegou à ilha ('+ttl(a)+') e entrou na comunidade!');0}}const al=G.ag.filter(a=>a.alive),ad=al.filter(a=>!a.kid),food=food0();research();assignJobs();checkStage();hazards();if(hasCiv('praca'))al.forEach(a=>a.mo=Math.min(100,a.mo+1.5));
socialDay();justiceDay();destinyDay();legendDay();disasterDay();endingDay();worldDay();cityFoot();reformDay();relayout();clearTown();econDay();regimeDay();powerDay();faithDay();threatDay();fate();tradDay();
G.sc=(food<ad.length*.25?(G.sc||0)+1:0);if(G.sc>=3&&ad.length>=10){G.sc=0;const go=ad.filter(a=>a.id!=G.leader).sort((p,q)=>(p.mo+p.bond)-(q.mo+q.bond)).slice(0,Math.max(1,Math.floor(ad.length*.15)));go.forEach(a=>{a.alive=0;a.mig=1;a.dcause='migrou';a.dday=G.day;a._sl=0});cnt('migracoes');cnt('migrantes',go.length);L('🧳 Por causa da escassez, '+go.length+' moradores migraram para outra região.')};fixEco()}
function step(dd){
 G.tt+=dd;const hr=H(),s=season();
 if((G.tt|0)+1>G.day){G.day=(G.tt|0)+1;newDay()}
 if(G.wl>0){G.wl-=dd;if(G.wl<=0)G.w='sol'}
 const rain=G.w!='sol';
 if(rain){PD.lvl=cl(PD.lvl+dd*.25,.05,1);ST('cist').forEach(c=>c.w=Math.min(tec('ceramica')?150:100,c.w+dd*40))}
 G.st.forEach(o=>{if(o.k=='fire')o.fuel=Math.max(0,o.fuel-dd*(G.w=='sol'?1:G.w=='chuva'?2.5:9));if(o.k=='farm'&&o.s=='grow'){o.g+=dd/6*wq().fert*(G.blight>0?.4:1)*(tec('irrigacao')?1.3:1)*(o.gh?1:[1,1.1,.6,0][s])*(rain?1.3:1);if(o.g>=1)o.s='ready'}});
 G.trees.forEach(t=>{if(t.age<1)t.age=Math.min(1,t.age+dd/8)});
 if(G.conv){const c=G.conv;if(!c.a.alive||!c.b.alive){[c.a,c.b].forEach(x=>{if(x.alive)x.act=0});G.conv=null}
  else if(clock>=c.t){if(c.i>=c.lines.length){c.a.act=c.b.act=0;[c.a,c.b].forEach(x=>x.mo=cl(x.mo+(c.k=='conflito'?5:12)));relAdd(c.a,c.b,c.k=='conflito'?(R()<.3?10:-8):c.k=='romance'?8:5,true);if(ptn(c.a)===c.b){c.a.bond+=10;c.b.bond+=10}G.fx.push({x:(c.a.x+c.b.x)/2,y:c.a.y-50,t:clock,e:c.k=='conflito'?'💢':'❤'});G.nc=clock+40;G.conv=null}
  else{const l=c.lines[c.i++],s=l.w?c.b:c.a,o2=l.w?c.a:c.b;s.thought='💬 '+l.t;s.tt=clock;s.face=o2.x>=s.x?1:-1;blip(s.sex);c.t=clock+2.4+l.t.length*.05}}}
 else if(clock>(G.nc||0)){G.cv=(G.cv||0)-dd;if(G.cv<=0){G.cv=.05;const al=G.ag.filter(x=>x.alive&&!x.kid&&x.act!='sleep'&&x.act!='preso'&&x.hu>35&&x.th>35);for(let i=0;i<al.length;i++)for(let j=i+1;j<al.length;j++)if(!G.conv&&dist(al[i],al[j])<80&&R()<.6)startConv(al[i],al[j])}}
 G.an.forEach(n=>{const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);if(d<3){const x=n.x+rnd(-60,60),y=n.y+rnd(-60,60);if(landN(x,y)<.8&&(bioAt(x,y)=='c'||R()<.2)){n.tx=x;n.ty=y}}else{n.x+=dx/d*dd*300;n.y+=dy/d*dd*300}});
 G.ag.filter(a=>a.alive).forEach(a=>{upd(a,dd,hr);if(a.alive)act(a,dd)});
 const sp=G.ship;if(sp){if(sp.ph==0){sp.y-=dd*1800;if(sp.y<=CY+RY*1.02){sp.ph=1;sp.t=.1;trade()}}else if(sp.ph==1){sp.t-=dd;if(sp.t<=0)sp.ph=2}else{sp.y+=dd*900;if(sp.y>H0+90)G.ship=null}}
 const b=G.boat;if(b){if(b.ph==0){b.y-=dd*1800;if(b.y<=CY+RY*.98){b.ph=1;G.wom=1;const m=mk('f','Marta',1,CX+8,CY+RY*.9,65);if(G.f2)Object.assign(m,{tr:G.f2.tr,tp:G.f2.tp,mr:Object.assign({},G.f2.mr),fam:G.f2.fam,sk:Object.assign({},G.f2.sk),tal:G.f2.tal.slice()});m.th=60;m.en=60;m.thought='Onde estou? Há alguém aqui?';m.tt=clock;L('👩 Marta desembarca na praia. Tomás não está mais sozinho.');greet(m)}}else{b.y+=dd*500;if(b.y>H0+90)G.boat=null}};const hm=ST('pen')[0]||ST('hut')[0]||{x:CX+15,y:CY+35};
for(const p of pets()){p.mv=0;const r=p.rd&&p.rd.alive&&p.rd.mt===p?p.rd:null,sl=r&&r.act=='sleep'&&r.ph==2;
if(p.tame&&r&&p.hu>=20&&!sl){p.x=r.x;p.y=r.y-.5;p.f=r.face||1;p.mv=r.act&&r.ph==0?1:0;p.tx=p.x;p.ty=p.y;continue}
if(sl){p.tx=r.x+14;p.ty=r.y}
else if(Math.hypot(p.tx-p.x,p.ty-p.y)<3){p.cd-=dd*60;if(p.cd<=0){p.cd=rnd(2,6);const bx=p.tame?hm.x+rnd(-50,50):p.x+rnd(-70,70),by=p.tame?hm.y+rnd(20,60):p.y+rnd(-70,70);if(landN(bx,by)<.8&&(p.tame||bioAt(bx,by)=='f'||R()<.2)){p.tx=bx;p.ty=by}}}
const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy);if(d>3){const v=Math.min((p.tame?700:360)*dd,d);p.x+=dx/d*v;p.y+=dy/d*v;p.mv=1;if(Math.abs(dx)>1)p.f=dx>0?1:-1}};for(const a of G.ag){if(!a.alive)continue;const sl=a.act=='sleep'&&a.ph==2;if(sl&&!a._sl){a._sl=1;a._t=clock;a._h=near(a,ST('hut'),h=>dist(h,a)<80)||null;a._wi=0}else if(!sl&&a._sl){a._sl=0;a._t=clock;a._wi=!!a._h}}}
function end(){G.over=1;if(TESTING)return;archive(G,'extinta');$('ovp').innerHTML='A ilha ficou em silêncio.<br><br>Dias sobrevividos: <b>'+G.day+'</b><br>Maior população: <b>'+G.maxp+'</b><br>Nascimentos: <b>'+G.births+'</b> · Mortes: <b>'+G.deaths+'</b><br>🔑 Código da ilha: <b>'+(G.code||'—')+'</b>';$('go').textContent='Recomeçar';$('ov').style.display='flex';try{localStorage.removeItem(SK);localStorage.removeItem(SKB)}catch(e){}}
/* ===== MÓDULO 3 · EVENTOS E CIVILIZAÇÃO: alertas, construções coletivas, eventos do destino ===== */
const alerts=()=>{const d=G.day,c=(d-1)%60,wd=c<45?45-c:0,r=[],n=G.ag.filter(a=>a.alive).length;if(season()==3)r.push('INVERNO AGORA: sem fogo, cabana e roupa de pele ha mortes');else if(wd>0&&wd<=20)r.push('inverno em '+wd+' dias: preparar cabana, fogueira, roupas de pele, madeira e comida estocada');if(!ST('hut').length)r.push('sem cabana');if(!ST('fire').length)r.push('sem fogueira');if(G.wood<6)r.push('madeira baixa');if(food0()<n*3)r.push('comida estocada baixa');if(!ST('farm').length)r.push('sem lavoura');if(G.trees.length<20)r.push('poucas arvores, replantar');if(G.fish<fishK()*.3)r.push('defeso: peixes escassos, pesca suspensa ate o mar se recuperar');if(tec('conserva')&&(G.pres||0)<n*4&&season()!=3)r.push('poucas conservas para o inverno: fazer preserve');if(PD.lvl<.4)r.push('lagoa baixa, fazer cisterna');if(TP()>30)r.push('calor: agua e sombra');if(TP()<14)r.push('frio: fogo, cabana, roupa');return r};
const TRAITS=['corajoso','cuidadoso','sociável','trabalhador','curioso','pessimista','otimista'];let gmAt=0,gmPend=0,jPend=0,lawAt=0;const tec=t=>!!(G.tech&&G.tech[t]),hasCiv=t=>G.st.some(c=>c.k=='civ'&&c.t==t);
/* prédios coletivos: [id, madeira, pedra, tecnologia exigida, nome, efeito] — construídos nesta ordem quando o requisito existe */
const CV=[['celeiro',10,0,null,'celeiro','a comida não estraga'],['salao',12,0,null,'salão do conselho','o conselho se reúne e escreve leis'],['cadeia',12,6,null,'cadeia','prende quem a justiça condena',()=>!!(G.law&&G.law.arts.length)],['escola',10,0,null,'escola','gera conhecimento e forma as crianças'],['muralha',15,0,null,'muralha','protege de ataques de animais'],['oficina',12,4,'metalurgia','oficina','+1 madeira por corte e +1 pedra por mineração'],['enfermaria',10,4,'medicina','enfermaria','doentes saram mais rápido; curandeiros'],['poco',0,8,'alvenaria','poço','água limpa sempre disponível'],['praca',6,6,'escrita','praça','melhora o humor de todos'],['mercado',14,6,'comercio','mercado','navios mercantes trocam a comida que sobra por ferro, pedra, peles e sementes',()=>(G.stage||0)>=2],['porto',20,12,'navegacao','porto','barcos de pesca: o mar rende 60% mais',()=>(G.stage||0)>=3],['farol',2,3,'navegacao','farol','a grande obra da cidade, erguida em 20 etapas: guia os navios e marca a história',()=>hasCiv('porto')&&G.glass>=4,20]];
/* tecnologias: [id, nome, custo em conhecimento (0 = descoberta na prática), requisito, efeito, texto do requisito] */
const TECH=[['pedra','Ferramentas de pedra',0,()=>G.spear,'lança para pescar e caçar','fazer uma lança'],['conserva','Conservação de alimentos',3,()=>ST('fire').length,'conservas que não estragam','ter uma fogueira'],['ceramica','Cerâmica',20,()=>ST('cist').length,'cisternas guardam 50% mais água','ter uma cisterna'],['carpintaria','Carpintaria',60,()=>hasCiv('celeiro'),'casas de madeira (nível 2)','construir o celeiro'],['irrigacao','Irrigação',120,()=>ST('farm').length>=4&&ST('cist').length,'lavouras crescem 30% mais rápido','4 lavouras e 1 cisterna'],['metalurgia','Metalurgia',250,()=>tec('ceramica')&&(G.iron>=2||G.tool),'ferramentas de ferro; libera a oficina','cerâmica e 2 de ferro'],['medicina','Medicina de ervas',300,()=>hasCiv('escola')||((G.cnt||{}).epidemias||0)>=2,'libera a enfermaria e os curandeiros','construir a escola ou sofrer 2 epidemias'],['vidro','Vidraria',700,()=>tec('metalurgia')&&(G.sand>=3||G.glass>0),'vidro e estufas que produzem no inverno','metalurgia e 3 de areia'],['alvenaria','Alvenaria',1100,()=>tec('metalurgia')&&hasCiv('oficina'),'casas de pedra (nível 3) e poço','metalurgia e oficina'],['comercio','Comércio',350,()=>(G.stage||0)>=2&&hasCiv('celeiro'),'libera o mercado; navios mercantes trocam o excedente','ser uma vila com celeiro'],['calendario','Calendário',900,()=>hasCiv('escola'),'festa a cada estação; tempestades causam menos dano','construir a escola'],['engenharia','Engenharia',1400,()=>tec('alvenaria'),'estradas de pedra: todos andam 20% mais rápido','alvenaria'],['navegacao','Navegação',2200,()=>tec('comercio')&&tec('escrita'),'libera o porto e o farol','comércio e escrita'],['escrita','Escrita',1700,()=>hasCiv('salao')&&hasCiv('escola'),'conhecimento 50% mais rápido; libera a praça','salão do conselho e escola']];
const ERAS=['da Sobrevivência','da Pedra','do Barro','do Ferro','do Saber','das Navegações'],era=()=>tec('navegacao')?5:tec('escrita')?4:tec('metalurgia')?3:(tec('carpintaria')||tec('ceramica'))?2:tec('pedra')?1:0;
const knowRate=()=>{const al=G.ag.filter(a=>a.alive),ad=al.filter(a=>!a.kid).length;return(ad*.15+(hasCiv('escola')?ad*.1+(al.length-ad)*.1:0))*(tec('escrita')?1.5:1)*(G.gov&&G.gov.style=='sabio'&&G.leader!=null?1.25:1)};
function discover(t){const e0=era();G.tech[t[0]]=G.day;L('💡 Descoberta: '+t[1]+' ('+t[4]+').');marco('💡 '+t[1]);rem('descobrimos '+t[1]);if(era()>e0){L('🏛 A comunidade entrou na Era '+ERAS[era()]+'!');marco('🏛 Era '+ERAS[era()])}}
function research(){G.tech=G.tech||{};G.know=(G.know||0)+knowRate();for(const t of TECH)if(!G.tech[t[0]]&&t[2]==0&&t[3]())discover(t);
 const nx=TECH.filter(t=>!G.tech[t[0]]&&t[2]>0&&t[3]()).sort((a,b)=>a[2]-b[2])[0];if(nx&&G.know>=nx[2]){G.know-=nx[2];discover(nx)}}
/* casas: nível 1 cabana (4 pessoas), 2 casa de madeira (6), 3 casa de pedra (8) */
const HCAP=[4,6,8],hutCap=()=>ST('hut').reduce((s,h)=>s+HCAP[(h.lv||1)-1],0),upCost=h=>(h.lv||1)==1?[10,0]:[4,8],
 upTarget=()=>{const h=ST('hut');return(tec('carpintaria')&&h.find(x=>(x.lv||1)==1&&x.hp>=60))||(tec('alvenaria')&&h.find(x=>(x.lv||1)==2&&x.hp>=60))||null};
/* profissões do dia: [ícone, nome, ações em ordem de preferência, habilidade] */
const JOBS={coletor:['🍎','Coletor',['forage','preserve','plant'],'coleta'],lavrador:['🌾','Lavrador',['farm','plant','forage'],'lavoura'],pescador:['🎣','Pescador',['fish','preserve','forage'],'pesca'],cacador:['🏹','Caçador',['hunt','preserve','forage'],'caca'],lenhador:['🪓','Lenhador',['chop','plant','refuel'],'lenha'],construtor:['🔨','Construtor',['civic','upgrade','hut','cistern','fire','refuel','mine','chop'],'construcao'],artesao:['⚒','Artesão',['craft','preserve','mine','sand'],'oficio'],pastor:['🐦','Pastor',['feed','tame','pen','forage'],'pastoreio'],mestre:['📚','Mestre',['teach','mediate','talk'],'convivio'],curandeiro:['🌿','Curandeiro',['heal','forage'],'convivio'],policial:['🛡','Policial',['patrol','mediate'],'convivio']};
const jobAct=a=>{const j=JOBS[a.job];return j?j[2].find(x=>can(a,x))||null:null};
function assignJobs(){const ad=G.ag.filter(a=>a.alive&&!a.kid&&!(a.jail>0)),n=ad.length;if(n<4){ad.forEach(a=>a.job='');G.jobs=null;return}
 const tot=alv(),s=season(),q={},foodW=Math.round(n*(s==3?.15:cl(.25+(tot*8-food0())/(tot*8)*.35,.2,.6)));
 q.lavrador=s==3&&!ST('farm').some(f=>f.gh)?0:Math.min(Math.ceil(ST('farm').length/4),Math.round(foodW*.35));
 q.pescador=G.fish>=fishK()*.3?Math.max(1,Math.round(foodW*.2)):0;q.cacador=G.an.length>gameK()*.4?Math.max(1,Math.round(foodW*.12)):0;
 q.coletor=Math.max(1,foodW-q.lavrador-q.pescador-q.cacador);q.lenhador=Math.max(1,Math.round(n*(G.wood<20+tot?.18:.08)));
 q.construtor=Math.max(1,Math.round(n*((civOpen()||upTarget()||tot>hutCap()*.75)?.18:.06)));q.artesao=Math.max(1,Math.round(n*.08));
 q.pastor=tamed().length?Math.max(1,Math.round(tamed().length/8)):0;q.mestre=hasCiv('escola')?1+(n>30?1:0):0;q.curandeiro=hasCiv('enfermaria')?1+(n>40?1:0):0;q.policial=G.law&&hasCiv('cadeia')?(G.law.pol||0):0;
 const free=new Set(ad),sc=(a,j)=>((a.sk||{})[JOBS[j][3]]||0)+(a.pj==j?1.5:0)+(a.tal&&a.tal.includes(JOBS[j][3])?.8:0);ad.forEach(a=>{a.pj=a.job;a.job=''});{const dl=G.law&&G.law.del!=null?byId(G.law.del):null;if(dl&&free.has(dl)&&q.policial>0){dl.job='policial';free.delete(dl);q.policial--}}
 for(const j of['policial','mestre','curandeiro','pastor','construtor','artesao','cacador','pescador','lavrador','lenhador','coletor'])for(let i=0;i<(q[j]||0)&&free.size;i++){const b=[...free].sort((x,y)=>sc(y,j)-sc(x,j))[0];b.job=j;free.delete(b)}
 for(const a of free)a.job=['coletor','lenhador','construtor','lavrador'].sort((x,y)=>sc(a,y)-sc(a,x))[0];G.jobs=q}
const civOpen=()=>ST('hut').length?CV.find(c=>!hasCiv(c[0])&&(!c[3]||tec(c[3]))&&(!c[6]||c[6]()))||null:null,
 nextCiv=()=>{const n=civOpen();return n&&G.wood>=n[1]&&(G.stone||0)>=n[2]?n:null},
 bp=()=>{if(!ST('fire').length)return G.wood>=3?'fire':'chop';if(!ST('hut').length)return G.wood>=8?'hut':'chop';if(!ST('farm').length)return G.seeds<1?'forage':G.wood>=1?'farm':'chop';if(!ST('cist').length&&season()!=3)return G.wood>=5?'cistern':'chop';if(ST('farm').length<3&&G.seeds>=1)return'farm';const n=civOpen();if(n)return G.wood<n[1]?'chop':(G.stone||0)<n[2]?'mine':'civic';return null},civName=()=>STG[G.stage||0][0];
function evt(k,t){const n=G.ag.filter(a=>a.alive).length;
 if((k=='naufrago'||k=='visitante')&&G.day>=(k=='visitante'?8:12)&&n<10){const f=R()<.5,a=mk(f?'f':'m',pick(f?['Clara','Rita','Vera','Lúcia']:['Bento','Caio','Hugo','Otávio']),1,CX+rnd(-40,40),CY+RY*.9,50);a.th=45;a.en=40;a.hp=70;greet(a);if(k=='visitante')a.mr={b:rnd(0,100),g:rnd(0,100),v:rnd(0,100)};L('⛵ '+(t||'Um novo náufrago chega à praia.')+' ('+a.name+', '+a.tr+')')}
 else if(k=='destrocos'){G.wood+=6;G.iron+=2;G.seeds+=2;G.fruit+=3;L('📦 '+(t||'Destroços com suprimentos chegam à praia.'))}
 else if(k=='bonanca'){G.fish=Math.min(fishK(),G.fish+25);G.trees.forEach(x=>x.fr=Math.min(3,x.fr+1));L('🍀 '+(t||'A ilha está generosa hoje.'))}
 else if(k=='doenca'){const v=pick(G.ag.filter(a=>a.alive));if(v){sick(v,'gripe');if(t)L('🦠 '+t)}}
 else if(k=='acidente'){const v=pick(G.ag.filter(a=>a.alive));if(v){v.hp-=35;v.cause='acidente grave';L('💥 '+(t||v.name+' sofre um acidente grave.'))}}
 else if(k=='ataque'&&!ST('civ').some(c=>c.t=='muralha')){const v=pick(G.ag.filter(a=>a.alive));if(v){v.hp-=45;v.cause='ataque de animal selvagem';sick(v,'ferida');L('🐗 '+(t||'Um animal selvagem ataca '+v.name+'!'))}}
 else if(k=='incendio'){const h=pick(G.st.filter(s=>s.k=='hut'||s.k=='farm'||s.k=='civ'));if(h){G.st=G.st.filter(x=>x!=h);L('🔥 '+(t||'Um incêndio destrói uma construção!'))}}
 else if(k=='epidemia'){G.ag.filter(a=>a.alive&&R()<.6).forEach(a=>sick(a,'água ruim'));L('🦠 '+(t||'Uma epidemia se espalha pelo grupo.'))}
 else if(k=='tempestade'&&G.day>3){G.w='tempestade';G.wl=1;L('⛈ '+(t||'O céu escurece.'))}}
/* ===== MÓDULO 4 · SOM E MÚSICA ===== */
let AC=null,mg=null,musicOn=true,nt=0,bi=0,lastConv=-1e9;
const NOTE=n=>440*Math.pow(2,(n-69)/12);
function audio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();mg=AC.createGain();mg.gain.value=.55;mg.connect(AC.destination);nt=AC.currentTime+.2;setInterval(sched,400)}catch(e){AC=null}}
function tone(f,t,d,ty,v){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.05)}
function sched(){if(!AC||!G||G.over||!started||speed==0)return;if(AC.state=='suspended')AC.resume();if(!musicOn){nt=AC.currentTime+.5;return}if(nt<AC.currentTime)nt=AC.currentTime+.1;while(nt<AC.currentTime+1.2)nt+=mbar(nt)}
function mbar(t){const hr=H(),n=hr>=19||hr<6,st=G.w=='tempestade',e=(n?.5:.36)*(season()==3?1.15:1)*(G.w=='chuva'?1.1:1),mn=n||st||season()==3,sc=mn?[57,60,62,64,67]:[60,62,64,67,69],pr=st?[57,55,53,52]:mn?[57,53,60,55]:[60,57,53,55],r=pr[bi++%4],ch=[0,mn?3:4,7,12];
 tone(NOTE(r-24),t,e*3.4,'triangle',.2);tone(NOTE(r-17),t+e*4,e*3,'triangle',.15);
 [0,1,2,3,2,1,2,1].forEach((s,i)=>{if(!n||i%2==0)tone(NOTE(r+ch[s]),t+i*e,e*.85,'square',.03)});
 if(!st)ch.slice(0,3).forEach(c=>tone(NOTE(r+12+c),t,e*7.5,'sine',.035));
 for(let i=0;i<8;i++)if(R()<(n?.3:.5))tone(NOTE(sc[R()*5|0]+(R()<.35?12:0)),t+i*e,e*(R()<.4?1.7:.8),'square',.045);
 return e*8}
function blip(sex){if(!AC||!musicOn)return;const t=AC.currentTime,n=3+(R()*3|0),b=sex=='f'?330:190;for(let i=0;i<n;i++)tone(b*(.8+R()*.7),t+i*.09,.07,'triangle',.07)}
function snd(t){if(!AC||!musicOn)return;const T=AC.currentTime,a=(arr,d,ty,v)=>arr.forEach((n,i)=>tone(NOTE(n),T+i*d,d*1.6,ty||'square',v||.08));
 if(t.includes('💀'))a([60,57,53,48],.28,'triangle',.14);
 else if(/[👶🎉🏛📜🏰🏆🎊💍]/u.test(t))a([72,76,79,84],.12);
 else if(/[⛵👩]/u.test(t))a([67,71,74],.16,'triangle',.12);
 else if(/[🚨⚠💥⛈🔥]/u.test(t))a([52,51,52,50],.14,'sawtooth',.06);
 else if(/[🤝]|Colheita|constru|acesa|forjad/.test(t))a([72,79],.1)}
/* caráter, mundo, destino e justiça: temperamentos, ilha sorteada pelo código, acaso constante, constituição, juiz, cadeia e polícia */
const mul=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hcode=c=>{let h=2166136261;for(const ch of String(c))h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0};
const normCode=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8),genCode=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<6;i++)s+=a[Math.random()*a.length|0];return s};
/* mundo: cada ilha tem sua personalidade (riqueza, clima, gente que chega e quanto o destino mexe) */
const W0={fish:1,ore:1,wood:1,game:1,fert:1,cold:0,heat:0,storm:1,dark:1,fate:1,reach:1},wq=()=>(G&&G.world)||W0;
function mkWorld(){const t=x=>Math.round(x*100)/100;return{fish:t(rnd(.5,1.5)),ore:t(rnd(.4,1.6)),wood:t(rnd(.65,1.35)),game:t(rnd(.5,1.5)),fert:t(rnd(.7,1.3)),cold:Math.round(rnd(-3,7)),heat:Math.round(rnd(-2,5)),storm:t(rnd(.5,2)),dark:t(rnd(.4,2.2)),fate:t(rnd(.6,1.7)),reach:t(rnd(.2,1.4))}}
function worldDesc(w){w=w||W0;const t=[];if(w.fish>=1.25)t.push('mar farto');else if(w.fish<=.75)t.push('mar pobre');if(w.ore>=1.3)t.push('rica em ferro');else if(w.ore<=.65)t.push('pobre em ferro');if(w.wood>=1.2)t.push('mata densa');else if(w.wood<=.8)t.push('pouca madeira');if(w.game>=1.3)t.push('muita caça');else if(w.game<=.7)t.push('pouca caça');if(w.fert>=1.15)t.push('terra fértil');else if(w.fert<=.85)t.push('terra fraca');if(w.cold>=4)t.push('invernos rigorosos');else if(w.cold<=-2)t.push('invernos amenos');if(w.heat>=3)t.push('verões escaldantes');if(w.storm>=1.5)t.push('muitas tempestades');else if(w.storm<=.7)t.push('clima calmo');if(w.dark>=1.6)t.push('região de gente perigosa');else if(w.dark<=.6)t.push('região de gente pacata');if((w.reach||1)<=.45)t.push('ilha remota');else if((w.reach||1)>=1.2)t.push('rota de navegantes');if(w.fate>=1.3)t.push('destino agitado');else if(w.fate<=.8)t.push('destino tranquilo');return t.length?t.join(', '):'ilha equilibrada'}
const mkDec=()=>[...Array(620)].map(()=>({x:rnd(40,W-40),y:rnd(100,H0-100),k:R()*5|0,p:R()})).filter(d=>landN(d.x,d.y)<.84).map(d=>{const b=bioAt(d.x,d.y);if(b=='r')d.k=3;else if(b=='f'&&d.k==2)d.k=4;else if(b=='c'&&d.k==4)d.k=2;return d});
/* temperamentos: a maioria é comum, alguns nascem marcantes; a região da ilha muda a proporção */
const TPS={comum:['','comum',''],preguicoso:['🦥','preguiçoso','trabalha devagar e foge do serviço'],ladrao:['🦝','ladrão por gosto','rouba mesmo sem precisar'],manipulador:['🐍','manipulador','espalha intrigas e busca poder'],encrenqueiro:['💢','encrenqueiro','provoca brigas'],generoso:['💝','generoso','divide o que tem'],incansavel:['💪','incansável','trabalha mais e cansa menos'],pacificador:['🕊','pacificador','acalma brigas']};
const TPP=[['preguicoso',.08,1],['ladrao',.04,1],['manipulador',.03,1],['encrenqueiro',.04,1],['generoso',.05,0],['incansavel',.04,0],['pacificador',.03,0]];
function rollTp(){const d=wq().dark;let r=R();for(const[t,p,neg]of TPP){const q=p*(neg?d:1/Math.max(.5,d));if(r<q)return t;r-=q}return'comum'}
function applyTpMr(a,k=1){const m=a.mr,s={ladrao:[0,30,0],manipulador:[-20,20,0],encrenqueiro:[0,0,30],generoso:[30,-15,0],pacificador:[15,0,-25],preguicoso:[0,10,0],incansavel:[5,0,0]}[a.tp];if(s&&m){m.b=cl(m.b+s[0]*k);m.g=cl(m.g+s[1]*k);m.v=cl(m.v+s[2]*k)}}
function rollFounder(){const f={tr:pick(TRAITS),tp:rollTp(),mr:{b:rnd(10,90),g:rnd(10,90),v:rnd(0,85)},fam:pick(SOBR)};applyTpMr(f);initSk(f);return f}
/* a vida muda as pessoas: perdas e injustiças endurecem, ajuda e família amolecem */
function harden(a,why,p=.12){a.mr.b=cl(a.mr.b-6);a.mr.v=cl(a.mr.v+6);if((a.tp||'comum')=='comum'&&R()<p){a.tp=pick(['encrenqueiro','ladrao']);L('🌑 '+a.name+' mudou depois de '+why+': virou '+TPS[a.tp][1]+'.');remTo(a,'mudei depois de '+why)}}
function soften(a,why,p=.3){a.mr.b=cl(a.mr.b+4);a.mr.v=cl(a.mr.v-3);if(['ladrao','encrenqueiro','preguicoso'].includes(a.tp)&&R()<p){L('🌱 '+a.name+' deixou de ser '+TPS[a.tp][1]+' depois de '+why+'.');a.tp='comum';remTo(a,'mudei de vida depois de '+why)}}
const pickN=(arr,n)=>arr.slice().sort(()=>R()-.5).slice(0,n);
function newcomer(o={}){const sx=R()<.5?'m':'f',an=R()*6.283,r0=rr(an)*.9,a=mk(sx,freeName(sx),1,CX+Math.cos(an)*RX*r0,CY+Math.sin(an)*RY*r0,70);a.age=Math.floor(rnd(20,40));if(o.tp){a.tp=o.tp;applyTpMr(a)}if(o.g!=null)a.mr.g=o.g;if(o.b!=null)a.mr.b=o.b;if(o.conv&&a.sk)a.sk.convivio=Math.max(a.sk.convivio||0,o.conv);if(art('fronteira'))a.prova=G.day+10;return a}
/* destino: todo dia o acaso pode agir, mais quando a vila está confortável e às vezes ajudando quem está em crise */
const bigL=t=>{L(t);marco(t.slice(0,80));cnt('destino')},smL=t=>L(t);
const FATE={
 Bbad:[['praga',()=>ST('farm').some(f=>f.s!='empty'),()=>{let n=0;ST('farm').forEach(f=>{if(f.s!='empty'&&R()<.75){f.s='empty';f.g=0;n++}});G.crop=Math.floor(G.crop*.6);bigL('🐛 Uma praga devastou '+n+' lavoura(s) e parte dos grãos.')}],
  ['frio',()=>season()>=2,()=>{G.coldX=12;bigL('❄ Um frio fora de época se instala: serão dias muito gelados.')}],
  ['seca',()=>season()<3,()=>{PD.lvl=Math.max(.05,PD.lvl-.5);ST('cist').forEach(c=>c.w*=.4);G.trees.forEach(t=>t.fr=0);bigL('☀ Uma seca castiga a ilha: a lagoa baixou e as árvores perderam os frutos.')}],
  ['navio_doente',null,ad=>{const v=pickN(ad,Math.min(4,ad.length));v.forEach(a=>sick(a,'gripe'));bigL('🦠 Um navio desconhecido passou e deixou uma doença: '+v.length+' adoeceram.')}],
  ['vendaval',null,()=>{ST('hut').forEach(h=>{h.hp=Math.max(5,h.hp-25*[1,.6,.3][(h.lv||1)-1])});G.w='tempestade';G.wl=1;bigL('🌪 Um vendaval como nunca se viu arrancou telhados.')}],
  ['carismatico',()=>(G.stage||0)>=1,()=>{const a=newcomer({tp:'manipulador',conv:6,g:85,b:25});bigL('🎭 Chegou '+a.name+', um forasteiro carismático e cheio de ambição.')}],
  ['predadores',()=>!hasCiv('muralha'),()=>evt('ataque','Um bando de animais selvagens invadiu o acampamento!')]],
 Bgood:[['rico',null,()=>{const a=newcomer({tp:pick(['generoso','incansavel','comum'])});a.w=40;G.tool=1;G.iron+=6;G.seeds+=10;G.glass+=2;G.know=(G.know||0)+40;bigL('💰 '+a.name+' naufragou com um baú: ferramentas, ferro, sementes e livros!')}],
  ['gruta',null,()=>{const p=spotB('r',CX,CY,100,560,40,.66);G.ore.push({x:p.x,y:p.y,q:12});G.know=(G.know||0)+30;bigL('🕳 Descobriram uma gruta com um veio de ferro e pinturas antigas.')}],
  ['cardume',null,()=>{G.fish=fishK();bigL('🐟 Um cardume gigante chegou à costa!')}],
  ['colheita',()=>ST('farm').length>0,()=>{ST('farm').forEach(f=>{f.s='ready'});bigL('🌾 Uma estação perfeita: todas as lavouras amadureceram de uma vez.')}],
  ['escritos',()=>(G.stage||0)>=1,()=>{G.know=(G.know||0)+120;bigL('📜 Encontraram escritos de náufragos antigos: muito conhecimento de uma vez.')}],
  ['heroi',()=>alv()>3,ad=>{const a=pick(ad);if(!a)return;a.rp=cl(a.rp+25);a.mo=cl(a.mo+15);G.ag.forEach(o=>{if(o.alive&&o!==a)relAdd(o,a,10)});bigL('🦸 '+a.name+' salvou uma criança do mar e virou herói da comunidade.');legend(a,a.sex=='f'?'heroína':'herói','salvou uma criança do mar')}]],
 Bsoc:[['escandalo',()=>G.leader!=null,()=>{const l=byId(G.leader);if(!l||!l.alive)return;l.rp=cl(l.rp-25);G.ag.forEach(o=>{if(o.alive&&o!==l)relAdd(o,l,-12)});bigL('📰 Um escândalo envolve o líder '+l.name+': a confiança despencou.')}],
  ['cisma',()=>alv()>=8,ad=>{const a=pick(ad),b=pick(ad.filter(x=>x!==a&&!kin(a,x)));if(!a||!b)return;relAdd(a,b,-60,true);friends(a).forEach(f=>relAdd(f,b,-15));friends(b).forEach(f=>relAdd(f,a,-15));bigL('⚔ Uma desavença entre '+a.name+' e '+b.name+' dividiu a comunidade em dois lados.')}],
  ['paixao',()=>alv()>=4,ad=>{const s=ad.filter(a=>a.sp==null),f=s.filter(a=>a.sex=='f'),m=s.filter(a=>a.sex=='m');const a=pick(f),b=a&&pick(m.filter(x=>!kin(a,x)));if(!a||!b)return;marry(a,b);bigL('💘 '+a.name+' e '+b.name+' se apaixonaram à primeira vista.')}],
  ['visao',()=>alv()>=6,ad=>{const a=pick(ad);if(!a)return;a.rp=cl(a.rp+15);G.feSeed=G.day;G.feSeedBy=a.id;G.ag.forEach(o=>{if(o.alive&&o!==a&&R()<.5)relAdd(o,a,8)});bigL('🔮 '+a.name+' diz ter tido uma visão sobre o futuro da ilha; muitos passaram a ouvi-lo(a).')}]],
 Sbad:[['queda',null,ad=>{const a=pick(ad);if(!a)return;a.hp-=12;a.cause='acidente';smL('🎲 '+a.name+' se machucou numa queda.')}],
  ['malentendido',()=>alv()>2,ad=>{const[x,y]=pickN(ad,2);if(!y)return;relAdd(x,y,-15,true);smL('🎲 Um mal-entendido estremeceu a amizade de '+x.name+' e '+y.name+'.')}],
  ['ratos',()=>foodP()>10&&!hasCiv('celeiro'),()=>{G.fruit=Math.floor(G.fruit*.85);G.crop=Math.floor(G.crop*.9);smL('🎲 Ratos atacaram o estoque.')}],
  ['ferramentas',()=>G.wood>5,()=>{G.wood=Math.max(0,G.wood-5);smL('🎲 Ferramentas quebraram e gastaram madeira no conserto.')}],
  ['pesadelo',null,ad=>{const a=pick(ad);if(!a)return;a.mo=cl(a.mo-15);smL('🎲 '+a.name+' acordou abalado(a) de um pesadelo.')}]],
 Sgood:[['achado',null,ad=>{const a=pick(ad);G.seeds+=2;G.fruit+=5;smL('🎲 '+(a?a.name:'Alguém')+' achou um pé de frutas escondido.')}],
  ['pazes',()=>G.ag.some(a=>a.alive&&!a.kid&&rivals(a).length),ad=>{const a=ad.find(x=>rivals(x).length);if(!a)return;const b=rivals(a)[0];relAdd(a,b,35,true);smL('🎲 '+a.name+' e '+b.name+' fizeram as pazes sem ninguém pedir.')}],
  ['mel',null,()=>{G.fruit+=6;smL('🎲 Acharam uma colmeia cheia de mel.')}],
  ['sonho',null,ad=>{const a=pick(ad);if(!a)return;a.mo=cl(a.mo+15);smL('🎲 '+a.name+' acordou de um sonho bom e animou todo mundo.')}],
  ['troncos',null,()=>{G.wood+=6;smL('🎲 O mar trouxe troncos para a praia.')}]],
 Ssoc:[['amizade',()=>alv()>2,ad=>{const[x,y]=pickN(ad,2);if(!y)return;relAdd(x,y,20,true);smL('🎲 '+x.name+' e '+y.name+' ficaram amigos pescando juntos.')}],
  ['flerte',()=>alv()>=4,ad=>{const s=ad.filter(a=>a.sp==null),f=pick(s.filter(a=>a.sex=='f')),m=f&&pick(s.filter(a=>a.sex=='m'&&!kin(a,f)));if(!f||!m)return;relAdd(f,m,20,true);smL('🎲 '+f.name+' e '+m.name+' trocaram olhares na fogueira.')}],
  ['fofoca',()=>alv()>3,ad=>{const a=pick(ad);if(!a)return;a.rp=cl(a.rp-8);smL('🎲 Corre uma fofoca sobre '+a.name+'.')}]]};
const ONCE=['gruta','escritos'];
function fate(){if(G.coldX>0)G.coldX--;if(G.day<3)return;const al=G.ag.filter(a=>a.alive);if(!al.length)return;const ad=al.filter(a=>!a.kid&&!(a.jail>0)),fpc=food0()/al.length,mood=al.reduce((s,a)=>s+a.mo,0)/al.length,comfort=cl((fpc-4)/12,0,1)*cl((mood-40)/40,0,1),crisis=fpc<2||mood<35?1:0;
 if(R()>.14*wq().fate*(SAMPLE&&speed<20?.5:1))return;
 const big=R()<.15,wb=.45+comfort*.3-crisis*.25,wg=.3+crisis*.35,r=R()*(wb+wg+.25),kind=r<wb?'bad':r<wb+wg?'good':'soc',list=FATE[(big?'B':'S')+kind].filter(e=>(!e[1]||e[1]())&&!(ONCE.includes(e[0])&&(G.once||{})[e[0]])),e=pick(list);if(e){if(ONCE.includes(e[0]))(G.once=G.once||{})[e[0]]=G.day;e[2](ad,al)}}
/* constituição: artigos possíveis [id, grupo, texto, preferência de cada eleitor (positivo = a favor)] */
const ARTS=[['roubo_multa','roubo','Quem roubar devolve o dobro do que tirou.',p=>(p.mr.b-40)/100+.15-(p.tp=='ladrao'?1:0)],
 ['roubo_cadeia','roubo','Quem roubar vai para a cadeia.',p=>(p.mr.v-35)/100+(55-p.mr.g)/200-(p.tp=='ladrao'?1:0)],
 ['agr_cadeia','agressao','Quem agredir alguém vai para a cadeia.',p=>.35+(50-p.mr.v)/150-(p.tp=='encrenqueiro'?1:0)],
 ['agr_exilio','agressao','Quem agredir com violência é expulso da ilha.',p=>(p.mr.v-30)/100+.05-(p.tp=='encrenqueiro'?1:0)],
 ['pena_morte','morte','Quem matar alguém será executado.',p=>(p.mr.v-45)/60],
 ['sem_morte','morte','Ninguém será executado.',p=>(p.mr.b-45)/60],
 ['partilha','comida','A comida é de todos; esconder comida para si é proibido.',p=>(p.mr.b-p.mr.g)/100+.1],
 ['posse','comida','Cada família pode guardar parte do que produz.',p=>(p.mr.g-p.mr.b)/100+.05],
 ['trab_obrig','trabalho','Todo adulto saudável deve trabalhar; quem se recusa é punido.',p=>(p.mr.g+p.mr.v-p.mr.b)/200+.2-(p.tp=='preguicoso'?1:0)],
 ['mandato30','mandato','O líder é eleito a cada 30 dias.',p=>(p.mr.b-p.mr.v)/120+.25-(p.id===G.leader&&p.tp=='manipulador'?1:0)],
 ['mandato60','mandato','O líder governa 60 dias antes de nova eleição.',p=>(p.mr.v+p.mr.g-p.mr.b)/200-.05+(p.id===G.leader?.5:0)],
 ['revogacao','revogacao','O povo pode destituir um líder reprovado.',p=>.25+(p.mr.b-p.mr.g)/200-(p.tp=='manipulador'||p.id===G.leader?.8:0)],
 ['escola','escola','Toda criança deve estudar.',p=>(p.mr.b-25)/100],
 ['acolhimento','acolhida','Todo náufrago que chegar será acolhido.',p=>(p.mr.b-40)/100],
 ['fronteira','acolhida','Quem chega passa 10 dias em prova antes de votar.',p=>(p.mr.v+p.mr.g-p.mr.b)/150-.1],
 ['descanso','descanso','A cada 7 dias há um dia de descanso e festa.',p=>(50+p.mr.b-p.mr.g)/150-.15+(p.tp=='preguicoso'?.6:0)]];
const TRG={'roubo':['roubo','comida'],'furto do estoque':['roubo','comida'],'agressão':['agressao','morte'],'assassinato':['morte','agressao'],'recusa ao trabalho':['trabalho'],'acúmulo de comida':['comida'],'fuga':['roubo','agressao'],'revolta':['revogacao','mandato']};
const art=id=>!!(G&&G.law&&G.law.arts.includes(id)),okP=p=>!!(p&&p.alive&&!p.kid&&!(p.jail>0)),voters=()=>G.ag.filter(a=>okP(a)&&!(a.prova>G.day));
const artTxt=id=>(ARTS.find(x=>x[0]==id)||['','',id])[2];
const cult=id=>(G&&G.cult&&G.cult[id])||0,mkCult=()=>{if(G.cult)return;G.cult={};for(const ar of ARTS)G.cult[ar[0]]=rnd(-.32,.32)};
function voteArt(ar,vs,cur,rm){let y=0,n=0;const ld=G.leader!=null?byId(G.leader):null,lf=okP(ld)?ar[3](ld)+cult(ar[0])-(cur?cur[3](ld)+cult(cur[0]):0):0;for(const p of vs){const inf=ld&&p!==ld?Math.max(0,relOf(p,ld))/100*.25*Math.sign(lf):0,f=ar[3](p)+cult(ar[0])+inf+rnd(-.2,.2),fc=cur?cur[3](p)+cult(cur[0]):0;(rm?f<0:f>fc)?y++:n++}return[y,n]}
function constitution(){mkCult();const vs=voters(),gr={};for(const ar of ARTS){if(!artOK(ar))continue;const[y,n]=voteArt(ar,vs);(gr[ar[1]]=gr[ar[1]]||[]).push([ar,y,n])}
 const pass=[];for(const g in gr){const b=gr[g].sort((x,y)=>y[1]-x[1])[0];if(b[1]>b[2])pass.push(b)}pass.sort((x,y)=>y[1]-x[1]);const ch=pass.slice(0,Math.round(rnd(4,7.4)));
 G.law={arts:ch.map(x=>x[0][0]),since:G.day,hist:[],next:G.day+Math.round(rnd(14,22)),last:G.day,judge:null,del:null,pol:0,trig:null};
 ch.forEach((x,i)=>G.law.hist.push({d:G.day,t:'Art. '+(i+1)+': '+x[0][2],ok:1,y:x[1],n:x[2],by:'constituinte'}));cnt('leis');
 L('📜 '+townName()+' votou sua constituição: '+(ch.length?ch.length+' artigo(s).':'nenhum artigo teve maioria; a aldeia segue sem leis escritas.'));marco('📜 Constituição ('+ch.length+' artigos)');nameJudge()}
function amend(){mkCult();const vs=voters();G.law.next=G.day+Math.round(rnd(14,22));const cd=G.law.cd=G.law.cd||{},gc=G.law.gc=G.law.gc||{};G.law.last=G.day;const rel=G.law.trig?TRG[G.law.trig]:null;G.law.trig=null;if(vs.length<4)return;
 const ld=G.leader!=null?byId(G.leader):null,pr=okP(ld)&&R()<.6?ld:pick(vs),opts=[];
 for(const ar of ARTS){if(!artOK(ar))continue;if(rel&&!rel.includes(ar[1]))continue;if(G.day<(gc[ar[1]]||-99)+50)continue;const f=ar[3](pr)+cult(ar[0]);if(G.law.arts.includes(ar[0])){if(f<-.1&&G.day>=(cd[ar[0]+'rm']||-99))opts.push([-f,ar,'rm',null])}else{const cur=G.law.arts.map(id=>ARTS.find(x=>x[0]==id)).find(x=>x&&x[1]==ar[1]),fc=cur?cur[3](pr)+cult(cur[0]):0;if(f-fc>.1&&G.day>=(cd[ar[0]+'in']||-99)&&(cur||G.law.arts.length<lawCap()))opts.push([f-fc,ar,cur?'sub':'add',cur])}}
 if(!opts.length)return;opts.sort((x,y)=>y[0]-x[0]);const[,ar,mode,cur]=opts.length>1&&R()<.45?pick(opts.slice(0,3)):opts[0],[y,n]=voteArt(ar,vs,cur,mode=='rm'),vet=y>n&&art('conselho')&&ar[0]!='conselho'&&councilVeto(ar,cur,mode=='rm'),ok=y>n&&!vet,txt=mode=='rm'?'revogar "'+ar[2]+'"':mode=='sub'?'trocar "'+cur[2]+'" por "'+ar[2]+'"':'incluir "'+ar[2]+'"';
 if(ok){if(mode=='rm')G.law.arts=G.law.arts.filter(x=>x!=ar[0]);else{G.law.arts=G.law.arts.filter(x=>!cur||x!=cur[0]);G.law.arts.push(ar[0])}cnt('emendas');gc[ar[1]]=G.day}else cd[ar[0]+(mode=='rm'?'rm':'in')]=G.day+Math.round(rnd(60,100))
 G.law.hist.push({d:G.day,t:txt,ok:ok?1:0,y,n,by:pr.name});if(G.law.hist.length>60)G.law.hist.shift();
 if(ok&&ar[0]=='vitalicio'&&mode!='rm')G.gov.next=G.day+99999;L('📜 Emenda '+(ok?'aprovada':vet?'vetada pelo conselho de anciãos':'rejeitada')+' ('+y+' a '+n+'), proposta por '+pr.name+': '+txt+'.');if(ok)marco(mode=='rm'?'📜 Emenda revogou: '+ar[2]:'📜 Emenda: '+ar[2])}
/* juiz e delegado: o líder escolhe; líderes justos ou sábios escolhem os mais íntegros, os outros escolhem os leais */
function pickFor(role){const ld=G.leader!=null?byId(G.leader):null,st=G.gov&&G.gov.style,vs=voters().filter(p=>p!==ld&&p.id!==G.law.judge&&p.id!==G.law.del);if(!vs.length)return null;
 const sc=p=>!ld?p.rp+p.mr.b*.5:(st=='justo'||st=='sabio')?p.mr.b+p.rp*.6-p.mr.g*.3+(role=='del'?((p.sk||{}).convivio||0)*3:0)+rnd(0,10):relOf(p,ld)*1.4+(role=='del'?p.mr.v*.6:p.mr.g*.2)+rnd(0,15);return vs.sort((x,y)=>sc(y)-sc(x))[0]}
function nameJudge(){const p=pickFor('juiz');if(!p)return;G.law.judge=p.id;const ld=G.leader!=null?byId(G.leader):null;L('⚖ '+p.name+' foi nomeado(a) juiz'+(ld&&ld.alive?' por '+ld.name:'')+'.');if(!G.law.j1){G.law.j1=1;marco('⚖ Primeiro juiz: '+p.name)}remTo(p,'fui nomeado(a) juiz')}
function nameDel(){const p=pickFor('del');if(!p)return;G.law.del=p.id;const ld=G.leader!=null?byId(G.leader):null;L('🛡 '+p.name+' foi nomeado(a) delegado'+(ld&&ld.alive?' por '+ld.name:'')+'.');if(!G.law.d1){G.law.d1=1;marco('🛡 Primeiro delegado: '+p.name)}remTo(p,'fui nomeado(a) delegado')}
function policeCount(){if(!G.law||G.law.del==null||!hasCiv('cadeia')){if(G.law)G.law.pol=0;return}const d=byId(G.law.del),ad=voters().length,rc=(G.crimeD||[]).filter(x=>x>=G.day-20).length;
 let n=Math.min(Math.round(ad*.12),Math.ceil(rc/2)+(G.feud?1:0)+(d&&d.mr.v>65?1:0));n=Math.max(rc?1:0,n);const p0=G.law.pol||0;if(n!=p0&&(Math.abs(n-p0)>=2||!n||!p0||G.day>=(G.law.polD||-99)+15)){G.law.pol=n;if(G.day>=(G.law.polL||-99)+15){G.law.polL=G.day;L('🛡 O delegado '+(d?d.name:'')+(n>p0?' reforçou':' reduziu')+' a polícia: '+n+' policial(is).')}G.law.polD=G.day}}
/* chance de um crime ser descoberto: testemunhas, polícia por perto, tamanho da cidade e estilo do líder */
function detect(a){const nr=G.ag.some(p=>p!==a&&p.alive&&!p.kid&&p.act!='preso'&&dist(p,a)<130),pol=G.ag.some(p=>p!==a&&p.alive&&p.job=='policial'&&p.act!='preso'&&dist(p,a)<240);let d=nr?.7:.25;if(alv()>40)d*=.85;if(G.gov&&G.gov.style=='severo'&&G.leader!=null)d*=1.3;if(pol)d=Math.max(d,.9);if((a.crimes||0)>=2)d+=Math.min(.25,(a.crimes-1)*.06);if(art('vigilancia')&&(a.crimes||0)>=1)d+=.15;if(art('toque')&&(H()>=20||H()<6))d+=.12;return Math.min(.97,d)}
/* sentença segundo a constituição, a índole do juiz e a ficha do acusado (juiz ganancioso pode ser comprado) */
function sentence(c){const a=byId(c.id);if(!okP(a)&&!(a&&a.alive&&a.jail>0))return null;const j=G.law.judge!=null?byId(G.law.judge):null,w=c.what,rep=(a.crimes||1)-1,jail=hasCiv('cadeia'),sev=j&&j.alive?(j.mr.v-j.mr.b)/100+(G.gov&&G.gov.style=='severo'?.2:0):0;
 if(!art('juri')&&j&&j.alive&&j!==a&&j.mr.g>70&&(relOf(j,a)>30||a.sf>=8)&&R()<.6){if(a.sf>=8){a.sf-=5;j.sf+=5}return{k:'absolvido',txt:'⚖ O juiz '+j.name+' absolveu '+a.name+' de '+w+'. Muitos desconfiam de suborno.',corrupt:j}}
 let k='advertencia',d=0;
 if(w=='assassinato'){k=art('pena_morte')?'execucao':art('agr_exilio')||!jail?'exilio':'cadeia';d=30}
 else if(w=='agressão'){k=art('agr_exilio')&&(rep>0||sev>.2)?'exilio':art('agr_cadeia')||sev>0?'cadeia':'multa';d=8+rep*4}
 else if(w=='roubo'||w=='furto do estoque'||w=='fuga'){k=art('roubo_cadeia')||w=='fuga'||rep>=2?'cadeia':art('roubo_multa')?'multa':sev>.15?'cadeia':'multa';d=4+rep*2;if(rep>=4&&(art('agr_exilio')||sev>.1||rep>=6))k='exilio'}
 else if(w=='recusa ao trabalho'){k=rep>=1?'cadeia':'multa';d=3+rep*2;if(rep>=5&&sev>0)k='exilio'}
 else if(w=='acúmulo de comida'){k=rep>=3?'cadeia':'multa';d=3+rep}
 else if(w=='desvio do tesouro'){k=rep>=1||sev>0?'cadeia':'multa';d=10+rep*5}
 else if(w=='boato'){k=sev>.1||rep>=1?'cadeia':'multa';d=3+rep*2}
 else if(w=='traição'){k=art('pena_morte')&&sev>-.1?'execucao':'exilio'}
 if(k=='cadeia'&&!jail){k='multa';c.noJail=1}
 if(sev<-.35&&k!='execucao'&&rep<2&&R()<.4)k=k=='cadeia'?'multa':'advertencia';
 return{k,d}}
function applySent(c,s){if(s.k=='absolvido'){L(s.txt);G.ag.forEach(o=>{if(o.alive&&o!==s.corrupt)relAdd(o,s.corrupt,-3)});return}pun(c,s.k,s.txt?s.txt.replace(/^⚖ /,''):'',s.d)}
function exile(a){G.tes=(G.tes||0)+(a.w||0)*.5;a.w=0;a.alive=0;a.exiled=1;a.dcause='exilado(a) da ilha';a.dday=G.day;a.jail=0;cnt('exilios');G.dc=G.dc||{};G.dc['exílio']=(G.dc['exílio']||0)+1;const s=a.sp!=null?byId(a.sp):null;if(s&&s.alive){s.sp=null;s.bond=0;s.mo=cl(s.mo-20);remTo(s,a.name+' foi expulso(a) da ilha')}if(G.leader===a.id)G.leader=null;if(!G.ag.some(o=>o.alive))end()}
function release(a){a.jail=0;a.act=0;a.y+=26;L('🔓 '+a.name+' cumpriu a pena e saiu da cadeia.');if(R()<.35+a.mr.b/250)soften(a,'a cadeia',.5);else harden(a,'a cadeia',.25)}
function fugir(a){a.jail=0;a.act=0;a.y+=26;L('🏃 '+a.name+' fugiu da cadeia!');crime(a,null,'fuga')}
/* gente marcante age todo dia: intrigas, brigas, generosidade e pacificação */
function temperDay(){const ad=G.ag.filter(a=>okP(a));if(ad.length<3)return;
 for(const a of ad){
  if(a.tp=='manipulador'&&R()<.35){const o=ad.filter(x=>x!==a&&!kin(a,x));if(o.length>=2){const[x,y]=pickN(o,2);relAdd(x,y,-10,true);relAdd(x,a,4);relAdd(y,a,4);if(R()<.15)L('🗣 Um boato colocou '+x.name+' contra '+y.name+'.')}}
  else if(a.tp=='encrenqueiro'&&R()<.3){const t=rivals(a).find(okP)||pick(ad.filter(x=>x!==a));if(t){relAdd(a,t,-12,true);a.mo=cl(a.mo-3);t.mo=cl(t.mo-5);if(R()<.2)L('💢 '+a.name+' arrumou briga com '+t.name+'.')}}
  else if(a.tp=='generoso'&&a.sf>0){const p=ad.find(x=>x!==a&&x.hu<50);if(p){a.sf--;p.hu=cl(p.hu+20);relAdd(p,a,6)}}
  else if(a.tp=='pacificador'&&G.feud&&R()<.25){const x=byId(G.feud[0]),y=byId(G.feud[1]);if(x&&y&&x.alive&&y.alive&&x!==a&&y!==a)relAdd(x,y,15,true)}
  if(R()<1/60)for(const k of['b','g','v'])a.mr[k]=cl(a.mr[k]+rnd(-4,4))}}
/* dia da justiça: presos, constituição, juiz, delegado, polícia, emendas, preguiça e julgamentos */
function justiceDay(){const ad=G.ag.filter(a=>a.alive&&!a.kid);
 for(const a of ad)if(a.jail>0){if(!hasCiv('cadeia')){a.jail=0;continue}a.jail--;if(a.jail<=0)release(a);else if(a.jail>2&&R()<(G.law&&G.law.pol?.008:.03)*(a.mr.v/50))fugir(a)}
 if(!G.law){if((G.stage||0)>=1&&voters().length>=4)constitution()}
 else{if(!okP(G.law.judge!=null?byId(G.law.judge):null))nameJudge();
  if(hasCiv('cadeia')&&!okP(G.law.del!=null?byId(G.law.del):null))nameDel();
  policeCount();
  if(G.day>=G.law.next||(G.law.trig&&G.day>=(G.law.last||0)+3))amend();
  if(art('descanso')&&G.day%7==0)ad.forEach(a=>a.mo=cl(a.mo+6))}
 for(const a of ad){if((a.idle||0)>=4){if(art('trab_obrig')&&R()<detect(a)*.35)crime(a,null,'recusa ao trabalho');else ad.filter(o=>o!==a&&o.job&&dist(o,a)<200).slice(0,3).forEach(o=>relAdd(o,a,-3))}a.idle=0}
 if(!SAMPLE||speed>=20)while(G.cr.length){const c=G.cr.shift(),s=G.law?sentence(c):{k:R()<.6?'perdoar':'multa'};if(s)applySent(c,s)}
 temperDay()}
/* arquivo de civilizações: cada comunidade que acaba ou é deixada vira uma história guardada */
const ARQ='naufrago_arquivo';
function sumOf(g,why){const gv=g.gov||{},lw=g.law,cn=g.cnt||{};return{c:g.code||'—',t:g.town||'',s:STG[g.stage||0][0],d:g.day,mx:g.maxp,b:g.births,m:g.deaths,why,w:worldDesc(g.world),ld:(gv.hist||[]).slice(-3).map(h=>h.n+' ('+((STY[h.s]||['',h.s])[1])+')'),la:lw?lw.arts.length:0,cr:cn.crimes||0,rv:cn.revoltas||0,rg:g.reg&&g.reg.r&&REG[g.reg.r]?REG[g.reg.r][1]:'',gp:cn.golpes||0,lg:(g.lend||[]).slice(-3).map(l=>l.n+' ('+l.t+')'),rvl:cn.revolucoes||0,f:(g.st||[]).some(c=>c.t=='farol'),at:Date.now()}}
function archive(g,why){try{if(!g||!g.ag||g.day<3)return;const l=JSON.parse(localStorage.getItem(ARQ)||'[]');l.unshift(sumOf(g,why));localStorage.setItem(ARQ,JSON.stringify(l.slice(0,40)))}catch(e){}}
function arqHTML(){let l=[];try{l=JSON.parse(localStorage.getItem(ARQ)||'[]')}catch(e){}if(!l.length)return '<div class=ar>Nenhuma história guardada ainda. Quando uma comunidade acabar, ou você começar um novo jogo, ela vem para cá.</div>';
 return l.map(e=>'<div class=ar><b>'+esc(e.t?e.s+' de '+e.t:e.s)+'</b> · '+esc(e.why)+' no dia '+e.d+' (ano '+(Math.floor((e.d-1)/60)+1)+')<br>👥 máx. '+e.mx+' · 👶 '+e.b+' · 💀 '+e.m+(e.la?' · 📜 '+e.la+' artigos':'')+(e.cr?' · 🚨 '+e.cr+' crimes':'')+(e.rv?' · ✊ '+e.rv+' revoltas':'')+(e.rg?' · 🏛 '+esc(e.rg):'')+(e.gp?' · ⚔ '+e.gp+' golpes':'')+(e.lg&&e.lg.length?'<br>🌟 '+esc(e.lg.join(', ')):'')+(e.rvl?' · 🔥 '+e.rvl+' revoluções':'')+(e.f?' · 🏆 Farol':'')+'<br>🗺 '+esc(e.w)+(e.ld&&e.ld.length?'<br>👑 '+esc(e.ld.join(', ')):'')+'<br>🔑 <a href="#" data-c="'+esc(e.c)+'">'+esc(e.c)+'</a> <small>(toque para jogar esta ilha de novo)</small></div>').join('')}
$('arq').onclick=()=>{const v=$('arqv');v.innerHTML=v.innerHTML?'':arqHTML()};
$('arqv').onclick=e=>{const a=e.target.closest('[data-c]');if(a){e.preventDefault();$('seed').value=a.dataset.c}};
/* ===== v14 · PODER, RIQUEZA E FÉ: constituição que cresce, economia, regimes, golpes, revoluções, propaganda, crenças e ameaças de fora ===== */
const isL=p=>!!(p&&G&&p.id===G.leader),MT=()=>G.mt||{ig:70,lib:70,medo:10,fel:60},
 crisisF=()=>{const al=alv()||1,f=food0()/al,rc=(G.crimeD||[]).filter(x=>x>=G.day-20).length;return cl((f<3?.4:0)+(rc>8?.3:rc/30)+(G.day-(G.pirD||-99)<25?.4:0)+(G.epi?.3:0),0,1)},
 fiel=(p,k)=>{const f=G.fe&&p&&p.cr!=null?G.fe[p.cr]:null;return!!(f&&f.k==k)},
 ldOf=()=>G.leader!=null?byId(G.leader):null,avgW=()=>(G.eco&&G.eco.avg)||1;
/* novos artigos: [id, tema, texto, preferência]; AST diz a partir de que estágio o tema entra em pauta (1 aldeia, 2 vila, 3 cidade) */
ARTS.push(
 ['imposto10','imposto','Cada um entrega 10% do que produz ao tesouro comum.',p=>(p.mr.b-p.mr.g)/150+.12],
 ['imposto30','imposto','Cada um entrega 30% do que produz ao tesouro comum.',p=>(p.mr.b-p.mr.g)/100-.12+(fiel(p,'partilha')?.3:0)],
 ['sem_imposto','imposto','Ninguém é obrigado a pagar imposto.',p=>(p.mr.g-p.mr.b)/120+((p.w||0)>avgW()*1.5?.2:0)],
 ['heranca_fam','heranca','Os bens de quem morre ficam com a família.',p=>(p.mr.g-35)/100+.1],
 ['heranca_comum','heranca','Os bens de quem morre vão para o tesouro comum.',p=>(p.mr.b-p.mr.g)/100-.05+(fiel(p,'partilha')?.3:0)],
 ['auxilio','auxilio','O tesouro alimenta quem passa fome.',p=>(p.mr.b-40)/100+((p.w||0)<1?.3:0)],
 ['vitalicio','mandato','O líder governa até morrer.',p=>(p.mr.v+p.mr.g-p.mr.b)/200-.32+(isL(p)?1.2:0)+(G.leader!=null&&!isL(p)?relOf(p,ldOf()||p)/220:0)+(fiel(p,'obediencia')?.4:0)+MT().medo/250],
 ['conselho','conselho','Um conselho dos três mais velhos precisa aprovar as emendas.',p=>(p.mr.b-30)/150+(p.age>90?.2:0)-(isL(p)?.5:0)],
 ['limite_reeleicao','reeleicao','Ninguém governa mais de dois mandatos seguidos.',p=>(p.mr.b-p.mr.g)/150+.08-(isL(p)?.9:0)],
 ['emergencia','emergencia','Em tempo de crise, o líder pode adiar as eleições.',p=>(p.mr.v+p.mr.g-p.mr.b)/200-.15+crisisF()*.4+(isL(p)?.8:0)],
 ['censura','fala','Espalhar boatos contra o líder é crime.',p=>(p.mr.v-p.mr.b)/150-.15+(isL(p)?.9:0)+(fiel(p,'obediencia')?.3:0)],
 ['fala_livre','fala','Todos podem criticar o líder sem medo.',p=>(p.mr.b-p.mr.v)/150+.12-(isL(p)?.6:0)],
 ['toque','toque','Toque de recolher: ninguém fica fora de casa à noite.',p=>(p.mr.v-45)/100+crisisF()*.4-(p.tp=='ladrao'?.6:0)],
 ['saida','saida','Quem quiser pode deixar a ilha num barco.',p=>(p.mr.b-30)/150+(p.mo<35?.3:0)-(isL(p)?.3:0)],
 ['defeso','natureza','Pesca e caça param cedo para os bichos se recuperarem.',p=>(p.mr.b-35)/120+.05],
 ['mata','natureza','A mata é de todos: corta-se menos madeira por árvore.',p=>(p.mr.b-p.mr.g)/150],
 ['crianca_trab','infancia','Crianças ajudam no trabalho em vez de só estudar.',p=>(p.mr.g-p.mr.b)/120-.1],
 ['velhos','velhos','A comunidade cuida dos velhos e dos órfãos.',p=>(p.mr.b-35)/110+(p.age>90?.3:0)],
 ['casamento','casamento','Todo casamento precisa da bênção do líder.',p=>(p.mr.v+p.mr.g-p.mr.b)/200-.2+(isL(p)?.6:0)+(fiel(p,'obediencia')?.3:0)],
 ['milicia','milicia','Todo adulto forte treina para defender a ilha.',p=>(p.mr.v-30)/100+(G.day-(G.pirD||-99)<60?.4:0)],
 ['vigilancia','vigia','Quem já cometeu crime é vigiado de perto.',p=>(p.mr.v-p.mr.b)/150+.05+crisisF()*.2-((p.crimes||0)>0?.8:0)],
 ['juri','juri','Crimes são julgados por um júri do povo, não só pelo juiz.',p=>(p.mr.b-30)/150-(G.law&&p.id===G.law.judge?.6:0)],
 ['fe_oficial','fe','A fé mais seguida da ilha é a fé oficial.',p=>(p.cr!=null?.5:-.35)+(p.mr.v-50)/200],
 ['fe_livre','fe','Cada um crê no que quiser.',p=>(p.mr.b-30)/150+(p.cr==null?.15:-.1)],
 ['fechar','acolhida','Nenhum estrangeiro pode ficar na ilha.',p=>(p.mr.v+p.mr.g-p.mr.b)/150-.3+(fiel(p,'pureza')?.6:0)+(G.day-(G.pirD||-99)<60?.25:0)]);
const AST={imposto10:2,imposto30:2,sem_imposto:2,heranca_fam:2,heranca_comum:2,auxilio:2,vitalicio:2,conselho:2,limite_reeleicao:2,emergencia:2,censura:2,fala_livre:2,toque:2,saida:2,mata:2,crianca_trab:2,casamento:3,milicia:2,vigilancia:2,juri:3,fe_oficial:2,fe_livre:2,fechar:2},
 ACOND={fe_oficial:()=>!!(G.fe&&G.fe.length),fe_livre:()=>!!(G.fe&&G.fe.length)},
 artOK=ar=>!!ar&&(AST[ar[0]]||1)<=(G.stage||0)&&(!ACOND[ar[0]]||ACOND[ar[0]]()),lawCap=()=>[7,7,12,18][G.stage||0]||7;
Object.assign(TRG,{'desvio do tesouro':['imposto','fala','reeleicao'],'boato':['fala'],'traição':['mandato','emergencia','milicia']});
/* a constituição cresce junto com a comunidade: ao virar vila e cidade, a assembleia vota os temas novos */
function growLaw(){if(!G.law)return;mkCult();const vs=voters();if(vs.length<4)return;const have=new Set(G.law.arts.map(id=>(ARTS.find(x=>x[0]==id)||[])[1])),gr={};
 for(const ar of ARTS){if(!artOK(ar)||have.has(ar[1]))continue;const[y,n]=voteArt(ar,vs);(gr[ar[1]]=gr[ar[1]]||[]).push([ar,y,n])}
 const pass=[];for(const g in gr){const b=gr[g].sort((x,y)=>y[1]-x[1])[0];if(b[1]>b[2])pass.push(b)}pass.sort((x,y)=>(y[1]-y[2])-(x[1]-x[2]));
 const ch=pass.slice(0,Math.max(0,lawCap()-G.law.arts.length-Math.round(rnd(0,3))));
 ch.forEach(x=>{G.law.arts.push(x[0][0]);G.law.hist.push({d:G.day,t:'incluir "'+x[0][2]+'"',ok:1,y:x[1],n:x[2],by:'assembleia'})});if(G.law.hist.length>60)G.law.hist.splice(0,G.law.hist.length-60);
 if(ch.length){L('📜 '+townName()+' cresceu e a assembleia aprovou '+ch.length+' novo(s) artigo(s) na constituição.');marco('📜 Constituição ampliada (+'+ch.length+' artigos)')}}
/* conselho de anciãos: os três mais velhos podem vetar uma emenda */
function councilVeto(ar,cur,rm){const el=voters().sort((x,y)=>y.age-x.age).slice(0,3);if(el.length<3)return false;const s=el.reduce((t,p)=>t+(rm?-(ar[3](p)+cult(ar[0])):ar[3](p)+cult(ar[0])-(cur?cur[3](p)+cult(cur[0]):0)),0);return s<0}
/* emenda empurrada pelo líder: o medo cala o voto contrário e um líder sem escrúpulo pode fraudar a contagem */
function forceAmend(id,pr){const ar=ARTS.find(x=>x[0]==id),vs=voters();if(!ar||vs.length<4||!G.law)return;const cur=G.law.arts.map(i=>ARTS.find(x=>x[0]==i)).find(x=>x&&x[1]==ar[1]),[y0,n0]=voteArt(ar,vs,cur,false);let y=y0,n=n0,fr=0;
 const sh=Math.round(n*Math.min(.5,MT().medo/150));y+=sh;n-=sh;
 if(y<=n&&pr.mr.g>60&&pr.mr.b<45&&R()<.5){fr=1;const t=y;y=n+1;n=Math.max(0,t-1)}
 const vet=y>n&&art('conselho')&&councilVeto(ar,cur,false),ok=y>n&&!vet,txt=(cur?'trocar "'+cur[2]+'" por "':'incluir "')+ar[2]+'"';
 if(ok){G.law.arts=G.law.arts.filter(x=>!cur||x!=cur[0]);G.law.arts.push(id);cnt('emendas');if(id=='vitalicio')G.gov.next=G.day+99999}
 G.law.hist.push({d:G.day,t:txt,ok:ok?1:0,y,n,by:pr.name});if(G.law.hist.length>60)G.law.hist.shift();G.law.last=G.day;
 if(fr&&ok)offL('🗳 A votação de "'+ar[2]+'" foi fraudada por '+pr.name+': o povo tinha rejeitado, '+y0+' a '+n0+'.','📜 Emenda aprovada pela vontade do povo: '+ar[2],1);
 else L('📜 '+(ok?'Aprovada':vet?'Vetada pelo conselho':'Rejeitada')+' a proposta de '+pr.name+': '+txt+' ('+y+' a '+n+').');
 if(ok)marco('📜 Emenda: '+ar[2])}
/* ---------- economia: bens de cada um, imposto, tesouro, herança e desigualdade */
function inherit(a){const w=a.w||0;a.w=0;if(w<=0)return;const hs=[spouse(a)].concat(kidsOf(a)).filter(x=>x&&x.alive);if(art('heranca_comum')||!hs.length){G.tes=(G.tes||0)+w;return}hs.forEach(h=>h.w=(h.w||0)+w/hs.length)}
function gone(a,why,k){a.alive=0;a.dcause=why;a.dday=G.day;a.jail=0;cnt(k);G.tes=(G.tes||0)+(a.w||0)*.3;a.w=0;const s=a.sp!=null?byId(a.sp):null;if(s&&s.alive){s.sp=null;s.bond=0;s.mo=cl(s.mo-20);remTo(s,a.name+' se foi da ilha')}if(G.leader===a.id)G.leader=null;if(!G.ag.some(o=>o.alive))end()}
function econDay(){const ad=G.ag.filter(okP);if(!ad.length)return;G.tes=G.tes||0;const tax=art('imposto30')?.3:art('imposto10')?.1:0,share=art('partilha')?.35:0,rg=G.reg&&G.reg.r;let pool=0;
 for(const a of ad){a.w=a.w||0;let inc=(a.job?1:.6)*(1+v5top(a)/12)*(a.tp=='incansavel'?1.3:a.tp=='preguicoso'?.55:1)*rnd(.4,1.6)*(fiel(a,'trabalho')?1.15:1)*(SCL[G.stage||0]||1)*.6;
  if(art('crianca_trab'))inc+=kidsOf(a).filter(k=>k.alive&&k.kid).length*.15;
  const t=inc*tax,s=inc*share;G.tes+=t;pool+=s;a.w=Math.max(0,(a.w+inc-t-s)*.993-.25)}
 if(pool>0){const e=pool/ad.length;ad.forEach(a=>a.w+=e)}
 if(rg=='comuna'){const m=ad.reduce((s,a)=>s+a.w,0)/ad.length;ad.forEach(a=>a.w+=(m-a.w)*.08)}
 for(const a of ad)if(fiel(a,'partilha')&&a.w>3){const p=ad.find(x=>x.w<1&&x!==a);if(p){a.w-=1;p.w+=1}}
 const pol=(G.law&&G.law.pol)||0,sal=pol*.4;if(G.tes>=sal){G.tes-=sal;G.polPaid=1}else G.polPaid=pol?0:1;
 if(art('auxilio'))for(const a of G.ag)if(a.alive&&a.hu<40&&G.tes>=1){G.tes-=1;a.hu=cl(a.hu+20)}
 if(art('velhos'))for(const a of G.ag)if(a.alive&&(a.age>110||(a.kid&&!(a.pa||[]).some(i=>{const p=byId(i);return p&&p.alive}))))a.mo=cl(a.mo+.8);
 if(art('toque'))ad.forEach(a=>a.mo=cl(a.mo-.15));
 const ws=ad.map(a=>a.w).sort((x,y)=>x-y),n=ws.length,sum=ws.reduce((s,x)=>s+x,0)||1;let g=0;ws.forEach((x,i)=>g+=(2*(i+1)-n-1)*x);const gini=n>1?cl(g/(n*sum),0,1):0;
 G.eco={gini,avg:sum/n,top:ws.slice(Math.floor(n*.8)).reduce((s,x)=>s+x,0)/sum,poor:ws.filter(x=>x<1).length};
 const av=G.eco.avg||1;for(const a of ad){if(a.w>av*2)a.mo=cl(a.mo+.4);else if(a.w<av*.3&&n>=6){a.mo=cl(a.mo-.4*(1+gini));if(a.mr.b<55&&R()<.008+gini*.04&&G.crop+G.fruit>4){if(G.crop>2)G.crop-=2;else G.fruit-=2;a.sf+=2;if(R()<detect(a))crime(a,null,'furto do estoque')}}}
 const ld=ldOf();if(okP(ld)&&ld.mr.g>62&&G.tes>8&&G.day>=(G.embD||-99)&&R()<.04*(ld.mr.g-55)/30){G.embD=G.day+Math.round(rnd(25,40));const q=Math.round(G.tes*rnd(.15,.35));G.tes-=q;ld.w+=q;G.susp=(G.susp||0)+.15;const seen=R()<.25+G.susp+(art('fala_livre')?.25:0)-(art('censura')?.15:0)-(propag()?.1:0);if(seen)G.susp=0;
  if(seen){ld.rp=cl(ld.rp-15);G.ag.forEach(o=>{if(o.alive&&o!==ld)relAdd(o,ld,-8)});L('💰 Descobriram que o líder '+ld.name+' desviou '+q+' do tesouro!');marco('💰 Escândalo: '+ld.name+' desviou o tesouro');reveal();crime(ld,null,'desvio do tesouro')}
  else offL('💰 O líder '+ld.name+' desviou '+q+' do tesouro comum.','📢 O governo informa: o tesouro teve gastos com a segurança da ilha.')}}
/* ---------- propaganda: a versão oficial que o povo ouve e o que de fato aconteceu (o observador vê as duas) */
const propag=()=>!!(G&&((G.reg&&['tirania','teocracia'].includes(G.reg.r))||art('censura')||(G.leader!=null&&(ldOf()||{}).tp=='manipulador')));
function offL(real,official,force){if(force||propag()){(G.off=G.off||[]).push({d:G.day,r:real,o:official,ld:G.leader});if(G.off.length>60)G.off.shift();L(official)}else L(real)}
function reveal(){const l=(G.off||[]).filter(x=>!x.rv);if(!l.length)return;l.forEach(x=>{x.rv=G.day;const p=x.ld!=null?byId(x.ld):null;if(p&&p.alive)p.rp=cl(p.rp-6)});L('📰 A verdade veio à tona: '+l.length+' versão(ões) oficial(is) do governo eram mentira.');marco('📰 A verdade veio à tona ('+l.length+' mentiras)')}
/* ---------- regimes: nascem do que a comunidade vive, não de um rótulo escolhido */
const REG={democracia:['🗳','Democracia','o povo escolhe e pode criticar'],comuna:['🤝','Comuna','tudo é dividido; quase não há ricos nem pobres'],oligarquia:['💰','Oligarquia','os ricos mandam e compram votos'],tirania:['⛓','Tirania','um só manda e o medo cala a crítica'],teocracia:['🛐','Teocracia','a fé governa junto com o líder'],anarquia:['🏴','Anarquia','ninguém manda; cada um por si']};
/* descontentamento de cada um: pobreza, fome, medo, falta de liberdade e raiva do líder (o humor do dia a dia pesa pouco) */
function disc(a,m,ld,av){m=m||MT();av=av||avgW();let d=(100-a.mo)*.35+(a.hu<40?15:0)+((a.w||0)<av*.4?12+((G.eco&&G.eco.gini)||0)*40:0)-((a.w||0)>av*2?10:0)+(m.medo>30?(m.medo-30)*.45:0)+(m.lib<60?(60-m.lib)*.45:0)+(ld&&ld!==a?Math.max(0,-relOf(a,ld))*.45:0)-(fiel(a,'paz')||fiel(a,'obediencia')?10:0)+(a.mr.v-50)*.1;return cl(d)}
function meters(){const al=G.ag.filter(a=>a.alive),ad=al.filter(a=>!a.kid);if(!ad.length)return;const n=ad.length,pol=(G.law&&G.law.pol)||0,jl=ad.filter(a=>a.jail>0).length/n,rec=k=>(G.pun14||[]).filter(e=>e.k==k&&e.d>=G.day-30).length,emg=G.gov&&G.gov.emerg>G.day,cp=G.gov&&G.gov.coup;
 const lib=70+(art('fala_livre')?10:0)+(art('fe_livre')?5:0)+(art('revogacao')?5:0)+(art('saida')?5:0)+(art('juri')?4:0)-(art('censura')?22:0)-(art('toque')?10:0)-(art('vigilancia')?8:0)-(art('milicia')?5:0)-(art('fe_oficial')?10:0)-(art('casamento')?6:0)-(art('vitalicio')?15:0)-(art('fechar')?4:0)-(art('mata')?2:0)-(emg?18:0)-(cp?15:0)-jl*120;
 const medo=pol/n*80+Math.max(0,pol/n-.1)*300+rec('execucao')*12+rec('exilio')*5+jl*150+(art('censura')?12:0)+(art('vigilancia')?6:0)+(art('milicia')?4:0)+(G.day-(G.pirD||-99)<20?25:0)+(cp?15:0)+(G.reg&&G.reg.r=='tirania'?10:0);
 G.mt={ig:Math.round(cl(100*(1-((G.eco&&G.eco.gini)||0)*1.5))),lib:Math.round(cl(lib)),medo:Math.round(cl(medo)),fel:0,desc:0};const ld=ldOf(),av=avgW(),ds=ad.map(a=>disc(a,G.mt,ld,av));G.mt.fel=Math.round(100-ds.reduce((s,x)=>s+x,0)/ds.length);G.mt.desc=+(ds.filter(x=>x>=45).length/ds.length).toFixed(2)}
function regimeDay(){meters();if(!G.law)return;if((G.law.gs||1)<(G.stage||0)){G.law.gs=G.stage;growLaw()}
 const cur=G.reg&&G.reg.r,ld=ldOf(),m=G.mt,e=G.eco||{gini:0,avg:1},ad=G.ag.filter(okP),fl=G.fe&&G.fe.length?ad.filter(a=>a.cr!=null).length/Math.max(1,ad.length):0;let r;
 if(!ld||!ld.alive)r='anarquia';
 else if((art('vitalicio')&&G.gov.coup)||((art('vitalicio')||G.gov.coup||(G.gov.emerg>G.day&&G.day-(G.gov.emS||G.day)>25))&&(m.lib<(cur=='tirania'?60:50)||m.medo>(cur=='tirania'?30:40))))r='tirania';
 else if((m.lib<(cur=='tirania'?48:40)&&m.medo>(cur=='tirania'?38:45))||m.lib<(cur=='tirania'?35:28))r='tirania';
 else if(art('fe_oficial')&&ld.cr!=null&&fl>.55)r='teocracia';
 else if(cur=='oligarquia'?e.gini>.33&&(ld.w||0)>=(e.avg||1)*1.3:e.gini>.4&&(ld.w||0)>=(e.avg||1)*2&&(e.top||0)>.5)r='oligarquia';
 else if((art('partilha')||(art('imposto30')&&art('heranca_comum')))&&e.gini<(cur=='comuna'?.3:.24))r='comuna';
 else r='democracia';
 G.reg=G.reg||{r:null,c:null,n:0,hist:[]};if(r===G.reg.r){G.reg.c=null;return}
 if(G.reg.c===r)G.reg.n++;else{G.reg.c=r;G.reg.n=1}
 if(G.reg.n>=(G.reg.r?8:1)){const o=G.reg.r,t=REG[r];G.reg.r=r;G.reg.c=null;G.reg.hist.push({d:G.day,r,ld:ld?ld.name:'—'});if(G.reg.hist.length>30)G.reg.hist.shift();
  if(o){cnt('regimes');L(t[0]+' '+townName()+' virou uma '+t[1].toLowerCase()+(ld&&ld.alive?' sob '+ld.name:'')+': '+t[2]+'.');marco(t[0]+' '+t[1]+(ld&&ld.alive?' ('+ld.name+')':''));if(['tirania','teocracia','oligarquia'].includes(o)&&!['tirania','teocracia','oligarquia'].includes(r))reveal()}
  else marco(t[0]+' Primeiro regime: '+t[1])}}
/* ---------- poder: ambição, lealdade da polícia, emergência, golpes, fraudes, boatos e revoluções */
const ambi=a=>{if(a.amb0==null)a.amb0=rnd(-15,15);return a.mr.g*.55+a.mr.v*.35-a.mr.b*.4+a.amb0+(a.tp=='manipulador'?25:a.tp=='ladrao'?8:a.tp=='pacificador'?-20:0)+20};
const polLoy=who=>{if(!who)return 0;const ps=G.ag.filter(p=>p.alive&&p.job=='policial'&&!(p.jail>0)&&p!==who);if(!ps.length)return 0;const d=G.law&&G.law.del!=null?byId(G.law.del):null;return ps.reduce((s,p)=>s+relOf(p,who),0)/ps.length+(G.polPaid&&who.id===G.leader?15:0)+(d&&d.alive&&relOf(d,who)>30?10:0)};
function coupTake(ch,ld){cnt('golpes');const st=styleOf(ch);G.leader=ch.id;G.gov={leader:ch.id,style:st,since:G.day,next:G.day+60,low:0,ap:0,coup:1,emerg:G.day+60,emS:G.day,terms:1,hist:((G.gov&&G.gov.hist)||[]).concat({d:G.day,n:ch.name,s:st,v:0,t:0,why:'golpe'}).slice(-12)};
 offL('⚔ '+ch.name+' tomou o poder de '+ld.name+' à força, com apoio de '+(polLoy(ch)>0?'policiais':'aliados')+'.','📢 '+ch.name+' assumiu o governo para salvar a ilha da desordem de '+ld.name+'.',1);marco('⚔ Golpe: '+ch.name+' derrubou '+ld.name);legend(ch,'golpista','tomou o poder de '+ld.name+' à força');
 if(art('pena_morte')&&R()<(ch.mr.v>60?.5:.15)){cnt('execucoes');die(ld,'executado(a) após o golpe')}else if(hasCiv('cadeia')&&R()<.4){ld.jail=20;cnt('prisoes')}else exile(ld);
 if(G.law){G.law.judge=null;nameJudge();if(hasCiv('cadeia')){G.law.del=null;nameDel()}}}
function revolution(ld){const ad=G.ag.filter(okP),m=MT(),av=avgW(),rb=ad.filter(a=>a!==ld&&disc(a,m,ld,av)>=42&&relOf(a,ld)<15),ly=ad.filter(a=>a===ld||(a.job=='policial'&&relOf(a,ld)>-10)||relOf(a,ld)>35);cnt('revoltas');
 const ratio=rb.length/Math.max(1,ly.length+(art('milicia')?3:0));if(rb.length>=3&&ratio>.8&&ratio<=1.6&&R()<.6){cnt('guerras');const dead=pickN(rb.concat(ly.filter(a=>a!==ld)),Math.max(2,Math.round((rb.length+ly.length)*rnd(.08,.22))));dead.forEach(a=>die(a,'morto(a) na guerra civil'));G.ag.forEach(a=>{if(a.alive)a.mo=cl(a.mo-20)});G.crop=Math.floor(G.crop*.6);G.pres=Math.floor((G.pres||0)*.7);
  L('⚔ Guerra civil! Rebeldes e leais a '+ld.name+' lutaram nas ruas: '+dead.length+' mortos.');marco('⚔ Guerra civil ('+dead.length+' mortos)');if(R()<.5&&ld.alive){if(R()<.5)die(ld,'morto(a) na guerra civil');else exile(ld)}else if(ld.alive)return}
 if(rb.length>=3&&(ratio>1.6||!ld.alive)){const chief=rb.slice().sort((x,y)=>(y.rp+ambi(y)*.5)-(x.rp+ambi(x)*.5))[0],viol=rb.reduce((s,a)=>s+a.mr.v,0)/rb.length;cnt('revolucoes');
  L('🔥 Revolução! '+chief.name+' liderou '+rb.length+' moradores contra '+ld.name+'.');marco('🔥 Revolução: '+chief.name+' derrubou '+ld.name);legend(chief,chief.sex=='f'?'revolucionária':'revolucionário','derrubou '+ld.name);
  if(ld.alive){if(viol>50&&R()<.6){cnt('execucoes');die(ld,'morto(a) pela revolução')}else exile(ld)}
  ly.filter(a=>a!==ld&&a.alive&&a.job=='policial').forEach(a=>{a.job=null;a.mo=cl(a.mo-15)});reveal();
  G.leader=chief.id;const st=styleOf(chief);G.gov={leader:chief.id,style:st,since:G.day,next:G.day+30,low:0,ap:0,terms:1,hist:((G.gov&&G.gov.hist)||[]).concat({d:G.day,n:chief.name,s:st,v:rb.length,t:ad.length,why:'revolução'}).slice(-12)};
  mkCult();['partilha','fala_livre','revogacao','limite_reeleicao','imposto30','heranca_comum'].forEach(k=>G.cult[k]=(G.cult[k]||0)+.25);['vitalicio','censura','emergencia','posse'].forEach(k=>G.cult[k]=(G.cult[k]||0)-.25);
  const oh=G.law.hist;G.law=null;constitution();if(G.law){G.law.hist=oh.concat(G.law.hist).slice(-60);G.law.gs=1}if(G.reg)G.reg.c=null}
 else{L('🔥 Uma revolta contra '+ld.name+' foi esmagada.');marco('🔥 Revolta esmagada por '+ld.name);rb.slice(0,3).forEach(a=>{if(art('pena_morte')&&R()<.3){cnt('execucoes');die(a,'executado(a) após a revolta')}else if(hasCiv('cadeia')){a.jail=15;cnt('prisoes')}else exile(a)});ad.forEach(a=>a.mo=cl(a.mo-5))}}
function powerDay(){if(!G.law||!G.gov)return;const ld=ldOf(),ad=G.ag.filter(okP);if(ad.length<6)return;const m=MT();
 if(ld&&ld.alive&&ld.jail>0){L('⛓ O líder '+ld.name+' está preso; a comunidade escolhe outro.');election('prisão do líder',ld.id);return}
 if(!okP(ld))return;const A=ambi(ld),cr=crisisF(),inP=G.day-(G.gov.since||G.day);
 if(!art('vitalicio')&&G.gov.next-G.day>70&&!(G.gov.emerg>G.day))G.gov.next=G.day+10;
 if(!(G.gov.emerg>G.day)&&cr>=.4&&A>55&&R()<.08){if(art('emergencia')){G.gov.emerg=G.day+30;G.gov.emS=G.day;G.gov.next=Math.max(G.gov.next,G.gov.emerg);L('⚠ '+ld.name+' declarou estado de emergência: as eleições ficam suspensas por 30 dias.');marco('⚠ Estado de emergência ('+ld.name+')')}
  else if(A>68&&polLoy(ld)>10&&R()<.4){G.gov.emerg=G.day+40;G.gov.emS=G.day;G.gov.next=Math.max(G.gov.next,G.gov.emerg);G.gov.coup=1;cnt('golpes');offL('⛓ '+ld.name+' adiou as eleições sem nenhuma lei que permitisse: um golpe silencioso.','📢 '+ld.name+' anunciou que as eleições esperam a crise passar, pela segurança de todos.',1);marco('⛓ '+ld.name+' adiou as eleições')}}
 if(G.gov.emerg>G.day&&art('emergencia')&&!G.gov.coup&&cr<.15&&G.day-(G.gov.emS||0)>10){G.gov.emerg=G.day;L('✔ A crise passou e '+ld.name+' encerrou o estado de emergência.')}
 if(inP>=40&&A>62&&R()<.05){const id=['vitalicio','censura','emergencia','casamento'].find(i=>!art(i)&&artOK(ARTS.find(x=>x[0]==i)));if(id)forceAmend(id,ld)}
 const crit=ad.filter(a=>a!==ld&&a.mo<40&&relOf(a,ld)<0);if(crit.length&&R()<.15){const a=pick(crit);if(art('censura')&&R()<detect(a)*.6)crime(a,ld,'boato');else{pickN(ad.filter(o=>o!==ld&&o!==a),4).forEach(o=>relAdd(o,ld,-3));if(G.day-(G.rumD||-99)>=12){G.rumD=G.day;L('🗣 Boatos contra '+ld.name+' correm pela ilha'+(art('fala_livre')?' e todos comentam abertamente.':'.'))}}}
 if(propag()&&R()<.08){const fpc=food0()/Math.max(1,alv());ad.forEach(o=>{if(o!==ld&&R()<.5)relAdd(o,ld,1.5)});if(fpc<5||m.fel<55)offL('',pick(['📢 O governo anuncia: graças a '+ld.name+', nunca se viveu tão bem na ilha.','📢 Segundo '+ld.name+', a fome é invenção de traidores.','📢 O líder '+ld.name+' trabalha dia e noite pelo povo.']),1);const o=(G.off||[])[(G.off||[]).length-1];if(o&&o.d==G.day&&!o.r)o.r='Na verdade: '+(fpc<5?'havia só '+fpc.toFixed(1)+' de comida por pessoa':'a satisfação do povo estava em '+m.fel+' de 100')+'.'}
 if(((G.gov.ap||0)<-6||(m.desc||0)>=.3||(G.reg&&G.reg.r=='tirania'))&&R()<.04){const ch=ad.filter(a=>a!==ld&&ambi(a)>70&&a.rp>40).sort((x,y)=>ambi(y)+y.rp-ambi(x)-x.rp)[0];
  if(ch){const sup=polLoy(ch)+friends(ch).filter(okP).length*4,def=polLoy(ld)+friends(ld).filter(okP).length*4+(art('milicia')?10:0);
   if(sup+rnd(-20,20)>def)coupTake(ch,ld);else{cnt('golpes_falhos');L('⚔ '+ch.name+' tentou tomar o poder de '+ld.name+' e fracassou.');marco('⚔ Golpe fracassado de '+ch.name);crime(ch,ld,'traição')}return}}
 const bad=G.reg&&['tirania','oligarquia','teocracia'].includes(G.reg.r);G.rev=bad&&(m.desc||0)>=.28?(G.rev||0)+1+((m.desc||0)>=.45?1:0):Math.max(0,(G.rev||0)-1);
 if(G.rev>=12&&R()<.12){G.rev=0;revolution(ld);return}
 if(art('saida'))for(const a of ad)if(a!==ld&&a.alive&&disc(a,m,ld)>=60&&R()<.012){gone(a,'partiu da ilha num barco','partidas');L('⛵ '+a.name+' cansou da vida em '+townName()+' e partiu num barco.')}}
/* ---------- crenças e tradições */
const FES=[['Culto do Mar','🌊','do'],['Filhos da Grande Árvore','🌳','dos'],['Guardiões do Fogo','🔥','dos'],['Povo do Sol Nascente','🌅','do'],['Irmandade da Lua','🌙','da'],['Seguidores da Estrela Guia','⭐','dos'],['Voz da Tempestade','🌩','da']],
 deF=f=>{if(!f)return'';const x=FES.find(e=>e[0]==f.n);return x?x[2]+' '+f.n:f.n=='Os da Estrela Guia'?'dos Seguidores da Estrela Guia':'de "'+f.n+'"'},
 TEN={partilha:'Quem tem mais deve dar a quem tem menos.',trabalho:'O trabalho é a oração de cada dia.',pureza:'Estrangeiros trazem desgraça à ilha.',obediencia:'O líder é escolhido pelos espíritos.',paz:'Ninguém deve derramar sangue.',mortos:'Os mortos vivem enquanto forem lembrados.'};
function foundFaith(a){if(!a||(G.fe||[]).length>=2)return;G.fe=G.fe||[];const used=G.fe.map(f=>f.n),f=pick(FES.filter(x=>!used.includes(x[0])));if(!f)return;
 const uk=G.fe.map(f=>f.k),pk=l=>{const r=l.filter(x=>!uk.includes(x));return pick(r.length?r:Object.keys(TEN).filter(x=>!uk.includes(x)))},k=a.mr.v>60?pk(['pureza','obediencia']):a.mr.b>65?pk(['partilha','paz','mortos']):pk(Object.keys(TEN)),fe={n:f[0],e:f[1],k,by:a.name,d:G.day,fd:G.day%60};G.fe.push(fe);a.cr=G.fe.length-1;a.rp=cl(a.rp+10);
 G.ag.filter(o=>o.alive&&!o.kid&&o!==a&&o.cr==null&&relOf(o,a)>20&&R()<.5).forEach(o=>o.cr=a.cr);cnt('fes');L(f[1]+' '+a.name+' fundou a fé "'+f[0]+'": '+TEN[k]);marco(f[1]+' Nasce a fé "'+f[0]+'" ('+a.name+')')}
function faithDay(){const ad=G.ag.filter(okP);if(ad.length<6||(G.stage||0)<1)return;G.fe=G.fe||[];
 if(G.fe.length<2&&R()<(G.feSeed&&G.day-G.feSeed<10?.08:.002)*(G.fe.length?.4:1)){const sb=G.feSeedBy!=null?byId(G.feSeedBy):null,c=okP(sb)&&sb.cr==null?sb:ad.filter(a=>a.cr==null).sort((x,y)=>(y.rp+((y.sk||{}).convivio||0)*5+rnd(0,40))-(x.rp+((x.sk||{}).convivio||0)*5+rnd(0,40)))[0];foundFaith(c);G.feSeed=0;G.feSeedBy=null}
 if(!G.fe.length)return;
 for(const a of ad){if(a.cr==null){if(R()<.012*(art('fe_oficial')?2:1)){const fr=friends(a).filter(o=>o.cr!=null&&okP(o));if(fr.length)a.cr=pick(fr).cr}}else if(R()<.003*(art('fe_oficial')?.3:1))a.cr=null}
 for(const k of G.ag)if(k.alive&&k.kid&&k.cr==null){const p=(k.pa||[]).map(byId).find(p=>p&&p.cr!=null);if(p)k.cr=p.cr}
 const l=ldOf();for(const a of ad){const f=a.cr!=null?G.fe[a.cr]:null;if(!f)continue;if(f.k=='paz')a.mr.v=Math.max(0,a.mr.v-.03);else if(f.k=='obediencia'&&l&&l!==a)relAdd(a,l,.4);else if(f.k=='mortos'&&G.day-(G.lastDeath||-99)<3)a.mo=cl(a.mo+.5)}
 if(art('fe_oficial'))for(const a of ad)a.mo=cl(a.mo+(a.cr!=null?.3:-.5));
 for(let i=0;i<G.fe.length;i++){const f=G.fe[i];if(G.day%60!=f.fd||G.day-f.d<30)continue;const n=ad.filter(a=>a.cr===i).length;if(n<2)continue;G.ag.forEach(a=>{if(a.alive)a.mo=cl(a.mo+(a.cr===i?12:3))});L(f.e+' Festa tradicional '+deF(f)+': '+n+' fiéis celebram.')}
 if(G.fe.length==2){const c0=ad.filter(a=>a.cr===0),c1=ad.filter(a=>a.cr===1);if(c0.length>=4&&c1.length>=4&&R()<.1){const x=pick(c0),y=pick(c1);relAdd(x,y,-12,true);if(R()<.15)L('⚔ Fiéis '+deF(G.fe[0])+' e '+deF(G.fe[1])+' discutiram sobre o que é sagrado.')}}}
/* ---------- ameaças de fora: piratas atraídos pela riqueza e barcos de refugiados */
function pirates(){const ad=G.ag.filter(okP),st=G.stage||0;G.pirD=G.day;G.pirB=0;cnt('piratas');
 const def=allyN()*12+(hasCiv('muralha')?25:0)+((G.law&&G.law.pol)||0)*6+ad.filter(a=>a.mr.v>50).length*(art('milicia')?3:1.2)+ad.length*(art('milicia')?.6:.15),atk=rnd(12,55)*(1+st*.35);
 if(def>=atk){const h=ad.slice().sort((x,y)=>y.mr.v-x.mr.v)[0];if(h){h.rp=cl(h.rp+15);if(G.day-(G.pirL||-999)>=250){G.pirL=G.day;legend(h,h.sex=='f'?'heroína':'herói','liderou a defesa contra os piratas')}G.ag.forEach(o=>{if(o.alive&&o!==h)relAdd(o,h,5)})}L('🏴 Piratas atacaram '+townName()+' e foram repelidos!'+(h?' '+h.name+' liderou a defesa.':''));marco('🏴 Piratas repelidos'+(h?' ('+h.name+')':''));return true}
 const lt=Math.round((G.tes||0)*.6);G.tes=(G.tes||0)-lt;G.crop=Math.floor(G.crop*.6);G.pres=Math.floor((G.pres||0)*.7);G.iron=Math.floor((G.iron||0)*.6);
 const v=pickN(ad.filter(a=>a.id!==G.leader),Math.max(0,Math.min(ad.length-3,Math.floor(rnd(0,3.5)))));v.forEach((a,i)=>{if(i%2==0)die(a,'morto(a) por piratas');else gone(a,'levado(a) por piratas','raptos')});G.ag.forEach(a=>{if(a.alive)a.mo=cl(a.mo-10)});
 L('🏴 Piratas saquearam '+townName()+': levaram comida, ferro e '+lt+' do tesouro'+(v.length?'; perdemos '+v.map(a=>a.name).join(', '):'')+'.');marco('🏴 Saque pirata'+(v.length?' ('+v.length+' perdidos)':''));return false}
function refugees(){const ad=G.ag.filter(okP);G.refD=G.day;const n=Math.round(rnd(3,7)),pz=ad.filter(a=>fiel(a,'pureza')).length>ad.length*.4;
 if(art('fechar')||pz){cnt('refugiados_recusados');L('⛵ Um barco com '+n+' refugiados pediu abrigo, mas '+townName()+' os mandou embora.');if(R()<.4)G.pirB=1;return 0}
 if(!art('acolhimento')&&ad.filter(a=>a.mr.b>45).length<ad.length/2){cnt('refugiados_recusados');L('⛵ Um barco com '+n+' refugiados pediu abrigo; a assembleia votou não.');return 0}
 for(let i=0;i<n;i++){const a=newcomer({});a.w=rnd(0,2);if(R()<.25)sick(a,'gripe')}cnt('refugiados',n);L('⛵ '+n+' refugiados de uma ilha em guerra foram acolhidos em '+townName()+'.');marco('⛵ Chegaram '+n+' refugiados');return n}
function threatDay(){const ad=G.ag.filter(okP);if(ad.length<5)return;const st=G.stage||0,rc=wq().reach||1;
 if(st>=2&&G.day-(G.pirD||-99)>45&&season()!=3&&R()<.009*rc*(1+(G.tes||0)/300)*(G.pirB?2:1))pirates();
 if(st>=1&&G.day-(G.refD||-99)>40&&season()!=3&&R()<.004*rc&&alv()<popCap())refugees()}
/* ---------- livro: aba do poder */
function bkPoder(){const m=G.mt,r=G.reg&&G.reg.r?REG[G.reg.r]:null,e=G.eco||{},ld=ldOf(),bar=(l,v,c)=>'<div>'+l+' <b>'+v+'</b>'+mb(v,c)+'</div>';
 let h='<div class=pc>'+(r?r[0]+' <b>'+r[1]+'</b> — '+r[2]:'Ainda sem regime: '+(G.law?'a comunidade está se organizando.':'a constituição ainda não foi votada.'))+(ld&&ld.alive?'<br>👑 '+esc(ld.name)+' governa há '+(G.day-(G.gov.since||G.day))+' dias'+(art('vitalicio')?' (vitalício)':'')+(G.gov.coup?' · chegou ao poder ou ficou nele à força':'')+(G.gov.emerg>G.day?' · ⚠ emergência até o dia '+G.gov.emerg:''):'')+'</div>';
 if(m)h+='<h4>📊 Como vive o povo</h4><div class=g2>'+bar('⚖ Igualdade',m.ig,'#6bbf59')+bar('🕊 Liberdade',m.lib,'#4aa8e0')+bar('😨 Medo',m.medo,'#c0504d')+bar('😊 Satisfação',m.fel,'#e0b84a')+'</div><div class=pt>'+Math.round((m.desc||0)*100)+'% dos adultos estão revoltados com a vida na ilha.'+((G.rev||0)>=6?' ⚠ Fala-se em revolução.':'')+'</div>';
 const fam={};G.ag.filter(a=>a.alive).forEach(a=>fam[a.fam]=(fam[a.fam]||0)+(a.w||0));const fr=Object.entries(fam).sort((x,y)=>y[1]-x[1]);
 h+='<h4>💰 Riqueza</h4><div class=pc>Tesouro comum: <b>'+Math.round(G.tes||0)+'</b> · imposto: <b>'+(art('imposto30')?'30%':art('imposto10')?'10%':'nenhum')+'</b>'+(e.gini!=null?'<br>Os 20% mais ricos têm <b>'+Math.round((e.top||0)*100)+'%</b> dos bens · <b>'+(e.poor||0)+'</b> na pobreza':'')+(G.polPaid===0?'<br>⚠ O tesouro não consegue pagar a polícia.':'')+'</div>'+(fr.length?'<div class=pt>Famílias mais ricas: '+fr.slice(0,5).map(x=>esc(x[0])+' ('+Math.round(x[1])+')').join(' · ')+'</div>':'');
 if(G.fe&&G.fe.length)h+='<h4>🛐 Crenças</h4>'+G.fe.map((f,i)=>'<div class=pc>'+f.e+' <b>'+esc(f.n)+'</b> · '+G.ag.filter(a=>a.alive&&a.cr===i).length+' fiéis<br><small>fundada por '+esc(f.by)+' no dia '+f.d+' · '+esc(TEN[f.k])+'</small></div>').join('');
 const rh=(G.reg&&G.reg.hist)||[],c=G.cnt||{};if(rh.length)h+='<h4>🏛 Regimes</h4>'+rh.slice().reverse().map(x=>'<div class=pt><b>Dia '+x.d+'</b> — '+REG[x.r][0]+' '+REG[x.r][1]+' ('+esc(x.ld)+')</div>').join('');
 h+='<div class=pt>⚔ golpes '+(c.golpes||0)+' · fracassados '+(c.golpes_falhos||0)+' · 🔥 revoluções '+(c.revolucoes||0)+' · 🗳 fraudes '+(c.fraudes||0)+' · 🏴 piratas '+(c.piratas||0)+' · ⛵ refugiados '+(c.refugiados||0)+' · ⚔ guerras civis '+(c.guerras||0)+' · partidas '+(c.partidas||0)+'</div>';
 const of=(G.off||[]).slice().reverse();h+='<h4>📢 Versão oficial × 👁 o que aconteceu</h4>'+(of.length?of.slice(0,25).map(x=>'<div class=pc><b>Dia '+x.d+'</b> '+(x.rv?'<small>(verdade revelada no dia '+x.rv+')</small>':'<small>(o povo só conhece a versão oficial)</small>')+'<br>📢 '+esc(String(x.o).replace(/^📢 /,''))+'<br>👁 '+esc(x.r||'')+'</div>').join(''):'<div class=pt>Até agora o governo não escondeu nada do povo.</div>');
 return h}
/* história: estágios do assentamento [nome, limite de moradores, limite de casas], requisitos, marcos, comércio, epidemias e incêndios */
const STG=[['Acampamento',12,4],['Aldeia',30,9],['Vila',60,14],['Cidade',100,18]],SCL=[1,1.15,1.45,1.75],lvN=l=>ST('hut').filter(h=>(h.lv||1)>=l).length;
const STREQ=[null,
 [['8 moradores',()=>alv()>=8],['3 casas',()=>ST('hut').length>=3],['3 lavouras',()=>ST('farm').length>=3],['celeiro',()=>hasCiv('celeiro')]],
 [['26 moradores',()=>alv()>=26],['7 casas',()=>ST('hut').length>=7],['salão do conselho',()=>hasCiv('salao')],['escola',()=>hasCiv('escola')],['Carpintaria',()=>tec('carpintaria')],['um líder eleito',()=>G.leader!=null]],
 [['52 moradores',()=>alv()>=52],['10 casas, metade de madeira ou pedra',()=>ST('hut').length>=10&&lvN(2)>=ST('hut').length/2],['Metalurgia',()=>tec('metalurgia')],['oficina',()=>hasCiv('oficina')],['enfermaria',()=>hasCiv('enfermaria')],['muralha',()=>hasCiv('muralha')],['mercado',()=>hasCiv('mercado')]]];
const cnt=(k,v=1)=>{G.cnt=G.cnt||{};G.cnt[k]=(G.cnt[k]||0)+v},marco=t=>{(G.marcos=G.marcos||[]).push({d:G.day,t});if(G.marcos.length>80)G.marcos.shift()},townName=()=>G.town||'o acampamento';
const coast=k=>{const an=1.571+(k?1.15:-.35),r=rr(an)*.9;return{x:CX+Math.cos(an)*RX*r,y:CY+Math.sin(an)*RY*r}};
function nameTown(){const l=G.leader!=null?byId(G.leader):null,f=(l||G.ag.find(a=>a.alive)||{}).fam||'Mar';G.town=pick(['Porto','Abrigo','Recanto','Pouso','Enseada','Refúgio'])+' '+f;if(SAMPLE)nameAI()}
async function nameAI(){try{const r=await SAMPLE('Náufragos numa ilha acabam de fundar uma aldeia. Fundadores: '+G.ag.filter(a=>a.alive&&!a.kid).slice(0,6).map(a=>a.name+' '+a.fam).join(', ')+'. Dê um nome curto e bonito para a aldeia (1 a 3 palavras, em português). Responda SOMENTE JSON: {"nome":"..."}',{modelTier:'quick',cache:false}),n=String(JSON.parse(r.text.match(/\{[\s\S]*\}/)[0]).nome||'').replace(/[<>]/g,'').slice(0,28).trim();if(n&&n!=G.town){G.town=n;L('📯 A aldeia passa a se chamar '+n+'.')}}catch(e){}}
function checkStage(silent){G.stage=G.stage||0;while(G.stage<3&&STREQ[G.stage+1].every(r=>r[1]())){G.stage++;GRs=-1;if(!G.town)nameTown();if(silent)continue;const n=STG[G.stage][0];
  L('🏰 '+(G.stage==1?'Nasce a aldeia de '+G.town:G.town+' cresceu e agora é uma '+n.toLowerCase())+' (dia '+G.day+', '+alv()+' moradores).');marco('🏰 '+n+' de '+G.town+' ('+alv()+' moradores)');G.ag.forEach(a=>{if(a.alive)a.mo=cl(a.mo+10)});rem(G.town+' agora é uma '+n.toLowerCase())}}
function trade(){const n=alv(),sp=Math.max(0,(G.pres||0)-n*10),sc=Math.max(0,G.crop-n*4),give=Math.min(60,Math.floor(sp+sc));if(give<8){L('⛵ Um navio mercante passou, mas não havia excedente para trocar.');return}
 const p=Math.min(give,Math.floor(sp));G.pres-=p;G.crop-=give-p;let v=give;const got=[],buy=(k,lab,need,rate)=>{const q=Math.max(0,Math.min(need,Math.floor(v/rate)));if(q>0){G[k]=(G[k]||0)+q;v-=q*rate;got.push(q+' '+lab)}};
 buy('iron','de ferro',6-G.iron,4);buy('stone','de pedra',40-(G.stone||0),2);buy('hide','peles',4-G.hide,3);buy('seeds','sementes',10-G.seeds,1);buy('wood','de madeira',v,1);
 G.know=(G.know||0)+15;cnt('navios');L('⛵ Um navio mercante trocou '+give+' de comida por '+got.join(', ')+' e trouxe notícias (+15 de conhecimento).')}
function hazards(){const al=G.ag.filter(a=>a.alive),n=al.length,s=season(),enf=hasCiv('enfermaria'),po=hasCiv('poco');
 if(n>=8){ /* doenças chegam e passam para quem vive perto; vilas e cidades são mais densas; enfermaria e poço seguram */
  if(s==3&&R()<.02*n/10){const v=pick(al);if(v.sick<=0)sick(v,'gripe')}
  if(s==1&&!po&&R()<.02*n/10){const v=pick(al);if(v.sick<=0)sick(v,'água ruim')}
  for(const a of al.filter(x=>x.sick>0&&(x.dz=='gripe'||x.dz=='disenteria'))){const nb=al.filter(o=>o!==a&&o.sick<=0&&dist(o,a)<90);for(let i=0;i<2&&nb.length;i++)if(R()<.1*(G.stage>=2?1.5:1)*(enf?.5:1)*(a.dz=='disenteria'&&po?.3:1))sick(pick(nb),a.dz=='gripe'?'gripe':'água ruim')}
  const sk=al.filter(a=>a.sick>0).length;if(sk>=Math.max(6,n*.2)&&!G.epi){G.epi=1;cnt('epidemias');L('🦠 Uma epidemia se espalha: '+sk+' doentes.'+(enf?'':' Falta uma enfermaria.'));if(G.day-(G.epiD||-99)>=30){G.epiD=G.day;marco('🦠 epidemia ('+sk+' doentes)')}}else if(sk<n*.05)G.epi=0;
  if(G.epi)for(const a of al)if(a.sick>0&&a.alive){a.hp-=enf?3:6;a.cause=a.dz;if(a.hp<=0)die(a,a.dz+' na epidemia')}}
 /* incêndios: nas ondas de calor, cabanas e casas de madeira pegam fogo; pedra não queima */
 if(G.tv>7&&R()<.25){const hs=ST('hut').filter(h=>(h.lv||1)<3);if(hs.length){cnt('incendios');const h=pick(hs),l=h.lv||1;h.hp-=(l==1?70:40)*(po?.5:1);if(h.hp<=0){G.st=G.st.filter(x=>x!==h);L('🔥 Um incêndio destruiu uma '+(l==1?'cabana':'casa de madeira')+' na onda de calor.')}else L('🔥 Uma casa pegou fogo na onda de calor'+(po?', mas a água do poço salvou a estrutura.':'.'))}}
 /* navio mercante: a cada 8 a 13 dias, fora do inverno, se houver mercado */
 if(hasCiv('mercado')&&!G.ship&&s!=3&&G.day>=(G.shipAt||0)){G.ship={x:CX+rnd(-60,60),y:H0+80,ph:0,t:0};G.shipAt=G.day+Math.round(rnd(8,13))}}
function drawTown(){const st=G.stage||0;if(!st)return;const cx=CX+15,cy=CY+35,eng=tec('engenharia'),path=()=>{ctx.beginPath();for(const o of G.st)if(o.k=='hut'||o.k=='civ'){ctx.moveTo(o.x,o.y+8);ctx.quadraticCurveTo((o.x+cx)/2+(o.y-cy)*.12,(o.y+cy)/2-(o.x-cx)*.12,cx,cy)}ctx.stroke()};
 roads(path,eng);
 if(hasCiv('muralha')){const R0=140*SCL[st]+26,stn=st>=3;for(let i=0;i<72;i++){const an=i/72*6.283;if(Math.abs(an-1.571)<.16)continue;const px=cx+Math.cos(an)*R0,py=cy+Math.sin(an)*R0*.92;if(landN(px,py)>.9)continue;ctx.fillStyle=stn?'#8c8f8a':'#6b4a2a';ctx.fillRect(px-3,py-12,6,13);ctx.fillStyle=stn?'#b9bcb4':'#8a6238';ctx.fillRect(px-3,py-12,6,3)}}}
/* sociedade: relações individuais (-100 a 100), casais e famílias, governo eleito, educação e ofícios */
const SOBR=['Rocha','Silva','Mar','Costa','Flores','Campos','Ribeiro','Pedra','Vento','Lima','Sol','Nobre','Serra','Prado','Ramos','Luz'],NOMF=['Luz','Sol','Noa','Iris','Lia','Bia','Ana','Mel','Nina','Cora','Elis','Lua','Maia','Cida','Eva','Fabi','Hana','Jade','Lara','Malu','Olga','Rita','Tati','Vera','Yara','Alba','Clara','Dora','Flor','Gaia','Inês','Kira','Maya','Opal','Sara','Wanda'],NOMM=['Davi','Leo','Teo','Ravi','Caio','Gui','Raul','Ian','Beni','Otto','Tales','Ari','Beto','Dino','Gil','Ivo','Kai','Nico','Paco','Quim','Saulo','Uri','Zico','Bruno','Enzo','Hugo','Jonas','Luca','Nuno','Pablo','Rui','Tom','Vitor','Zeca'];
const STY={justo:['⚖','justo','+1 de humor por dia para todos'],ambicioso:['📈','ambicioso','todos trabalham 8% mais rápido, mas o humor cai um pouco'],severo:['🛡','severo','roubos são descobertos com mais facilidade, mas o humor cai um pouco'],sabio:['📚','sábio','+25% de conhecimento por dia']};
const byId=id=>G.ag.find(o=>o.id==id),relOf=(a,b)=>(a.rel&&a.rel[b.id])||0;
function relAdd(a,b,v,mutual){if(!a||!b||a===b)return;a.rel=a.rel||{};a.rel[b.id]=cl((a.rel[b.id]||0)+v,-100,100);if(mutual)relAdd(b,a,v)}
const kin=(a,b)=>!!((a.pa&&a.pa.includes(b.id))||(b.pa&&b.pa.includes(a.id))||(a.pa&&b.pa&&a.pa.some(x=>x!=null&&b.pa.includes(x))));
const spouse=a=>{const s=a.sp!=null?byId(a.sp):null;return s&&s.alive?s:null},kidsOf=a=>G.ag.filter(o=>o.pa&&o.pa.includes(a.id));
const friends=a=>G.ag.filter(o=>o.alive&&o!==a&&relOf(a,o)>=40).sort((p,q)=>relOf(a,q)-relOf(a,p)),rivals=a=>G.ag.filter(o=>o.alive&&o!==a&&relOf(a,o)<=-30).sort((p,q)=>relOf(a,p)-relOf(a,q));
const relLabel=(a,b)=>a.sp==b.id?'casal':kin(a,b)?'parentes':relOf(a,b)>=40?'amigos':relOf(a,b)<=-30?'rivais':'conhecidos';
const remTo=(a,t)=>{if(a&&a.alive&&!a.kid)a.mem=(a.mem||[]).concat('D'+G.day+': '+t).slice(-8)};
const freeName=sex=>{const l=sex=='f'?NOMF:NOMM,u=new Set(G.ag.filter(a=>a.alive).map(a=>a.name)),f=l.filter(n=>!u.has(n));if(f.length)return pick(f);for(let i=0;i<30;i++){const n=pick(l)+' '+pick(SOBR);if(!u.has(n))return n}return pick(l)+' '+G.id};
const styleOf=a=>{const m=a.mr,s={justo:m.b,ambicioso:m.g,severo:m.v,sabio:15+((a.sk||{}).convivio||0)*4+(a.tr=='curioso'?15:0)};return Object.keys(s).sort((x,y)=>s[y]-s[x])[0]};
function marry(a,b){for(const o of G.ag)if(o.alive&&o!==a&&o!==b&&!o.kid&&o.sp==null&&(o.cand0==a.id||o.cand0==b.id)&&o.bond>=30){const t=o.cand0==a.id?b:a;relAdd(o,t,-25);o.mo=cl(o.mo-10);remTo(o,'perdi '+(o.cand0==a.id?a.name:b.name)+' para '+t.name)}a.sp=b.id;b.sp=a.id;a.cand=b.cand=null;relAdd(a,b,40,true);const h=a.rp>=b.rp?a:b,o=h===a?b:a;o.fam=h.fam;[a,b].forEach(x=>x.mo=cl(x.mo+15));remTo(a,'formei um casal com '+b.name);remTo(b,'formei um casal com '+a.name);cnt('casais');L('💍 '+a.name+' e '+b.name+' formaram um casal: família '+h.fam+'.')}
function grow(a){a.kid=false;{const lg=ancLeg(a);if(lg){a.her=lg.name;a.rp=cl((a.rp||50)+(BADL.includes(lg.lg)?-8:12));L('🌟 '+a.name+', descendente de '+lg.name+' ('+lg.lg+'), cresceu carregando a fama da família.')}}const e=(a.edu||0)/100;for(const p of(a.pa||[]).map(byId))if(p&&p.sk&&a.sk){const t=Object.entries(p.sk).sort((x,y)=>y[1]-x[1])[0];a.sk[t[0]]=Math.min(10,(a.sk[t[0]]||0)+t[1]*.2*(.5+e))}(a.tal||[]).forEach(k=>{if(a.sk)a.sk[k]=Math.min(10,(a.sk[k]||0)+e*1.5)});L(a.name+' virou adulto(a)'+(e>=.6?' com boa formação.':'.'))}
function election(why,skip){if(skip==null&&art('limite_reeleicao')&&G.gov&&(G.gov.terms||1)>=2&&G.leader!=null){skip=G.leader;const o=byId(G.leader);if(o&&o.alive)L('🗳 '+o.name+' cumpriu dois mandatos e não pode concorrer de novo.')}const ad=G.ag.filter(a=>a.alive&&!a.kid);if(ad.length<4){G.leader=null;return}
 const olig=G.reg&&G.reg.r=='oligarquia',sc=a=>(a.her?10:0)+(a.rp||0)+((a.sk||{}).convivio||0)*6+(a.age|0)*.1+friends(a).length*4+(olig?(a.w||0)*.8:0),cands=(ad.some(a=>a.id!==skip&&a.age<130)?ad.filter(a=>a.id!==skip&&a.age<130):ad.filter(a=>a.id!==skip)).sort((p,q)=>sc(q)-sc(p)).slice(0,3),v=cands.map(()=>0);
 for(const e of ad.filter(x=>!(x.jail>0)&&!(x.prova>G.day))){let bi=0,bs=-1e9;cands.forEach((c,i)=>{const s=relOf(e,c)+c.rp*.4+(e===c?60:0)+rnd(0,25)+((c.w||0)>avgW()*2&&c.mr.g>60&&(e.w||0)<1?15:0);if(s>bs){bs=s;bi=i}});v[bi]+=olig&&(e.w||0)>avgW()*1.5?2:1;e.vt=cands[bi].id}
 let wi=v.indexOf(Math.max(...v)),w=cands[wi];const old=G.leader,inc=old!=null?byId(old):null;let fraud=null;if(inc&&okP(inc)&&w!==inc&&why=='fim do mandato'&&ambi(inc)>62&&inc.mr.b<50&&(propag()||(G.gov&&G.gov.coup))&&R()<.55){fraud={real:w.name,rv:v[wi]};let ii=cands.indexOf(inc);if(ii<0){cands.push(inc);v.push(0);ii=cands.length-1}const t=v[ii];v[ii]=v[wi]+1;v[wi]=t;wi=ii;w=inc}
 const st=styleOf(w);G.leader=w.id;G.gov={leader:w.id,terms:old===w.id?((G.gov&&G.gov.terms)||1)+1:1,coup:old===w.id&&G.gov&&G.gov.coup?1:0,style:st,since:old===w.id?G.gov.since:G.day,next:G.day+(art('vitalicio')?99999:art('mandato60')?60:30),low:0,ap:0,hist:((G.gov&&G.gov.hist)||[]).concat({d:G.day,n:w.name,s:st,v:v[wi],t:ad.length,why}).slice(-12)};
 for(const e of ad)if(e.vt!==w.id&&e!==w)relAdd(e,w,-4);cnt('eleicoes');L('🗳 '+(old===w.id?w.name+' foi reeleito(a)':'Eleição: '+w.name+' venceu')+' com '+v[wi]+' de '+ad.length+' votos e governa como líder '+STY[st][1]+'.');rem(w.name+' foi eleito(a) líder');if(G.law&&old!==w.id&&R()<.5){nameJudge();if(hasCiv('cadeia'))nameDel()}if(fraud){cnt('fraudes');(G.off=G.off||[]).push({d:G.day,r:'A eleição foi fraudada: quem venceu de verdade foi '+fraud.real+' ('+fraud.rv+' votos), mas '+w.name+' se declarou vencedor(a).',o:'🗳 '+w.name+' foi reeleito(a) pela vontade do povo.',ld:w.id})}}
function socialDay(){{const dd=G.ag.filter(a=>!a.alive);if(dd.length>120){const keep=new Set();G.ag.forEach(a=>{if(a.alive&&a.pa)a.pa.forEach(i=>keep.add(i))});const drop=new Set(dd.filter(a=>!keep.has(a.id)).slice(0,dd.length-90).map(a=>a.id));if(drop.size)G.ag=G.ag.filter(a=>!drop.has(a.id))}}const al=G.ag.filter(a=>a.alive),ad=al.filter(a=>!a.kid);G.gov=G.gov||{leader:null,style:'justo',since:G.day,next:0,low:0,hist:[]};
 /* relações: esquecimento lento, laço de família garantido, no máximo 14 por pessoa */
 for(const a of al){a.rel=a.rel||{};for(const id in a.rel){const o=byId(+id);if(!o||!o.alive){delete a.rel[id];continue}a.rel[id]=kin(a,o)||a.sp==o.id?Math.max(30,a.rel[id]):a.rel[id]*.985}
  const ks=Object.keys(a.rel);if(ks.length>14)ks.sort((x,y)=>Math.abs(a.rel[y])-Math.abs(a.rel[x])).slice(14).forEach(id=>{const o=byId(+id);if(!(o&&(kin(a,o)||a.sp==o.id)))delete a.rel[id]})}
 /* pares: solteiros se aproximam de quem mais gostam (sem parentes; viúvos guardam luto de 10 dias) */
 const sg=ad.filter(a=>a.sp==null&&G.day-(a.widow==null?-99:a.widow)>=10),prs=[];sg.forEach(a=>a.cand=null);
 for(const a of sg)if(a.sex=='f')for(const b of sg)if(b.sex=='m'&&!kin(a,b))prs.push([relOf(a,b)+relOf(b,a)-Math.abs(a.age-b.age)*.2+(a.cand0==b.id?15:0),a,b]);
 prs.sort((x,y)=>y[0]-x[0]);for(const[,a,b]of prs)if(a.cand==null&&b.cand==null){a.cand=b.id;b.cand=a.id}sg.forEach(a=>a.cand0=a.cand);
 /* atritos do dia a dia: mágoas antigas voltam, colegas de trabalho se desentendem; índole briguenta pesa, bondade acalma */
 for(let i=Math.max(1,Math.round(ad.length/10));i>0&&ad.length>2;i--){const a=pick(ad),old=Object.keys(a.rel).map(id=>byId(+id)).filter(o=>o&&o.alive&&!o.kid&&a.rel[o.id]<-5&&a.sp!=o.id),co=ad.filter(o=>o!==a&&o.job&&o.job==a.job),b=old.length&&R()<.6?pick(old):co.length&&R()<.7?pick(co):pick(ad);
  if(!b||b===a||kin(a,b)||a.sp==b.id)continue;const heat=(a.mr.g+a.mr.v+b.mr.g+b.mr.v)/400,calm=(a.mr.b+b.mr.b)/400;
  if(R()<.2+heat*.7-calm*.35){const why=pick(['da divisão do trabalho','de uma ferramenta que sumiu','de fofoca','do lugar na fogueira','de uma dívida de comida','do barulho à noite','de ciúme','da divisa da lavoura']);relAdd(a,b,-rnd(10,22),true);a.mo=cl(a.mo-4);b.mo=cl(b.mo-4);remTo(a,'discuti com '+b.name+' por causa '+why);remTo(b,'discuti com '+a.name+' por causa '+why);if(R()<.25)L('😠 '+a.name+' e '+b.name+' discutiram por causa '+why+'.')}
  else if(co.includes(b)){relAdd(a,b,3,true)}}
 /* rixas: o par de adultos que mais se detesta; sem mediação, eles brigam */
 G.feud=null;let worst=-40;for(const a of ad)for(const id in a.rel){const o=byId(+id);if(o&&o.alive&&!o.kid){const m=Math.max(a.rel[id],relOf(o,a));if(m<worst){worst=m;G.feud=[a.id,o.id]}}}
 if(G.feud&&R()<.2){const x=byId(G.feud[0]),y=byId(G.feud[1]);x.mo=cl(x.mo-8);y.mo=cl(y.mo-8);relAdd(x,y,-4,true);L('😠 '+x.name+' e '+y.name+' brigaram de novo. Falta alguém para mediar.')}
 /* ofícios: o mais experiente de cada profissão forma o menos experiente */
 for(const j in JOBS){const k=JOBS[j][3],w=ad.filter(a=>a.job==j&&a.sk).sort((p,q)=>(q.sk[k]||0)-(p.sk[k]||0));if(w.length<2)continue;const m=w[0],ap=w[w.length-1];if((m.sk[k]||0)>=4&&(ap.sk[k]||0)<(m.sk[k]||0)-2){ap.sk[k]=Math.min(10,(ap.sk[k]||0)+.25);relAdd(ap,m,2,true)}}
 /* crianças: aprendem com os pais (ou com o adulto mais próximo) e estudam */
 const sch=hasCiv('escola'),mst=ad.some(a=>a.job=='mestre');
 for(const k of al.filter(a=>a.kid)){const ps=(k.pa||[]).map(byId).filter(p=>p&&p.alive),t=ps.length?pick(ps):near(k,ad,o=>dist(o,k)<200);if(t&&k.sk){const e=Object.entries(t.sk||{}).sort((p,q)=>q[1]-p[1])[0];if(e)k.sk[e[0]]=Math.min(10,k.sk[e[0]]+.15)}k.edu=Math.min(100,(k.edu||0)+(art('crianca_trab')?.5:1)*(2+(art('escola')?3:0)+(ps.length?2:0)+(sch?5:0)+(sch&&mst?3:0)))}
 /* governo: eleição a cada 30 dias; a aprovação depende do estilo e da fartura; líder muito reprovado é destituído */
 const ld=G.leader!=null?byId(G.leader):null;
 if(ad.length<4)G.leader=null;
 else if(!ld||!ld.alive||ld.kid)election(ld?'morte do líder':'primeira eleição');
 else if(G.day>=G.gov.next&&!art('vitalicio')&&!(G.gov.emerg>G.day))election('fim do mandato');
 else{const st=G.gov.style,fpc=food0()/al.length,d=({justo:.4,sabio:.2,ambicioso:-.3,severo:-.3}[st]||0)+(fpc>=8?.3:fpc<2?-1:0);let ap=0;for(const a of ad)if(a!==ld){relAdd(a,ld,d+rnd(-.3,.3));ap+=relOf(a,ld)}G.gov.ap=ap/(ad.length-1);
  if(st=='justo')al.forEach(a=>a.mo=Math.min(100,a.mo+1));else if(st!='sabio')al.forEach(a=>a.mo=Math.max(0,a.mo-.5));
  G.gov.low=G.gov.ap<-8?(G.gov.low||0)+1:0;if(G.gov.low>=12&&G.law&&!art('revogacao')&&R()<.25){G.gov.low=0;cnt('revoltas');L('✊ Sem lei para destituir o líder, o povo se revoltou contra '+ld.name+'!');marco('✊ Revolta contra '+ld.name);G.law.trig='revolta';ld.rp=cl(ld.rp-20);election('revolta',ld.id)}else if(G.gov.low>=5&&(!G.law||art('revogacao'))&&!G.gov.coup&&!art('vitalicio')){L('✊ A comunidade destituiu '+ld.name+' da liderança.');ld.rp=cl(ld.rp-10);election('destituição',ld.id)}}
 if(G.leader!=null)al.forEach(a=>a.mo=Math.min(100,a.mo+.5))}
/* ===== MÓDULO 5 · CONVERSAS, CRIMES E JUSTIÇA ===== */
function pickKind(a,b){return a.sp==b.id||(ptn(a)===b&&a.bond>=30)?'romance':relOf(a,b)<=-30||relOf(b,a)<=-30||a.mo<35||b.mo<35?'conflito':'casual'}
function greet(m){const t=G.ag.find(x=>x.alive&&!x.kid&&x!==m&&x.act!='chat'&&!(x.jail>0));if(!t)return;m.act='rest';m.ph=1;m.wk=2;t.act='talk';t.o=m;t.tx=m.x-14;t.ty=m.y;t.wk=.01;t.ph=0;t.fk='primeiro';t.thought='💭 Alguém chegou!';t.tt=clock}
function startConv(a,b,k){if(blk()=='sono'&&k!='primeiro')return;if(a.jail>0||b.jail>0)return;if(speed>=20){const kk=k||pickKind(a,b);relAdd(a,b,kk=='conflito'?-6:6,true);a.mo=cl(a.mo+8);b.mo=cl(b.mo+8);if(ptn(a)===b){a.bond+=10;b.bond+=10}a.act=b.act=0;G.nc=clock+2;return}const _arg32_2=k;{let k=_arg32_2;if(G.conv)return;k=k||a.fk||b.fk||pickKind(a,b);G.conv={a,b,k,lines:[],i:0,t:Infinity};a.act=b.act='chat';a.o=b.o=0;a.fk=b.fk=0;setTimeout(()=>{a.thought=b.thought='💭 …';a.tt=b.tt=clock},0);convAI(a,b,k)}}
function canned(a,b,k){const P=(w,t)=>({w,t}),ob=b.sex=='f'?'a':'o';
 if(k=='primeiro')return[P(0,'Ei! Você é real? Passei dias aqui sem ver ninguém...'),P(1,'Meu barco virou. Eu sou '+b.name+'. E você?'),P(0,'Sou '+a.name+'. Venha, tenho água e fogo na base.'),P(1,'Obrigad'+ob+'. Ficar sem ninguém seria insuportável.')];
 if(k=='conflito')return[P(0,'Você anda guardando comida, não é?'),P(1,'Cada um se vira como pode.'),P(0,'Assim a gente não sobrevive.'),P(1,'Tá bom... vamos conversar direito.')];
 if(k=='romance')return[P(0,'Gosto de ficar por perto de você.'),P(1,'Eu também. A ilha parece menor com você aqui.'),P(0,'E se a gente construísse algo juntos?'),P(1,'Um lar. Eu quero isso.')];
 return[['Como foi o seu dia?','Puxado, mas seguimos de pé.'],['Está com fome?','Um pouco. Depois olho as frutas.'],['O que acha do inverno?','Tenho medo. Precisamos de madeira e comida.'],['Já olhou o mar hoje?','Lindo. Quase dá pra esquecer o perigo.'],['Sonhei com uma casa essa noite.','Vamos fazer dessa ilha uma casa.'],['Você acha que alguém vem nos buscar?','Não sei. Mas não vou esperar de braços cruzados.']].sort(()=>R()-.5).slice(0,2).flatMap(q=>[P(0,q[0]),P(1,q[1])])}
async function convAI(a,b,k){const c=G.conv;let ln=null;
 if(SAMPLE&&(k=='primeiro'||performance.now()-lastConv>25000)){lastConv=performance.now();try{const pd=x=>({nome:x.name,traco:x.tr,bondade:Math.round(x.mr.b),ganancia:Math.round(x.mr.g),violencia:Math.round(x.mr.v),moral:Math.round(x.mo),fome_ok:Math.round(x.hu),doente:x.sick>0?x.dz:false}),
  p='Escreva um diálogo curto e natural, no estilo de The Sims, entre dois náufragos numa ilha. Tipo: '+({primeiro:'primeiro encontro, eles nunca se viram',romance:'conversa romântica',conflito:'discussão tensa mas humana',casual:'conversa casual para se conhecerem'}[k])+'. Pessoa 0: '+JSON.stringify(pd(a))+'. Pessoa 1: '+JSON.stringify(pd(b))+'. Contexto: dia '+G.day+', '+SEAS[season()]+', clima '+G.w+', comida estocada '+(food0())+', relação entre eles: '+relLabel(a,b)+', laço '+Math.round(a.bond)+'. Cada um fala segundo seu traço e índole (ninguém é só bom ou só mau) e pode comentar o que viveu na ilha. 4 a 6 falas alternando, no máximo 70 caracteres cada, em português do Brasil, com humor leve quando couber. Responda SOMENTE JSON: {"falas":[{"w":0,"t":"..."},{"w":1,"t":"..."}]}',
  r=await Promise.race([SAMPLE(p,{modelTier:'quick',cache:false}),new Promise((_,j)=>setTimeout(j,12000))]),j=JSON.parse(r.text.match(/\{[\s\S]*\}/)[0]);ln=(j.falas||[]).filter(x=>x&&x.t).map(x=>({w:x.w?1:0,t:String(x.t).slice(0,90)})).slice(0,6)}catch(e){}}
 if(!ln||ln.length<2)ln=canned(a,b,k);
 if(G.conv===c){c.lines=ln;c.t=clock+.4}}
function crime(a,v,w){const vn=v?v.name:'a comunidade';G.cr.push({id:a.id,by:a.name,vic:vn,what:w});a.crimes=(a.crimes||0)+1;cnt('crimes');cnt('c_'+w);G.crimeD=(G.crimeD||[]).concat(G.day).slice(-80);if(G.law)G.law.trig=w;
 G.civ.hist=G.civ.hist.concat(a.name+': '+w+' contra '+vn).slice(-4);L('🚨 '+a.name+' cometeu '+w+(v?' contra '+vn:'')+'!');
 if(v){relAdd(v,a,w=='roubo'?-35:-50);remTo(v,a.name+(w=='roubo'?' me roubou':' me agrediu'))}remTo(a,'cometi '+w+(v?' contra '+vn:''));
 for(const o of G.ag)if(o.alive&&o!==a&&o!==v){const f=v&&(kin(o,v)||o.sp==v.id),nr=dist(o,a)<130;if(f||nr){relAdd(o,a,f?-25:-8);if(nr)remTo(o,'vi '+a.name+' cometer '+w)}}}
function pun(c,k,t,d){const a=G.ag.find(x=>x.id==c.id&&x.alive);if(!a)return;const j=G.law&&G.law.judge!=null?byId(G.law.judge):null,who=j&&j.alive&&j!==a?'O juiz '+j.name:'O grupo';d=Math.max(1,Math.round(d||5));
 (G.pun14=G.pun14||[]).push({d:G.day,k});if(G.pun14.length>80)G.pun14.shift();
 if(k=='multa'){G.pres=(G.pres||0)+a.sf;a.sf=0;G.tes=(G.tes||0)+(a.w||0)*.4;a.w=(a.w||0)*.6;a.rp=cl(a.rp-5);a.mo=cl(a.mo-10)}
 else if(k=='acoite'){a.hp-=15;a.cause='castigo do grupo';a.mo=cl(a.mo-15);a.rp=cl(a.rp-3)}
 else if(k=='cadeia'){if(hasCiv('cadeia')){a.jail=d;a.act=0;cnt('prisoes')}a.mo=cl(a.mo-15);a.rp=cl(a.rp-6)}
 else if(k=='exilio')exile(a);
 else if(k=='execucao'){cnt('execucoes');die(a,'executado(a) pela justiça')}
 else if(k=='advertencia')a.rp=cl(a.rp-2);
 if(c.what=='recusa ao trabalho'&&a.alive&&a.tp=='preguicoso')soften(a,'ser punido(a)',.25);
 else a.rp=cl(a.rp+2);
 const df={multa:who+' multou '+a.name+' por '+c.what+(c.noJail?' (ainda não há cadeia)':'')+'.',cadeia:who+' condenou '+a.name+' a '+d+' dias de cadeia por '+c.what+'.',exilio:who+' expulsou '+a.name+' da ilha por '+c.what+'.',execucao:a.name+' foi executado(a) por '+c.what+'.',advertencia:who+' advertiu '+a.name+' por '+c.what+'.',acoite:who+' mandou castigar '+a.name+'.'}[k]||who+' perdoou '+a.name+'.';
 L('⚖ '+(t||df))}
async function judge(){jPend=1;const c=G.cr.shift();let s=null;
 if(SAMPLE&&G.law){try{const a=byId(c.id),j=G.law.judge!=null?byId(G.law.judge):null,pens=['perdoar','advertencia','multa'].concat(hasCiv('cadeia')?['cadeia']:[],['exilio'],art('sem_morte')?[]:['execucao']),
   r=await SAMPLE('Você é '+(j&&j.alive?'o juiz '+j.name+' (bondade '+Math.round(j.mr.b)+', ganância '+Math.round(j.mr.g)+', violência '+Math.round(j.mr.v)+')':'o conselho')+' de '+townName()+', uma comunidade de náufragos. Julgue segundo a constituição e a sua própria índole (pode ser justo, brando, severo ou parcial). Constituição: '+JSON.stringify(G.law.arts.map(artTxt))+'. Crime: '+c.by+' cometeu '+c.what+' contra '+c.vic+'. Ficha do acusado: '+JSON.stringify(a?{crimes_anteriores:(a.crimes||1)-1,temperamento:a.tp||'comum',reputacao:Math.round(a.rp),relacao_com_juiz:j?Math.round(relOf(j,a)):0}:{})+'. Penas possíveis: '+pens.join(', ')+'. Responda SOMENTE JSON: {"pena":"...","dias":0,"texto":"sentença em 1 frase"}',{modelTier:'default',cache:false}),
   jj=JSON.parse(r.text.match(/\{[\s\S]*\}/)[0]),k=String(jj.pena||'').toLowerCase();if(pens.includes(k))s={k,d:Math.max(1,Math.min(40,+jj.dias||5)),txt:String(jj.texto||'').slice(0,110)}}catch(e){if(e&&e.code=='not_granted')SAMPLE=null}}
 if(s&&G.law){const a=byId(c.id),rp=a?(a.crimes||1)-1:0,RK={perdoar:0,advertencia:1,multa:2,cadeia:3,exilio:4,execucao:5};if(rp>=1){const f=sentence(c);if(f&&f.k in RK&&RK[f.k]>(RK[s.k]||0))s={k:f.k,d:Math.max(s.d||0,f.d||0),txt:(s.txt?s.txt+' ':'')+'A lei, porém, exige pena maior para reincidente: '+f.k+'.'}}}
 if(!s)s=G.law?sentence(c):{k:R()<.6?'perdoar':'multa'};if(s)applySent(c,s);jPend=0}
async function lei(){jPend=1;lawAt=G.day;try{const r=await SAMPLE('Você é o conselho de uma comunidade de náufragos que quer construir uma civilização duradoura. Ninguém impõe nada: vocês criam as próprias leis. Leis atuais: '+JSON.stringify(G.civ.laws)+'. Problemas recentes: '+JSON.stringify(G.civ.hist)+'. População: '+G.ag.filter(a=>a.alive).length+', comida estocada: '+(food0())+'. Proponha UMA lei nova, curta, que reflita os valores dessas pessoas (pode ser dura ou branda). Responda SOMENTE JSON: {"lei":"texto da lei"}',{modelTier:'default',cache:false}),j=JSON.parse(r.text.match(/\{[\s\S]*\}/)[0]),l=String(j.lei||'').slice(0,90);if(l){G.civ.laws=G.civ.laws.concat(l).slice(-6);G.civ.k+=2;L('📜 Nova lei: '+l)}}catch(e){}jPend=0}
/* ===== MÓDULO 6 · INTELIGÊNCIA ARTIFICIAL: destino, decisões em lote, memória ===== */
async function gm(){if(gmPend||G.over)return;gmPend=1;gmAt=G.day;
 try{const al=G.ag.filter(a=>a.alive),p='Você é o Destino, o narrador de um jogo de sobrevivência numa ilha. Escolha UM evento para o dia. Eventos: naufrago (chega um novo sobrevivente, só após o dia 12 e se houver menos de 10 pessoas), destrocos (caixa de suprimentos na praia), bonanca (pesca e frutas fartas), doenca (um sobrevivente adoece), tempestade, acidente (alguém se fere gravemente e pode morrer), ataque (animal selvagem ataca alguém), incendio (destrói uma construção), epidemia (vários adoecem), visitante (estranho com índole imprevisível, após o dia 8), nada. Seja imprevisível: qualquer coisa pode acontecer, inclusive mortes, sem aviso e sem justiça; às vezes ajude, às vezes não. Estado: '+JSON.stringify({dia:G.day,estacao:SEAS[season()],clima:G.w,pessoas:al.map(a=>({vida:Math.round(a.hp),fome_ok:Math.round(a.hu),moral:Math.round(a.mo)})),comida:food0(),madeira:G.wood,cabanas:ST('hut').length,ultimo:G.lastEvt||''})+'. Responda SOMENTE JSON: {"evento":"nome","texto":"narração dramática em 1 frase curta em PT-BR"}',r=await SAMPLE(p,{modelTier:'default',cache:false}),j=JSON.parse(r.text.match(/\{[\s\S]*\}/)[0]);G.lastEvt=j.evento;evt(String(j.evento),String(j.texto||'').slice(0,90))}catch(e){if(e&&e.code=='not_granted')SAMPLE=null}
 gmPend=0}
async function thinkBase(){if(SAMPLE&&!SAMPLE.w2){const o=SAMPLE,w=async(p,opt)=>{const q=typeof p=='string'&&p.startsWith('Você é a mente de náufragos')?aug(p):p,r=await o(q,opt);if(q!==p){try{learn(r.text)}catch(e){}}return r};w.w2=1;SAMPLE=w}{
 if(!SAMPLE||pend||G.over)return;pend=true;lastAI=performance.now();
 const ad=G.ag.filter(a=>a.alive&&!a.kid);if(!ad.length){pend=false;return}
 const st={temp_C:TP(),eventos_recentes:G.log.slice(-6),alertas:alerts(),civilizacao:{nivel:civName(),leis:G.civ.laws,construcoes:ST('civ').map(c=>c.t),crimes_recentes:G.civ.hist},dia:G.day,hora:Math.round(H()),estacao:SEAS[season()],clima:G.w,inventario:{conservas:G.pres||0,pedra:G.stone||0,ferro:G.iron,areia:G.sand,vidro:G.glass,peles:G.hide,carne:G.meat,ferramenta:!!G.tool,madeira:G.wood,frutas:G.fruit,peixes:G.fishI,graos:G.crop,sementes:G.seeds,lanca:!!G.spear},peixe_no_mar:Math.round(G.fish),lagoa:+PD.lvl.toFixed(2),fogueiras:ST('fire').map(f=>+f.fuel.toFixed(1)),cabanas:ST('hut').length,lavouras:ST('farm').length,cisternas:ST('cist').length,arvores:G.trees.length,
  pessoas:G.ag.filter(a=>a.alive).map(a=>({nome:a.name,sexo:a.sex,adulto:!a.kid,fome_ok:Math.round(a.hu),sede_ok:Math.round(a.th),energia:Math.round(a.en),vida:Math.round(a.hp),doente:a.sick>0?a.dz:false,roupa:!!a.cl,gravida:a.pg>=0,ultimas:a.hist||[],moral:Math.round(a.mo),laco_parceiro:Math.round(a.bond),indole:{bondade:Math.round(a.mr.b),ganancia:Math.round(a.mr.g),violencia:Math.round(a.mr.v)},reputacao:Math.round(a.rp),comida_propria:a.sf,traco:a.tr,temperamento:a.tp||'comum',bens:Math.round(a.w||0),familia:a.fam,conjuge:(spouse(a)||{}).name||'',amigos:friends(a).slice(0,2).map(x=>x.name),rivais:rivals(a).slice(0,2).map(x=>x.name),meta:a.goal||''}))};
 const p='Você é a mente de náufragos numa ilha. Objetivo: sobreviver, ter filhos e criar uma comunidade permanentemente autossustentável (lavouras, árvores replantadas, cisterna, pesca moderada, cabana e fogueira). Estado atual: '+JSON.stringify(st)+'. Ações válidas: drink, eat, forage (frutas), chop (madeira), fish, spear (2 madeira), fire (3 madeira), refuel (2 madeira), hut (8 madeira ou conserto), plant (1 semente), farm (semeia/colhe), cistern (5 madeira), sleep, rest, bond (adultos, perto do parceiro), talk (conversar com alguém, sua fala vai em w), celebrate (festa na fogueira que sobe a moral de todos), teach (ensinar criança), steal (roubar comida guardada de alguém), hoard (guardar comida só para si), give (alimentar quem tem fome), attack (agredir alguém, pode matar), civic (constroi o proximo predio: celeiro, salao, escola, muralha, oficina, enfermaria, poco, praca, mercado, porto, farol; alguns pedem pedra e tecnologia), upgrade (melhorar uma casa: madeira no nivel 2, pedra no nivel 3), heal (cuidar de um doente; requer enfermaria), mediate (fazer as pazes entre dois rivais; lider, mestre ou quem tem convivio alto), patrol (ronda; so policiais), pilfer (furtar comida do estoque comum; e crime), mine (ferro e pedra), sand (areia), hunt (carne e pele), preserve (conservas na fogueira: defuma carne e peixe, seca frutas; nao estragam), craft (roupa de pele, vidro, ferramenta de ferro, estufa), wander. Valores baixos de fome_ok/sede_ok/energia são perigosos. Calor acima de 30°C aumenta a sede e acima de 35°C causa insolação sem sombra; frio abaixo de 14°C exige fogo, cabana ou roupa de pele. O inverno começa no dia 46 e mata sem cabana, fogueira e comida estocada. ORDEM DE PRIORIDADE DA BASE: lanca, fogueira, cabana, lavoura, cisterna, depois celeiro, salao, escola, muralha. Priorize sempre a proxima construcao que mais melhora a sobrevivencia e junte antes a madeira necessaria. VIDA SOCIAL: quando ha outra pessoa e as necessidades basicas estao ok, invistam tempo em se conhecer (talk), depois criar laco (bond) e formar familia cedo; a vida nao e so trabalho. LIVRE ARBITRIO: ninguem controla ninguem. Cada pessoa decide por si, segundo sua indole (bondade, ganancia, violencia de 0 a 100), necessidade, lacos, reputacao e as leis. Ninguem e totalmente bom ou mau: um bom pode roubar com fome e um ambicioso pode ajudar quem ama. Crimes tem consequencias reais e os outros reagem. A meta maior do grupo e construir uma civilizacao duradoura (celeiro, salao do conselho, escola, leis, lavouras, filhos). PERSONALIDADE: cada pessoa tem um traco e age de acordo com ele. MORAL: abaixo de 25 deixa lento e abaixo de 10 causa dano; conversar, festas e a cabana elevam a moral; solidao e fome derrubam. REGRAS: nunca planeje eat se fome_ok>=75, drink se sede_ok>=80 ou sleep se energia>85 (a acao seria desperdicio). Pense como um sobrevivente de verdade: trate primeiro as necessidades baixas, depois os alertas, e so entao o futuro (estoque, construcao, lavoura, replantio, pele e ferro). Antecipe: se a fome ou sede vai cair logo, planeje comer ou beber no fim da sequencia, nao no inicio. Evite repetir as ultimas acoes sem motivo e divida tarefas entre as pessoas (um caca, outro constroi). Cada acao deve ter motivo ligado ao estado. Para cada adulto vivo planeje as proximas 3 acoes em ordem. Responda SOMENTE JSON: {"Nome":{"meta":"objetivo atual em ate 6 palavras","acoes":[{"a":"acao","w":"pensamento curto em primeira pessoa, PT-BR, max 10 palavras, citando o motivo"}]}}';
 try{const r=await SAMPLE(p,{modelTier:'default',cache:false}),m=r.text.match(/\{[\s\S]*\}/),j=JSON.parse(m[0]);
  ad.forEach(a=>{const jj=j[a.name],l=Array.isArray(jj)?jj:jj&&jj.acoes;if(jj&&jj.meta)a.goal=String(jj.meta).slice(0,40);if(Array.isArray(l))G.q[a.id]=l.filter(x=>x&&INS[x.a]).slice(0,3).map(x=>({a:x.a,w:'🧠 '+String(x.w||'').slice(0,70)}))})}
 catch(e){if(e&&e.code=='not_granted')SAMPLE=null;else lastAI=performance.now()+12000}
 pend=false}}
function think(){if(!G||!SAMPLE||pend)return;const full=G.ag,ad=full.filter(a=>a.alive&&!a.kid);if(ad.length<=8){G.grpN=0;return thinkBase()}
const need=ad.filter(a=>!(G.q[a.id]&&G.q[a.id].length)).sort((p,q)=>(p.lp||0)-(q.lp||0)),crit=need.filter(a=>v5min(a)<30||a.sick>0).slice(0,3),grp=[...new Set([...crit,...need])].slice(0,8);if(!grp.length)return;grp.forEach(a=>a.lp=clock);
G.grpN=full.filter(a=>a.alive).length;G.ag=[...grp,...full.filter(a=>a.alive&&a.kid).slice(0,3)];let r;try{r=thinkBase()}finally{G.ag=full}return r}
function aug(p){const al=G.ag.filter(a=>a.alive),tot=G.grpN||al.length,pt=tamed().map(x=>({nome:x.name,sexo:x.sex,idade_dias:x.age,fome_ok:Math.round(x.hu)})),mem={};
al.filter(a=>!a.kid).forEach(a=>{mem[a.name]={habilidades:Object.entries(a.sk||{}).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([k,v])=>k+' '+v.toFixed(1)),memoria:(a.mem||[]).slice(-2),papel:a.role||'',funcao_hoje:a.job||''}});
const esp={};Object.keys(SKL).forEach(k=>esp[k]=+G.ag.filter(a=>a.alive&&!a.kid).reduce((s,a)=>s+((a.sk||{})[k]||0),0).toFixed(1));
const ex=((G.isls||[]).some(s=>!s.gone)?' MUNDO: '+G.isls.filter(s=>!s.gone).map(s=>s.n+' ('+s.rg+', '+(s.war?'EM GUERRA':s.tr?'tratado de '+TRN[s.tr]:'sem tratado')+')').join('; ')+'.':'')+' PODER: '+(G.reg&&G.reg.r?'regime '+REG[G.reg.r][1]+'; ':'')+(G.mt?'igualdade '+G.mt.ig+', liberdade '+G.mt.lib+', medo '+G.mt.medo+'; ':'')+'tesouro '+Math.round(G.tes||0)+'. JUSTICA: '+(G.law?'constituicao: '+G.law.arts.map(artTxt).join(' | ')+'; juiz '+((byId(G.law.judge)||{}).name||'nenhum')+'; delegado '+((G.law.del!=null&&byId(G.law.del)||{}).name||'nenhum')+'; policiais '+(G.law.pol||0)+'. Crimes vao a julgamento. ':'sem constituicao ainda (sera votada quando virar aldeia). ')+'Cada um age segundo o temperamento (preguicoso trabalha pouco, ladrao rouba, manipulador faz intriga, encrenqueiro briga, generoso divide, incansavel trabalha mais, pacificador acalma). ASSENTAMENTO: '+STG[G.stage||0][0]+(G.town?' de '+G.town:'')+', limite de '+popCap()+' moradores. '+(STREQ[(G.stage||0)+1]?'Para virar '+STG[(G.stage||0)+1][0]+' falta: '+(STREQ[(G.stage||0)+1].filter(r=>!r[1]()).map(r=>r[0]).join(', ')||'nada')+'. ':'Grande obra: o Farol. ')+'Com mercado, navios trocam comida que sobra (conservas acima de 10 por pessoa) por ferro, pedra e sementes. Doencas passam de pessoa para pessoa; enfermaria e poco seguram epidemias; casas de pedra nao pegam fogo. SOCIEDADE: lider '+((G.leader!=null&&byId(G.leader)||{}).name||'nenhum')+' (estilo '+(G.gov&&G.gov.style||'-')+'), eleito pelos adultos a cada 30 dias e destituido se for muito reprovado. Casais (conjuge) formam familias e so casais tem filhos; os filhos aprendem com os pais e na escola. Amizades e rivalidades mudam com conversas, ajuda, roubos e agressoes; rivais brigam se ninguem mediar; cada um prefere conversar com conjuge e amigos. CIVILIZACAO: era '+ERAS[era()]+'; conhecimento '+Math.floor(G.know||0)+' (+'+knowRate().toFixed(1)+'/dia, vem dos adultos, da escola e de ensinar); tecnologias conhecidas: '+(TECH.filter(t=>tec(t[0])).map(t=>t[1]).join(', ')||'nenhuma')+'; a descobrir: '+TECH.filter(t=>!tec(t[0])).map(t=>t[1]+' ('+t[5]+')').join(', ')+'. Casas: cabana 4 pessoas, casa de madeira 6, casa de pedra 8 (upgrade). TRABALHO: cada adulto tem uma funcao_hoje definida pela lideranca conforme a habilidade; no horario de trabalho sigam essa funcao, salvo emergencia. ECOSSISTEMA: a ilha tem floresta (arvores e bichinhos), campo (arbustos e animais de caca) e rochas (ferro). O mar comporta '+fishK()+' peixes e se recupera mais rapido perto da metade; abaixo de 30% a pesca fica suspensa (defeso). Os animais de caca vivem em manada (maximo '+gameK()+', agora '+G.an.length+'): a caca fica suspensa quando restam menos de 40%. INVERNO: arvores e lavouras param; facam conservas (preserve) na primavera, verao e outono, cerca de 10 por pessoa; filhos e novos moradores so vem com comida estocada. POPULACAO TOTAL: '+tot+' (so parte esta listada neste turno; os demais seguem o instinto). META DE LONGO PRAZO: uma civilizacao de bolso que dure muitos anos e cresca para dezenas de habitantes: 1 cabana por 3 pessoas, 1 lavoura por 2 pessoas, cisternas, fogueiras, celeiro e predios civicos; novos moradores chegam quando ha comida e casas. ROTINA DIARIA: manha 6-8 (beber e comer ate encher), trabalho 8-12 e 13-17 conforme a habilidade de cada um, almoco 12-13, lazer e convivio 17-19, jantar 19-21, dormir 21-6; cada um conclui o que comecou e mantem sua funcao em vez de trocar de tarefa. HABILIDADES (0 a 10; sobem com o trabalho, mais rapido por necessidade ou talento; aumentam producao e velocidade): distribuam tarefas por talento e treinem quem faz falta numa funcao essencial. Habilidade total da vila: '+JSON.stringify(esp)+'. BICHINHOS: criaturas verdes e azuladas ('+pets().filter(x=>!x.tame).length+' selvagens). Acoes: tame (domesticar, gasta 1 fruta ou grao), feed (alimentar domesticados), pen (curral, 6 madeira). Domesticados viram MONTARIA (80% mais rapida), carregam CARGA (+1 recurso), botam OVOS (comida) e se reproduzem (mais no curral). Sem comida morrem. Domesticados: '+JSON.stringify(pt)+'. GESTAO: sejam um conselho eficiente: atribuam PAPEIS por habilidade (lenhador, cacador, agricultor, construtor, pastor, cuidador de criancas), evitem todos fazerem o mesmo, mantenham comida para 3 dias e madeira para a proxima obra. MEMORIA de cada pessoa (use para decidir): '+JSON.stringify(mem)+'. Em CADA pessoa inclua tambem "papel" (ate 3 palavras) e "memoria" (fato novo, ate 12 palavras). No JSON raiz inclua "_estrategia" (ate 14 palavras) e "_criancas" ({"Nome":"pensamento curto"}). Criancas: '+JSON.stringify(al.filter(a=>a.kid).map(a=>a.name))+'. ';
return p.replace('Responda SOMENTE JSON:',ex+'Responda SOMENTE JSON:').replace('"meta":"objetivo atual em ate 6 palavras"','"meta":"objetivo atual em ate 6 palavras","papel":"...","memoria":"..."')}
function learn(t){const m=t.match(/\{[\s\S]*\}/);if(!m)return;let j;try{j=JSON.parse(m[0])}catch(e){return}
for(const a of G.ag){if(!a.alive)continue;const v=j[a.name];if(!a.kid&&v&&!Array.isArray(v)){if(v.papel)a.role=String(v.papel).slice(0,30);if(v.memoria)a.mem=(a.mem||[]).concat('D'+G.day+': '+String(v.memoria).slice(0,90)).slice(-6)}
if(a.kid&&j._criancas&&j._criancas[a.name]){a.thought='💭 '+String(j._criancas[a.name]).slice(0,60);a.tt=clock}}
if(j._estrategia&&String(j._estrategia)!=G.strat){G.strat=String(j._estrategia).slice(0,90);L('📋 Conselho: '+G.strat)}}
/* ===== MÓDULO 7 · DESENHO: chão, árvores, construções, pessoas, bichinhos e efeitos ===== */
function rs(){DP2=devicePixelRatio||1;dpr=Math.min(DP2,1.15);const w=innerWidth,h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;c2.width=w*DP2;c2.height=h*DP2;[cv,c2].forEach(c=>{c.style.width=w+'px';c.style.height=h+'px'});S=Math.min(w/W,h/H0);OX=(w-W*S)/2;OY=(h-H0*S)/2-20}
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
let GR,GRs=-1,DEC;
const hs=(x,y)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function isl(k){ctx.beginPath();for(let i=0;i<=72;i++){const an=i/72*6.2832,r=rr(an)*k;ctx[i?'lineTo':'moveTo'](CX+Math.cos(an)*RX*r,CY+Math.sin(an)*RY*r)}ctx.closePath()}
const sh=(x,y,w)=>{ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y,w,w*.4,0,0,7);ctx.fill()};
const TP3=[['#2d6a2c','#48993a','#8ccf56'],['#58297a','#8b4fb3','#c78be8'],['#872838','#c14a54','#f29c6c'],['#5d7d6e','#86a897','#c4dccd']],KK=[[0,-34,15],[-11,-26,11],[11,-26,11],[0,-22,12]];
function dOre(o){sh(o.x,o.y+2,14);ctx.fillStyle='#4a4a52';ctx.beginPath();ctx.moveTo(o.x-12,o.y+2);ctx.lineTo(o.x-6,o.y-14);ctx.lineTo(o.x+4,o.y-18);ctx.lineTo(o.x+13,o.y+2);ctx.fill();ctx.fillStyle='#7c7c86';ctx.beginPath();ctx.moveTo(o.x-6,o.y-14);ctx.lineTo(o.x+4,o.y-18);ctx.lineTo(o.x+1,o.y-4);ctx.fill();ctx.fillStyle=o.q>0?'#c8682a':'#555';[[-5,-3],[3,-8],[6,-2]].forEach(p=>ctx.fillRect(o.x+p[0],o.y+p[1],3,3))}
function dAn(n){const f=n.tx>n.x?1:-1,m=Math.hypot(n.tx-n.x,n.ty-n.y)>3,l=m?Math.sin(clock*10+n.x)*2:0;sh(n.x,n.y,9);ctx.fillStyle='#b07a44';ctx.beginPath();ctx.ellipse(n.x,n.y-8,8,4.5,0,0,7);ctx.fill();ctx.fillRect(n.x+f*7-1.5,n.y-15,3,7);ctx.beginPath();ctx.arc(n.x+f*9,n.y-16,3.2,0,7);ctx.fill();ctx.fillStyle='#6a4524';ctx.fillRect(n.x-5+l,n.y-5,2,5);ctx.fillRect(n.x+3-l,n.y-5,2,5);ctx.fillStyle='#f0e0c0';ctx.fillRect(n.x-f*8,n.y-10,2,2)}
function dStBase(o){if(o.k=='cem'||o.k=='est')return dTrad(o);const x=o.x,y=o.y,n=H()>=19||H()<6;
if(o.k=='hut'){sh(x,y+4,26);const dm=o.hp<50,lv=o.lv||1;ctx.fillStyle=dm?'#6e5036':['#9c7144','#8a5a34','#a3a6a2'][lv-1];ctx.fillRect(x-15,y-15,30,19);if(lv==3){ctx.fillStyle='rgba(0,0,0,.16)';for(let j=0;j<3;j++)for(let i=0;i<4;i++)ctx.fillRect(x-14+i*8-(j%2)*3,y-12+j*6,6,1)}ctx.fillStyle='rgba(0,0,0,.22)';for(let i=0;i<6;i++)ctx.fillRect(x-15+i*5,y-15,1,19);ctx.fillStyle='rgba(255,255,255,.13)';ctx.fillRect(x-15,y-15,30,2);
ctx.fillStyle='#3a2410';ctx.fillRect(x-4.5,y-9,9,13);ctx.fillStyle='#8a5a2e';ctx.fillRect(x-3.5,y-8,7,12);ctx.fillStyle='#d9a94a';ctx.fillRect(x+1.5,y-2,1.4,1.4);
ctx.fillStyle=n?'#ffd36a':'#8ecae6';ctx.fillRect(x+7,y-11,6,6);ctx.strokeStyle='#3a2410';ctx.lineWidth=1;ctx.strokeRect(x+7,y-11,6,6);ctx.beginPath();ctx.moveTo(x+10,y-11);ctx.lineTo(x+10,y-5);ctx.stroke();
if(lv>1){ctx.fillStyle=lv>2?'#6a6d68':'#5a3a22';ctx.fillRect(x+9,y-34,5,12)}ctx.fillStyle=dm?'#9a7a2c':['#d9ad3c','#8a4a2c','#b8452f'][lv-1];ctx.beginPath();ctx.moveTo(x-22,y-12);ctx.lineTo(x,y-35);ctx.lineTo(x+22,y-12);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.moveTo(x-22,y-12);ctx.lineTo(x,y-35);ctx.lineTo(x,y-12);ctx.fill();
ctx.strokeStyle='rgba(90,60,10,.55)';ctx.lineWidth=1.2;for(let i=1;i<5;i++){const yy=y-12-i*4.6,hw=22*(1-i*4.6/23);ctx.beginPath();ctx.moveTo(x-hw,yy);ctx.lineTo(x+hw,yy);ctx.stroke()}
if(dm){ctx.strokeStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.moveTo(x-8,y-14);ctx.lineTo(x-5,y-6);ctx.lineTo(x-9,y-2);ctx.stroke()}
if(n){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x+10,y-8,1,x+10,y-8,26);g.addColorStop(0,'rgba(255,200,90,.45)');g.addColorStop(1,'rgba(255,200,90,0)');ctx.fillStyle=g;ctx.fillRect(x-20,y-38,60,60);ctx.restore()}return}
if(o.k=='fire'){sh(x,y+3,14);ctx.strokeStyle='#4a2f1a';ctx.lineWidth=3.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-8,y+2);ctx.lineTo(x+8,y-2);ctx.moveTo(x-8,y-2);ctx.lineTo(x+8,y+2);ctx.stroke();
for(let i=0;i<9;i++){const an=i/9*6.283;ctx.fillStyle=i%2?'#8a8d90':'#6a6e72';ctx.beginPath();ctx.ellipse(x+Math.cos(an)*9,y+Math.sin(an)*4.4,2.7,2,0,0,7);ctx.fill()}
if(o.fuel>0){const base=8+o.fuel*2;[['#ff5a1a',7,1],['#ffa426',5,.78],['#ffe27a',3,.5]].forEach((c,k)=>{const fh=(base+Math.sin(clock*13+x+k*2)*2.4)*c[2],w=c[1];ctx.fillStyle=c[0];ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-w-1,y-fh*.6,x+Math.sin(clock*9+k)*1.5,y-fh-4);ctx.quadraticCurveTo(x+w+1,y-fh*.6,x+w,y);ctx.fill()});
for(let i=0;i<6;i++){const u=(clock*1.3+i*.29)%1;ctx.fillStyle='rgba(255,210,120,'+(1-u).toFixed(2)+')';ctx.fillRect(x+Math.sin(i*5+clock*3)*5*u,y-10-u*30,1.6,1.6)}
for(let i=0;i<3;i++){const u=(clock*.5+i*.33)%1;ctx.fillStyle='rgba(120,120,120,'+(.16*(1-u)).toFixed(2)+')';ctx.beginPath();ctx.arc(x+Math.sin(clock+i)*4,y-18-u*26,3+u*5,0,7);ctx.fill()}}
else{ctx.fillStyle='#3a3a3c';ctx.beginPath();ctx.ellipse(x,y,5.5,2.6,0,0,7);ctx.fill()}return}
if(o.k=='farm'){ctx.fillStyle=o.gh?'#4f6f7c':'#6b4a2a';ctx.fillRect(x-17,y-9,34,18);ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(x-17,y-9,34,2);
for(let j=0;j<3;j++){ctx.fillStyle='#4a3119';ctx.fillRect(x-15,y-6+j*5,30,2);ctx.fillStyle='#7e5a34';ctx.fillRect(x-15,y-7+j*5,30,1)}
const g=o.s=='empty'?0:o.s=='ready'?1:o.g;if(g>0)for(let j=0;j<3;j++)for(let i=0;i<5;i++){const px=x-12+i*6+(j%2)*2,py=y-4+j*5,hh=3+g*8;ctx.strokeStyle=o.s=='ready'?'#c9a82a':'#3f9a3a';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,py-hh);ctx.stroke();ctx.fillStyle=o.s=='ready'?'#e8c43a':'#5fc255';ctx.beginPath();ctx.ellipse(px-2,py-hh*.5,2.6,1,-.5,0,7);ctx.ellipse(px+2,py-hh*.7,2.6,1,.5,0,7);ctx.fill();if(o.s=='ready'){ctx.fillStyle='#f3d54a';ctx.beginPath();ctx.ellipse(px,py-hh-1.5,1.5,3,0,0,7);ctx.fill()}}
if(o.gh){ctx.fillStyle='rgba(200,240,255,.18)';ctx.fillRect(x-18,y-20,36,28);ctx.strokeStyle='rgba(216,244,255,.85)';ctx.lineWidth=1.2;ctx.strokeRect(x-18,y-20,36,28);ctx.beginPath();ctx.moveTo(x-12,y-20);ctx.lineTo(x-4,y+8);ctx.stroke()}return}
if(o.k=='pen'){ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x-26,y-12,54,30);ctx.fillStyle='#caa95a';ctx.beginPath();ctx.ellipse(x-8,y+2,12,6,0,0,7);ctx.fill();ctx.fillStyle='#a88a3e';for(let i=0;i<8;i++)ctx.fillRect(x-16+i*2.4,y+(i%3)-1,1,2);ctx.fillStyle='#5a3a1e';ctx.fillRect(x+10,y+4,14,5);ctx.fillStyle='#4aa8e0';ctx.fillRect(x+11,y+5,12,2.4);
ctx.strokeStyle='#8a6038';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-26,y-12);ctx.lineTo(x+26,y-12);ctx.lineTo(x+26,y+16);ctx.lineTo(x-26,y+16);ctx.closePath();ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-26,y-6);ctx.lineTo(x+26,y-6);ctx.moveTo(x+26,y+5);ctx.lineTo(x-26,y+5);ctx.stroke();
for(let i=0;i<=6;i++){ctx.fillStyle='#6b4528';ctx.fillRect(x-27+i*8.7,y-16,3,6);ctx.fillRect(x-27+i*8.7,y+12,3,7)}return}
{
 if(o.k=='civ'){sh(x,y+4,36);const C={celeiro:['#8a3a2a','#d9ad3e'],salao:['#7a6a54','#a03a3a'],escola:['#9a8a6a','#3a6a9a'],muralha:['#8c8f8a','#b9bcb4'],oficina:['#6a5a4a','#3f3f46'],enfermaria:['#e8e2d0','#c0392b'],mercado:['#b98a4a','#c0392b'],cadeia:['#7a7d78','#3a3d38']}[o.t]||['#888','#aaa'];
  if(o.t=='muralha'){ctx.fillStyle=C[0];ctx.fillRect(x-40,y-18,80,20);ctx.fillStyle=C[1];for(let i=0;i<7;i++)ctx.fillRect(x-40+i*12,y-24,8,6)}
  else if(o.t=='poco'){ctx.fillStyle='#8a8d88';ctx.beginPath();ctx.ellipse(x,y-4,18,12,0,0,7);ctx.fill();ctx.fillStyle='#6a6d68';for(let i=0;i<8;i++){const an=i/8*6.283;ctx.fillRect(x+Math.cos(an)*15-2,y-5+Math.sin(an)*9,4,3)}ctx.fillStyle='#3f93cc';ctx.beginPath();ctx.ellipse(x,y-6,12,7,0,0,7);ctx.fill();ctx.fillStyle='#6b4a2a';ctx.fillRect(x-16,y-38,3,32);ctx.fillRect(x+13,y-38,3,32);ctx.fillRect(x-16,y-30,32,2);ctx.fillStyle='#b8452f';ctx.beginPath();ctx.moveTo(x-22,y-36);ctx.lineTo(x,y-52);ctx.lineTo(x+22,y-36);ctx.fill()}
  else if(o.t=='mercado'){ctx.fillStyle='#6b4a2a';[-28,26].forEach(d=>ctx.fillRect(x+d,y-30,3,34));ctx.fillStyle='#8a6238';ctx.fillRect(x-30,y-8,60,10);for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#f4efe0':'#c0392b';ctx.fillRect(x-30+i*10,y-38,10,11)}['#e0455a','#f2c14a','#5fc255','#e8a33d','#9a5ad0'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x-22+i*11,y-10,3.2,0,7);ctx.fill()})}
  else if(o.t=='porto'){ctx.fillStyle='#7a5632';ctx.fillRect(x-9,y-6,18,60);ctx.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<8;i++)ctx.fillRect(x-9,y-4+i*7.5,18,1.2);ctx.fillStyle='#4a2f1a';[[-11,10],[9,10],[-11,36],[9,36],[-11,52],[9,52]].forEach(p=>ctx.fillRect(x+p[0],y+p[1],3,9));ctx.fillStyle='#9c7144';ctx.fillRect(x-22,y-24,26,18);ctx.fillStyle='#8a4a2c';ctx.beginPath();ctx.moveTo(x-26,y-22);ctx.lineTo(x-9,y-38);ctx.lineTo(x+8,y-22);ctx.fill();const by=y+34+Math.sin(clock*2+x)*1.2;ctx.fillStyle='#8a5a2e';ctx.beginPath();ctx.moveTo(x+14,by-4);ctx.quadraticCurveTo(x+25,by+8,x+36,by-4);ctx.fill();ctx.fillStyle='#f4efe0';ctx.beginPath();ctx.moveTo(x+25,by-5);ctx.lineTo(x+25,by-24);ctx.lineTo(x+34,by-7);ctx.fill()}
  else if(o.t=='obra'){const k=Math.max(1,Math.floor(o.p/(o.n||20)*6));for(let i=0;i<k;i++){const w=13-i*1.3;ctx.fillStyle=i%2?'#c0392b':'#f4efe0';ctx.fillRect(x-w,y-4-(i+1)*14,w*2,14)}ctx.fillStyle='#8c8f8a';ctx.fillRect(x-17,y-4,34,7);ctx.strokeStyle='#8a6238';ctx.lineWidth=1.5;ctx.beginPath();for(const d of[-18,18]){ctx.moveTo(x+d,y+2);ctx.lineTo(x+d,y-10-k*14)}for(let i=0;i<=k;i++){ctx.moveTo(x-18,y-6-i*14);ctx.lineTo(x+18,y-6-i*14)}ctx.stroke()}
  else if(o.t=='farol'){for(let i=0;i<6;i++){const w=13-i*1.3;ctx.fillStyle=i%2?'#c0392b':'#f4efe0';ctx.fillRect(x-w,y-4-(i+1)*14,w*2,14)}ctx.fillStyle='#5a5d5a';ctx.fillRect(x-8,y-96,16,5);ctx.fillStyle=n?'#fff3a0':'#bfe3f2';ctx.fillRect(x-5,y-108,10,12);ctx.fillStyle='#c0392b';ctx.beginPath();ctx.moveTo(x-8,y-108);ctx.lineTo(x,y-118);ctx.lineTo(x+8,y-108);ctx.fill();ctx.fillStyle='#8c8f8a';ctx.fillRect(x-17,y-4,34,7);if(n){ctx.save();ctx.globalCompositeOperation='lighter';const an=clock*.6;for(const s of[0,3.1416]){ctx.fillStyle='rgba(255,243,160,.16)';ctx.beginPath();ctx.moveTo(x,y-102);ctx.lineTo(x+Math.cos(an+s-.16)*260,y-102+Math.sin(an+s-.16)*150);ctx.lineTo(x+Math.cos(an+s+.16)*260,y-102+Math.sin(an+s+.16)*150);ctx.fill()}ctx.restore()}}
  else if(o.t=='praca'){ctx.fillStyle='#b9b4a6';ctx.beginPath();ctx.ellipse(x,y,40,19,0,0,7);ctx.fill();ctx.strokeStyle='#8f8a7c';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y,28,13,0,0,7);ctx.stroke();ctx.fillStyle='#8c8f8a';ctx.fillRect(x-6,y-8,12,8);ctx.fillStyle='#d9d4c4';ctx.fillRect(x-3,y-30,6,22);ctx.fillStyle='#e8c43a';ctx.beginPath();ctx.arc(x,y-33,4.5,0,7);ctx.fill()}
  else{ctx.fillStyle=C[0];ctx.fillRect(x-30,y-28,60,32);ctx.fillStyle='#2e1c0e';ctx.fillRect(x-6,y-14,12,18);ctx.fillStyle=C[1];ctx.beginPath();ctx.moveTo(x-36,y-26);ctx.lineTo(x,y-56);ctx.lineTo(x+36,y-26);ctx.fill();if(o.t=='salao'){ctx.fillStyle='#e8c43a';ctx.fillRect(x-1,y-74,2,20);ctx.fillRect(x+1,y-74,12,8)}if(o.t=='cadeia'){ctx.fillStyle='#1e1e1e';ctx.fillRect(x+10,y-22,14,10);ctx.fillRect(x-24,y-22,14,10);ctx.fillStyle='#9a9d98';for(let i=0;i<4;i++){ctx.fillRect(x+11+i*3.5,y-22,1.2,10);ctx.fillRect(x-23+i*3.5,y-22,1.2,10)}const np=G.ag.filter(a=>a.alive&&a.act=='preso').length;if(np){ctx.fillStyle='#fff';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText('🔒 '+np,x,y-62);ctx.textAlign='left'}}if(o.t=='enfermaria'){ctx.fillStyle='#fff';ctx.fillRect(x-7,y-42,14,12);ctx.fillStyle='#c0392b';ctx.fillRect(x-1.5,y-41,3,10);ctx.fillRect(x-5,y-37.5,10,3)}if(o.t=='oficina'){ctx.fillStyle='#3f3f46';ctx.fillRect(x+16,y-58,8,22);for(let i=0;i<3;i++){const u=(clock*.5+i*.33)%1;ctx.fillStyle='rgba(90,90,90,'+(.3*(1-u)).toFixed(2)+')';ctx.beginPath();ctx.arc(x+20+Math.sin(clock+i)*3,y-62-u*22,3+u*4,0,7);ctx.fill()}ctx.fillStyle='#2b2b2b';ctx.fillRect(x-24,y-6,10,5);ctx.fillRect(x-22,y-1,6,4)}}}
 else if(o.k=='cist'){sh(x,y+3,14);ctx.fillStyle='#8a8d88';ctx.beginPath();ctx.ellipse(x,y-4,13,9,0,0,7);ctx.fill();ctx.fillStyle=o.w>12?'#4a9ad0':'#2c4a5e';ctx.beginPath();ctx.ellipse(x,y-6,9,5.5,0,0,7);ctx.fill();ctx.fillStyle='#6b4a2a';ctx.fillRect(x-12,y-30,3,24);ctx.fillRect(x+9,y-30,3,24);ctx.fillStyle='#c99a32';ctx.beginPath();ctx.moveTo(x-17,y-28);ctx.lineTo(x,y-40);ctx.lineTo(x+17,y-28);ctx.fill()}}}
function dSt2(o){const cd=cityDraw(o);if(cd&&o.k!='hut')return;if(o.k!='hut')return dStBase(o);if(!cd&&!sprHut(o)){ctx.save();ctx.translate(o.x,o.y);{const sc=[1.75,1.95,2.15][(o.lv||1)-1];ctx.scale(sc,sc)}ctx.translate(-o.x,-o.y);dStBase(o);ctx.restore()}
const occ=G.ag.some(a=>a.alive&&a._sl&&a._h===o&&clock-a._t>=.9);if(occ){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(o.x+18,o.y-14,1,o.x+18,o.y-14,34);g.addColorStop(0,'rgba(255,200,90,.35)');g.addColorStop(1,'rgba(255,200,90,0)');ctx.fillStyle=g;ctx.fillRect(o.x-20,o.y-50,80,70);ctx.restore();ctx.fillStyle='#fff';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText('z',o.x+30,o.y-46-Math.sin(clock*3)*2);ctx.font='bold 15px sans-serif';ctx.fillText('Z',o.x+40,o.y-58-Math.sin(clock*3+1)*2)}}
function dBush(o){if(o.pet){dPet(o);return}sh(o.x,o.y+1,9);ctx.fillStyle=['#3a8a3f','#2d7a38','#9a7a2a','#7f9d86'][season()];[[-5,0,6],[5,0,6],[0,-4,6]].forEach(c=>{ctx.beginPath();ctx.arc(o.x+c[0],o.y+c[1],c[2],0,7);ctx.fill()});ctx.fillStyle='#e0334a';for(let i=0;i<Math.floor(o.fr);i++){ctx.beginPath();ctx.arc(o.x-5+i*3.4,o.y-3+(i%2)*3,1.7,0,7);ctx.fill()};}
function buildGround(){const s=season(),w=W/2|0,h=H0/2|0;GR=document.createElement('canvas');GR.width=w;GR.height=h;const g=GR.getContext('2d'),im=g.createImageData(w,h),d=im.data,GA=[[[96,162,62],[74,138,52]],[[88,156,58],[68,130,48]],[[168,140,62],[140,116,50]],[[176,196,184],[150,174,160]]][s],cx=(CX+15)/2,cy=(CY+35)/2;
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=landN(x*2,y*2),f=hs(x,y),c=hs(x>>2,y>>2),i=(y*w+x)*4;let r,gg,b;
if(n>1.35){const t=Math.min(1,(n-1.35)/.6);r=22-t*8+f*6;gg=88-t*28+f*8;b=138-t*28+f*10}
else if(n>1.12){const t=(n-1.12)/.23;r=40-t*18+f*8;gg=140-t*50+f*10;b=182-t*44+f*10}
else if(n>1.03){const t=(n-1.03)/.09,ca=Math.sin(x*.9+y*.6)*Math.sin(y*.8-x*.4)>.55?1:0;r=70-t*30+ca*60;gg=190-t*50+ca*50;b=200-t*18+ca*35}
else if(n>.985){const fo=f>.35||c>.7;r=fo?238:214;gg=fo?250:240;b=fo?244:232}
else if(n>.93+c*.03){r=186+f*14;gg=166+f*14;b=116+f*12}
else if(n>.9+c*.04){r=f<.2?205:232;gg=f<.2?182:212;b=f<.2?122:152}
else{const q=Math.hypot(x-cx,y-cy)<(34+c*10)*[1,1.2,1.5,1.8][G.stage||0],k=q&&c>.35?[150,112,72]:c>.5?GA[0]:GA[1];[r,gg,b]=k;if(!q){const bv=bioV(x*2,y*2)+(f-.5)*.1;if(bv>BIO[7]){r*=.78;gg*=.86;b*=.74}else if(bv<BIO[6]){const st=c>.62?1:0;r=r*.35+(st?150:122)*.65;gg=gg*.35+(st?148:118)*.65;b=b*.35+(st?140:104)*.65}else{r+=16;gg+=12;b-=4}}if(f>.93){r+=22;gg+=26;b+=12}else if(f<.06){r-=24;gg-=26;b-=14}if(!q&&f>.996)[r,gg,b]=pick([[230,70,90],[240,190,60],[170,110,220],[110,170,255]])}
d[i]=r;d[i+1]=gg;d[i+2]=b;d[i+3]=255}g.putImageData(im,0,0)}
function treeSpr(pi,bk){const k=pi+'|'+bk;if(TSPR[k])return TSPR[k];const s=(.45+bk/8*.55)*1.45,SS=2,c=TP3[pi],cw=Math.ceil(72*s),ch=Math.ceil(66*s),ox=cw/2,oy=ch-12*s,cn=document.createElement('canvas');cn.width=cw*SS;cn.height=ch*SS;const g=cn.getContext('2d');g.scale(SS,SS);const x=ox,y=oy,sw=0;
g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x,y+2,17*s,6.8*s,0,0,7);g.fill();g.fillStyle='rgba(0,0,0,.13)';g.beginPath();g.ellipse(x+7*s,y+3,24*s,7*s,0,0,7);g.fill();
g.fillStyle='#4a2f1a';g.fillRect(x-4*s,y-16*s,8*s,17*s);g.fillStyle='#7a5230';g.fillRect(x-4*s,y-16*s,2.6*s,17*s);g.fillStyle='#33200f';g.fillRect(x+1.6*s,y-16*s,2.4*s,17*s);
g.fillStyle='#4a2f1a';g.beginPath();g.moveTo(x-7*s,y+1);g.quadraticCurveTo(x-3*s,y-4*s,x-3*s,y-6*s);g.lineTo(x+3*s,y-6*s);g.quadraticCurveTo(x+3*s,y-4*s,x+7*s,y+1);g.fill();
g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=.8*s;g.beginPath();for(let i=0;i<3;i++){g.moveTo(x-1.5*s+i*2*s,y-14*s);g.lineTo(x-1.8*s+i*2*s,y-4*s)}g.stroke();
KK.forEach(p=>{g.fillStyle='#10190d';g.beginPath();g.arc(x+p[0]*s+sw,y+p[1]*s+1.5*s,(p[2]+1.6)*s,0,7);g.fill()});
KK.forEach((p,i)=>{const r=(p[2]+.5)*s;g.save();g.translate(x+p[0]*s+sw*(1+i*.15),y+p[1]*s);g.scale(r,r);g.fillStyle=tg(g,c);g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()});
for(let i=0;i<26;i++){const u=Math.sin((pi*37+3)*12.9+i*78.2)*43758.5,v=Math.sin((bk*11+5)*7.3+i*37.1)*24634.6,px=(u-Math.floor(u))*34-17,py=(v-Math.floor(v))*30-40;g.fillStyle=i%4==0?'rgba(255,255,230,.35)':i%3?c[2]:c[0];g.fillRect(Math.round(x+px*s+sw),Math.round(y+py*s),3*s,2.4*s)}
return TSPR[k]={cn,ox,oy,cw,ch}}
function dTree3(o){const bk=Math.round(Math.min(1,o.age)*8),pi=season()==3?3:season()==2?((o.v|0)+2)%3:(o.v|0),sp=treeSpr2((o.v|0)%3,season(),bk),s=(.45+bk/8*.55)*1.45,sw=Math.sin(clock*1.3+o.x)*1.2,x=o.x,y=o.y;
const fd=OCC.find(q=>Math.abs(q.x-x)<36*s&&q.y<y-2&&y-q.y<72*s);if(fd)ctx.globalAlpha=fd.k?.42:.68;ctx.imageSmoothingEnabled=true;ctx.drawImage(sp.cn,x-sp.ox+sw,y-sp.oy,sp.cw,sp.ch);
for(let i=0;i<Math.floor(o.fr);i++){const fx=x+(i-1)*9*s+sw,fy=y-24*s+(i%2)*7*s;ctx.fillStyle='#b72323';ctx.beginPath();ctx.arc(fx,fy,2.3*s,0,7);ctx.fill();ctx.fillStyle='#ff6a5a';ctx.beginPath();ctx.arc(fx-.6*s,fy-.7*s,1*s,0,7);ctx.fill()}ctx.globalAlpha=1}
function dPbase(a){const k=a.kid,s=k?.62:1.05,x=a.x,y=a.y-(mntd(a)?17:0),seat=mntd(a),sl=a.act=='sleep'&&a.ph==2,mv=a.act&&a.ph==0,f=a.sex=='f',tt=clock*14+a.id,bob=mv?Math.sin(tt)*1.1:0,fc=a.face||1,
SK=['#f4cfa8','#dfae80','#bd8355','#8f5e3b'][(a.id*7)%4],HR=['#2b1a10','#5a3418','#a5651f','#171720','#c9a24a'][(a.id*3)%5],TS=season()==3&&!k?['#7a4636','#3f5576','#56683f','#6b4466'][a.id%4]:f?['#e0728f','#d9534f','#9b6fd1','#3fa7a0'][a.id%4]:['#5e8bb8','#c49a5c','#8e6bb0','#4a9a5a'][a.id%4],PN=f?'#6a4a8a':'#46566e';
if(!seat)sh(x,y,7*s);
if(sl&&sprSleep(a,x,y,s,k,TS,HR)){}else if(sl){ctx.fillStyle='#e8e2d0';ctx.beginPath();ctx.ellipse(x-9*s,y-3*s,5*s,3.4*s,0,0,7);ctx.fill();ctx.fillStyle=TS;ctx.beginPath();ctx.ellipse(x,y-3*s,10*s,4.4*s,0,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x+2*s,y-1.6*s,8*s,2.4*s,0,0,7);ctx.fill();
ctx.fillStyle=SK;ctx.beginPath();ctx.arc(x-9*s,y-4*s,3.8*s,0,7);ctx.fill();ctx.fillStyle=HR;ctx.beginPath();ctx.arc(x-9.6*s,y-5*s,3.8*s,Math.PI*.9,Math.PI*1.9);ctx.fill();ctx.fillStyle='#fff';ctx.font='bold 11px sans-serif';ctx.fillText('z',x+4,y-12-Math.sin(clock*3)*2);ctx.font='8px sans-serif';ctx.fillText('z',x+11,y-18-Math.sin(clock*3+1)*2)}
else if(seat&&sprR(a,a.x,a.y,s,mv,HR)){}else if(!seat&&sprP(a,x,y,s,mv,f,k,TS,HR)){}else{const sw=seat?0:(mv?Math.sin(tt)*3.2:0);
for(const i of[-1,1]){const ex=x+i*2*s+(i>0?-sw:sw);ctx.strokeStyle=PN;ctx.lineWidth=2.7*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+i*2*s,y-8*s);ctx.lineTo(ex+(seat?fc*3*s:0),y-(seat?4:1.4)*s);ctx.stroke();ctx.fillStyle='#3a2a1a';ctx.beginPath();ctx.ellipse(ex+(seat?fc*3*s:0)+fc*.8*s,y-(seat?3.2:.6)*s,2.5*s,1.4*s,0,0,7);ctx.fill()}
ctx.lineCap='butt';ctx.strokeStyle=TS;ctx.lineWidth=2.3*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-4.6*s,y-16.5*s+bob);ctx.lineTo(x-5.2*s+sw*.6,y-9.5*s);ctx.stroke();
ctx.fillStyle=TS;ctx.beginPath();ctx.roundRect?ctx.roundRect(x-4.9*s,y-18.8*s+bob,9.8*s,11.8*s,3.6*s):ctx.rect(x-4.9*s,y-18.8*s+bob,9.8*s,11.8*s);ctx.fill();
ctx.fillStyle='rgba(0,0,0,.17)';ctx.fillRect(x+fc*.6*s,y-18.5*s+bob,4*s,11*s);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(x-4.2*s,y-18.2*s+bob,2*s,8*s);ctx.fillStyle='#3a2a1a';ctx.fillRect(x-4.9*s,y-9.4*s+bob,9.8*s,1.6*s);
ctx.strokeStyle=TS;ctx.lineWidth=2.3*s;ctx.beginPath();ctx.moveTo(x+4.6*s,y-16.5*s+bob);ctx.lineTo(x+5.2*s-sw*.6,y-9.5*s);ctx.stroke();ctx.fillStyle=SK;ctx.beginPath();ctx.arc(x-5.2*s+sw*.6,y-9*s,1.4*s,0,7);ctx.arc(x+5.2*s-sw*.6,y-9*s,1.4*s,0,7);ctx.fill();ctx.lineCap='butt';
if(a.pg>=0){ctx.fillStyle=TS;ctx.beginPath();ctx.arc(x+fc*3*s,y-11*s+bob,4.3*s,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.arc(x+fc*4*s,y-10*s+bob,3*s,0,7);ctx.fill()}
const hy=y-24*s+bob;if(f&&!k){ctx.fillStyle=HR;ctx.fillRect(x-5*s,hy,3*s,9*s);ctx.fillRect(x+2*s,hy,3*s,9*s)}
ctx.fillStyle=SK;ctx.beginPath();ctx.arc(x,hy+.4*s,4.2*s,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.1)';ctx.beginPath();ctx.arc(x+fc*1.4*s,hy+1*s,3.2*s,-.6,2.2);ctx.fill();
ctx.fillStyle=HR;ctx.beginPath();ctx.arc(x,hy-.4*s,4.7*s,Math.PI*.95,Math.PI*2.05);ctx.fill();ctx.fillRect(x-4.7*s,hy-1.5*s,3.2*s,2.2*s);
if(!f&&!k){ctx.fillStyle=HR;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(x+fc*.5*s,hy+2.8*s,3.1*s,.15,Math.PI-.15);ctx.fill();ctx.globalAlpha=1}
const bkv=bk_(a,mv);if(bkv){ctx.fillStyle=HR;ctx.beginPath();ctx.arc(x,hy+.8*s,4.4*s,0,7);ctx.fill()}else{ctx.fillStyle='#1c1410';ctx.fillRect(x+fc*1.5*s-.7*s,hy+.2*s,1.4*s,1.5*s);ctx.fillRect(x+fc*-.6*s-.7*s,hy+.2*s,1.4*s,1.5*s);ctx.fillStyle='rgba(230,110,110,.5)';ctx.fillRect(x+fc*2.4*s,hy+1.9*s,1.6*s,1*s)}if(k&&!bkv){ctx.fillStyle='rgba(255,140,140,.45)';ctx.beginPath();ctx.arc(x-fc*1.6*s,hy+2*s,1*s,0,7);ctx.fill()}acc(a,x,hy,s,fc,bob,y)}
if(a.sick>0){ctx.fillStyle='#7ddc5a';ctx.beginPath();ctx.arc(x,y-34*s,3,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x-.6,y-35.5*s,1.2,3)}
if(a.thought&&clock-a.tt<5.5){const cv_=a.thought.startsWith('💬'),se=a.id==SELID;if(cv_||se||SHOWTH)BUB.push({x:x,y:y-52*s,t:a.thought,pr:se?0:cv_?1:2})}}
function dPet(p){if(p.rd&&p.rd.alive&&p.rd.mt===p&&mntd(p.rd)&&SPR.ok&&SPR.on&&SPR.px.r)return;const ri0=!!(p.rd&&p.rd.alive&&p.rd.mt===p&&p.tame),s=(p.age<3?.75:(ri0?1.95:1.45))*.68,x=p.x,y=p.y,h=p.h,mv=p.mv,t=clock*(mv?12:3)+p.id,bob=mv?Math.sin(t*2):0,sw=mv?Math.sin(t*2)*3:0,fl=Math.sin(t*(mv?2:1))*.18,
A=`hsl(${h},58%,50%)`,D=`hsl(${h},58%,30%)`,Lc=`hsl(${(h+55)%360},80%,66%)`,Bl=`hsl(${h},50%,70%)`,ri=p.rd&&p.rd.alive&&p.rd.mt===p&&p.tame;
sh(x,y,10*s);ctx.save();ctx.translate(x,y);ctx.scale(p.f*s,s);ctx.shadowColor=`hsla(${h},90%,60%,.5)`;ctx.shadowBlur=7;
ctx.strokeStyle='#9a6a1c';ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-3,-6);ctx.lineTo(-3+sw,0);ctx.lineTo(-1+sw,0);ctx.moveTo(3,-6);ctx.lineTo(3-sw,0);ctx.lineTo(5-sw,0);ctx.stroke();
ctx.fillStyle=D;ctx.beginPath();ctx.moveTo(-9,-14+bob);ctx.lineTo(-17,-19+bob);ctx.lineTo(-10,-9+bob);ctx.fill();
ctx.fillStyle=A;ctx.beginPath();ctx.ellipse(0,-12+bob,10,9.5,0,0,7);ctx.fill();ctx.fillStyle=Bl;ctx.beginPath();ctx.ellipse(2.5,-9+bob,6,5,0,0,7);ctx.fill();
ctx.fillStyle=D;ctx.strokeStyle=Lc;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(-4,-13+bob,6.5,5.4,-.3+fl,0,7);ctx.fill();ctx.stroke();
ctx.fillStyle=A;ctx.beginPath();ctx.ellipse(8,-20+bob,5,4.6,0,0,7);ctx.fill();ctx.fillStyle=Lc;ctx.beginPath();ctx.moveTo(11,-21+bob);ctx.lineTo(21,-19+bob);ctx.lineTo(11,-17.4+bob);ctx.fill();
ctx.fillStyle=D;ctx.beginPath();ctx.moveTo(4,-23+bob);ctx.lineTo(2,-31+bob);ctx.lineTo(6.5,-24.5+bob);ctx.lineTo(8,-32+bob);ctx.lineTo(10,-24+bob);ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(9.4,-21+bob,1.5,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(9.9,-21+bob,.8,0,7);ctx.fill();
if(p.tame){ctx.strokeStyle='#e0455a';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(5,-17+bob,4,.3,2.2);ctx.stroke()}
if(ri){ctx.fillStyle='#b23a3a';ctx.fillRect(-4,-22+bob,9,4);ctx.fillStyle='#e8c43a';ctx.fillRect(-4,-19+bob,9,1)}
if(p.tame&&clock-p.ld<25){ctx.fillStyle='#8b5a2b';ctx.beginPath();ctx.ellipse(-8,-9+bob,4,5,0,0,7);ctx.fill();ctx.fillStyle='#a8743a';ctx.beginPath();ctx.ellipse(-3,-6+bob,3.2,4,0,0,7);ctx.fill()}
ctx.restore();if(p.tame&&p.hu<30){ctx.fillStyle='#ff4a4a';ctx.font='bold 14px sans-serif';ctx.fillText('!',x-3,y-48*s*.8)}}
function dP(a){if(a.act=='preso')return;const h=a._h;if(h&&a._t!=null){const sl=!!a._sl,t=clock-a._t;
if(sl&&t>=.9)return;
if(sl||(a._wi&&t<.9)){const u=Math.min(1,t/.9),p=sl?u:1-u,dr={x:h.x,y:h.y+8},f=Object.create(a);f.x=a.x+(dr.x-a.x)*p;f.y=a.y+(dr.y-a.y)*p;f.act='walk';f.ph=0;f.mt=null;f.face=dr.x>=a.x?1:-1;ctx.save();ctx.globalAlpha=sl?1-p*.9:.1+.9*(1-p);dPbase(f);ctx.restore();return}}
dPbase(a)}
function draw(){if(FOL!=null){const f=G.ag.find(a=>a.id==FOL&&a.alive);if(f){PX=f.x-(innerWidth/2-OX)/S;PY=f.y-(innerHeight/2-OY)/S;clampP()}else FOL=null}{
 const w=cv.width,h=cv.height,hr=H(),b=Math.pow(Math.max(0,Math.sin((hr-6)/12*Math.PI)),.5);
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#1f6f9a';ctx.fillRect(0,0,w,h);
 vw();ctx.setTransform(VS*dpr,0,0,VS*dpr,VX*dpr,VY*dpr);if(GRs!=season()){buildGround();GRs=season()}ctx.imageSmoothingEnabled=false;ctx.drawImage(GR,0,0,W,H0);drawTown();
 const vx0=-VX/VS,vx1=(innerWidth-VX)/VS,vy0=-VY/VS,vy1=(innerHeight-VY)/VS,vis=o=>o.x>vx0-70&&o.x<vx1+70&&o.y>vy0-80&&o.y<vy1+70;
 if(!DEC)DEC=mkDec();
 DEC.forEach(d=>{const x=d.x,y=d.y;if(!vis(d))return;const w=Math.sin(clock*2+d.p*9)*1.2;
  if(d.k<2){ctx.strokeStyle=d.k?'#3d8a3a':'#5aa84a';ctx.lineWidth=1.6;ctx.beginPath();for(let i=-1;i<2;i++){ctx.moveTo(x+i*2,y);ctx.lineTo(x+i*3+w,y-6-(i==0?2:0))}ctx.stroke()}
  else if(d.k==2){ctx.fillStyle='#2f7a35';ctx.fillRect(x-.5,y-5,1.6,5);ctx.fillStyle=['#e0455a','#f2c14a','#c58be0','#6ab0ff'][(d.p*10|0)%4];ctx.fillRect(x-2+w*.3,y-8,4,4);ctx.fillStyle='#fff6a0';ctx.fillRect(x-.5+w*.3,y-6.5,1.5,1.5)}
  else if(d.k==3){ctx.fillStyle='#8c8f8a';ctx.beginPath();ctx.ellipse(x,y,4,2.6,0,0,7);ctx.fill();ctx.fillStyle='#b9bcb4';ctx.fillRect(x-2.5,y-2,3,1.2)}
  else{ctx.fillStyle='#f2ead8';ctx.fillRect(x-.8,y-3,1.8,3);ctx.fillStyle='#d9453a';ctx.beginPath();ctx.ellipse(x,y-3.5,3.2,2,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x-1,y-4.2,1,1)}});
 for(let i=0;i<70;i++){const sx=hs(i,7)*W*1.6-150,sy=hs(i,9)*H0*1.4-150;if(landN(sx,sy)>1.12&&Math.sin(clock*2+i)>.6){ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(sx,sy,2.5,2.5)}}
 if(b>.3){ctx.fillStyle='rgba(0,20,40,.09)';for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(((clock*6+i*210)%(W+400))-200,(i*210)%H0+60,90,38,0,0,7);ctx.fill()}}
 ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=1.4;WV.forEach(v=>{if(landN(v.x,v.y)>1.1){const o=Math.sin(clock+v.x)*4;ctx.beginPath();ctx.moveTo(v.x+o,v.y);ctx.quadraticCurveTo(v.x+o+6,v.y-3,v.x+o+12,v.y);ctx.stroke()}});
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=3+Math.sin(clock*2)*1.2;isl(1.05);ctx.stroke();
const pr=PD.r*(.55+.45*PD.lvl);ctx.fillStyle=PD.lvl<.3?'#8a9a6a':'#4aa8d8';ctx.beginPath();ctx.ellipse(PD.x,PD.y,pr,pr*.65,0,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(PD.x,PD.y,pr*(.4+(clock%2)*.3),pr*.26,0,0,7);ctx.stroke();
 [[-.4,.1],[.3,-.2],[.1,.35]].forEach((p,i)=>{ctx.fillStyle='#3f9a3f';ctx.beginPath();ctx.ellipse(PD.x+p[0]*pr,PD.y+p[1]*pr,5,3,0,0,7);ctx.fill();if(i==0){ctx.fillStyle='#f28ab0';ctx.fillRect(PD.x+p[0]*pr-1,PD.y+p[1]*pr-2,3,3)}});
 for(let i=0;i<7;i++){const an=clock*.05+i*.9,r=1.1+.06*Math.sin(clock*.4+i),fx=CX+Math.cos(an)*RX*rr(an)*r,fy=CY+Math.sin(an)*RY*rr(an)*r;ctx.fillStyle='rgba(8,50,90,.45)';ctx.beginPath();ctx.ellipse(fx,fy,8,2.8,an+1.57,0,7);ctx.fill()}
 OCC=G.st.filter(o=>(o.k=='hut'||o.k=='civ'||o.k=='fire')&&vis(o)).concat(G.ag.filter(a=>a.alive&&vis(a)));const it=[...G.trees.filter(vis).map(o=>({y:o.y,f:()=>dTree3(o)})),...G.bush.filter(vis).map(o=>({y:o.y,f:()=>dBush(o)})),...G.st.filter(vis).map(o=>({y:o.y,f:()=>dSt2(o)})),...G.ore.filter(vis).map(o=>({y:o.y,f:()=>dOre(o)})),...G.an.filter(vis).map(o=>({y:o.y,f:()=>{if(!deerDraw(o))dAn(o)}})),...G.ag.filter(a=>a.alive).map(a=>({y:a.y,f:()=>dP(a)}))].sort((p,q)=>p.y-q.y);it.forEach(o=>o.f());smokeFx(vis);nightShip();visitShip();
 {const sp=G.ship;if(sp){const x=sp.x,y=sp.y+Math.sin(clock*2)*1.5;ctx.fillStyle='#5a3a1e';ctx.beginPath();ctx.moveTo(x-34,y-8);ctx.quadraticCurveTo(x,y+20,x+34,y-8);ctx.fill();ctx.fillStyle='#c0392b';ctx.fillRect(x-30,y-10,60,3);ctx.fillStyle='#4a2f1a';ctx.fillRect(x-9,y-52,2.5,44);ctx.fillRect(x+10,y-44,2.5,36);ctx.fillStyle='#f4efe0';ctx.beginPath();ctx.moveTo(x-7,y-50);ctx.lineTo(x-7,y-14);ctx.lineTo(x-30,y-16);ctx.fill();ctx.beginPath();ctx.moveTo(x+13,y-42);ctx.lineTo(x+13,y-14);ctx.lineTo(x+32,y-16);ctx.fill();ctx.fillStyle='#e8c43a';ctx.fillRect(x-9,y-58,10,6)}}
 const bt=G.boat;if(bt){ctx.fillStyle='#8a5a2e';ctx.beginPath();ctx.moveTo(bt.x-18,bt.y-6);ctx.quadraticCurveTo(bt.x,bt.y+14,bt.x+18,bt.y-6);ctx.fill();ctx.fillStyle='#f4efe0';ctx.beginPath();ctx.moveTo(bt.x,bt.y-8);ctx.lineTo(bt.x,bt.y-34);ctx.lineTo(bt.x+13,bt.y-10);ctx.fill()}
 G.fx=G.fx.filter(f=>clock-f.t<2);G.fx.forEach(f=>{ctx.globalAlpha=1-(clock-f.t)/2;ctx.font='16px sans-serif';ctx.fillText(f.e,f.x,f.y-(clock-f.t)*14);ctx.globalAlpha=1});
 if(G.w!='sol'&&season()!=3){ctx.strokeStyle='rgba(190,215,235,.55)';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<400;i++){const x=((i*57+clock*(G.w=='chuva'?30:70))%(W+160))-80,y=((i*89+clock*260)%(H0+160))-80;ctx.moveTo(x,y);ctx.lineTo(x-4,y+11)}ctx.stroke()}
 trWorld();seasonFx(vx0,vx1,vy0,vy1);ctx.setTransform(1,0,0,1,0,0);
 const na=.62*(1-b)+trEcl()*.55+(G.w=='tempestade'?.28:G.w=='chuva'?.1:0);ctx.fillStyle='rgba(6,12,45,'+na.toFixed(2)+')';ctx.fillRect(0,0,w,h);
 if((hr>17.3&&hr<19.6)||(hr>5&&hr<7.2)){ctx.fillStyle='rgba(255,130,60,.14)';ctx.fillRect(0,0,w,h)}
 if(G.w=='tempestade'&&R()<.02){ctx.fillStyle='rgba(255,255,255,.45)';ctx.fillRect(0,0,w,h)}
 trSky(w,h,b);
 ctx.globalCompositeOperation='lighter';ST('fire').forEach(f=>{if(f.fuel>0){const x=(VX+f.x*VS)*dpr,y=(VY+f.y*VS)*dpr,r=95*VS*dpr,g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,150,50,.5)');g.addColorStop(1,'rgba(255,150,50,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}});nightFx(b);ctx.globalCompositeOperation='source-over';
 ctx2.setTransform(1,0,0,1,0,0);ctx2.clearRect(0,0,c2.width,c2.height);const q=DP2;ctx2.font=(11*q)+'px system-ui,sans-serif';
 const cx0=c2.width/2,cy0=c2.height/2,used=[],MXB=SHOWTH?8:4;BUB.splice(0).map(b=>{b.sx=(VX+b.x*VS)*q;b.sy=(VY+b.y*VS)*q;b.k=b.pr*1e6+Math.hypot(b.sx-cx0,b.sy-cy0);return b}).sort((u,v)=>u.k-v.k).forEach(b=>{if(used.length>=MXB)return;const t=b.t,w=ctx2.measureText(t).width+10*q,sx=b.sx,sy=b.sy,bx=Math.max(4,Math.min(c2.width-w-4,sx-w/2)),bh=17*q;if(sy<-bh||sy>c2.height)return;if(used.some(u=>bx<u[0]+u[2]+3*q&&u[0]<bx+w+3*q&&sy<u[1]+bh+2*q&&u[1]<sy+bh+2*q))return;used.push([bx,sy,w]);ctx2.fillStyle='rgba(255,252,240,.95)';ctx2.beginPath();ctx2.roundRect?ctx2.roundRect(bx,sy,w,17*q,7*q):ctx2.rect(bx,sy,w,17*q);ctx2.fill();ctx2.fillStyle='#1d2a33';ctx2.fillText(t,bx+5*q,sy+12.5*q)})}const w=cv.width,h=cv.height,hr=H(),b=Math.pow(Math.max(0,Math.sin((hr-6)/12*Math.PI)),.5);ctx.setTransform(1,0,0,1,0,0);
if(!VIG||VIG.width!=w||VIG.height!=h){VIG=document.createElement('canvas');VIG.width=w;VIG.height=h;const q=VIG.getContext('2d'),g=q.createRadialGradient(w/2,h/2,Math.min(w,h)*.38,w/2,h/2,Math.max(w,h)*.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,12,28,.42)');q.fillStyle=g;q.fillRect(0,0,w,h)}ctx.drawImage(VIG,0,0);
if(!LITE&&hr>7&&hr<17.5&&G.w=='sol'){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x0=w*(.05+i*.27)+Math.sin(clock*.25+i)*18,gg=ctx.createLinearGradient(x0,0,x0+w*.3,h*.8);gg.addColorStop(0,'rgba(255,238,180,.11)');gg.addColorStop(1,'rgba(255,238,180,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.moveTo(x0,0);ctx.lineTo(x0+w*.08,0);ctx.lineTo(x0+w*.36,h*.8);ctx.lineTo(x0+w*.2,h*.8);ctx.fill()}ctx.restore()}
if(b<.35){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<28;i++){const px=hs(i,31)*W*.8+W*.1+Math.sin(clock*.4+i*2)*16,py=hs(i,17)*H0*.7+H0*.15+Math.cos(clock*.35+i)*12;if(landN(px,py)>.88)continue;const sx=(VX+px*VS)*dpr,sy=(VY+py*VS)*dpr,al=.5+.5*Math.sin(clock*2.2+i*1.7),r=2.2*dpr*VS;ctx.fillStyle='rgba(255,240,120,'+(.14*al*(1-b)).toFixed(3)+')';ctx.beginPath();ctx.arc(sx,sy,r*3.4,0,7);ctx.fill();ctx.fillStyle='rgba(255,250,170,'+(.9*al*(1-b)).toFixed(3)+')';ctx.beginPath();ctx.arc(sx,sy,r*.7,0,7);ctx.fill()}ctx.restore()}
else if(!LITE&&G.w=='sol'){ctx.fillStyle='rgba(255,255,230,.5)';for(let i=0;i<22;i++){const px=((hs(i,5)*W*1.2+clock*(6+i%5))%W),py=hs(i,8)*H0*.8+H0*.1+Math.sin(clock*.8+i)*10;if(landN(px,py)>.9)continue;ctx.fillRect((VX+px*VS)*dpr,(VY+py*VS)*dpr,1.6*dpr,1.6*dpr)}};ctx.setTransform(VS*dpr,0,0,VS*dpr,VX*dpr,VY*dpr);ctx.lineCap='round';
for(let i=0;i<2;i++){const u=(clock*.12+i*.5)%1;ctx.strokeStyle='rgba(255,255,255,'+(.3*(1-u)).toFixed(2)+')';ctx.lineWidth=2.2;isl(1.07+u*.07);ctx.stroke()}
ctx.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<90;i++){const gx=hs(i,41)*W*1.5-250,gy=hs(i,43)*H0*1.4-200;if(landN(gx,gy)>1.12&&Math.sin(clock*3+i*1.3)>.8)ctx.fillRect(gx,gy,2.6,1.6)}ctx.setTransform(1,0,0,1,0,0);
if(!G)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.textAlign='center';
for(const a of G.ag){if(!a.alive||inHut(a))continue;const s=a.id==SELID;const fvp=a.id===G.fav;if(!(s||NPM==2||fvp))continue;const sx=(VX+a.x*VS)*dpr,sy=(VY+(a.y-(mntd(a)?50:38))*VS)*dpr;if(sx<-60||sy<-60||sx>cv.width+60||sy>cv.height+60)continue;
if(s){ctx.strokeStyle='#ffe04a';ctx.lineWidth=2*dpr;ctx.beginPath();ctx.ellipse((VX+a.x*VS)*dpr,(VY+a.y*VS)*dpr,16*VS*dpr,6*VS*dpr,0,0,7);ctx.stroke()}
const u=dpr*Math.min(1.3,Math.max(.85,VS*.55));ctx.font='bold '+(s?12:10)*u+'px system-ui,sans-serif';ctx.lineWidth=3*u;ctx.strokeStyle='rgba(0,0,0,.7)';ctx.fillStyle=s?'#ffe04a':'rgba(255,255,255,.88)';const nm_=(fvp?'⭐ ':'')+a.name;ctx.strokeText(nm_,sx,sy);ctx.fillText(nm_,sx,sy);
if(s){ctx.font=9*u+'px system-ui,sans-serif';ctx.fillStyle='#cfe8ff';ctx.lineWidth=2.4*u;ctx.strokeText(ttl(a),sx,sy+11*u);ctx.fillText(ttl(a),sx,sy+11*u)}}
ctx.restore()}
/* ===== v15 · VISUAL: árvores que não escondem a vila, roupas e acessórios, fumaça, folhas, neve, luzes da noite e farol ===== */
let OCC=[],GLOWC=null;
/* lugar de plantar: longe das casas, prédios, lavouras e fogueiras */
const farTown=p=>!G.st.some(s=>(s.k=='hut'||s.k=='civ'||s.k=='farm'||s.k=='fire'||s.k=='cist'||s.k=='pen'||s.k=='cem'||s.k=='est')&&Math.hypot(s.x-p.x,s.y-p.y)<70+(s.r||0)*.8);
/* de costas: andando para cima, mostra o cabelo em vez do rosto */
const bk_=(a,mv)=>!!(mv&&a.ty!=null&&a.ty<a.y-6&&Math.abs(a.tx-a.x)<Math.abs(a.ty-a.y));
/* acessórios: cachecol e gorro no inverno, coroa do líder, quepe do policial, cinto de ouro dos ricos */
function acc(a,x,hy,s,fc,bob,y){const k=a.kid,win=season()==3,rich=!k&&G.eco&&(a.w||0)>avgW()*2.5,cl3=['#c0392b','#e0b84a','#2e86c1','#8e44ad'][a.id%4];
 if(rich){ctx.fillStyle='#e8c43a';ctx.fillRect(x-4.9*s,y-9.4*s+bob,9.8*s,1.6*s);ctx.fillStyle='#fff3a0';ctx.fillRect(x-.8*s,y-9.3*s+bob,1.6*s,1.4*s)}
 if(win){ctx.fillStyle=cl3;ctx.fillRect(x-4.4*s,hy+3.9*s,8.8*s,2.2*s);ctx.fillRect(x-fc*3.6*s-1*s,hy+5*s,2*s,4.2*s)}
 if(G.leader===a.id){ctx.fillStyle='#f2c230';ctx.beginPath();ctx.moveTo(x-4*s,hy-3.6*s);ctx.lineTo(x-4*s,hy-7.6*s);ctx.lineTo(x-2*s,hy-5.4*s);ctx.lineTo(x,hy-8.4*s);ctx.lineTo(x+2*s,hy-5.4*s);ctx.lineTo(x+4*s,hy-7.6*s);ctx.lineTo(x+4*s,hy-3.6*s);ctx.closePath();ctx.fill();ctx.fillStyle='#d9453a';ctx.fillRect(x-.7*s,hy-5.6*s,1.4*s,1.4*s)}
 else if(a.job=='policial'&&!k){ctx.fillStyle='#24345e';ctx.beginPath();ctx.arc(x,hy-1.2*s,4.8*s,Math.PI,Math.PI*2);ctx.fill();ctx.fillRect(x+(fc>0?0:-6.5*s),hy-1.6*s,6.5*s,1.5*s);ctx.fillStyle='#e8c43a';ctx.fillRect(x-.8*s,hy-4.6*s,1.6*s,1.6*s)}
 else if(win){ctx.fillStyle=cl3;ctx.beginPath();ctx.arc(x,hy-1*s,5*s,Math.PI,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,hy-6.2*s,1.6*s,0,7);ctx.fill()}}
/* fumaça das chaminés: de manhã cedo, ao anoitecer e no frio */
function smokeFx(vis){const hr=H(),on=hr<9||hr>16.5||TP()<14;if(!on)return;ctx.fillStyle='rgba(225,225,225,1)';
 for(const o of G.st){if(o.k!='hut'||((o.lv||1)<2&&!(SPR.ok&&SPR.on))||!vis(o))continue;const hg=hutGeo(o),cx=hg.cx,cy=hg.cy;if(cx==null)continue;
  for(let i=0;i<4;i++){const u=(clock*.3+i*.25+o.x*.013)%1;ctx.globalAlpha=.32*(1-u);ctx.beginPath();ctx.arc(cx+Math.sin(u*5+o.x)*3.5*u+u*6,cy-u*30,1.8+u*4.5,0,7);ctx.fill()}}ctx.globalAlpha=1}
/* estações: folhas caindo no outono, neve no inverno (mais forte com mau tempo) */
function seasonFx(x0,x1,y0,y1){const s=season(),w=x1-x0,h=y1-y0;if(w<=0||h<=0)return;
 if(s==2){for(let i=0;i<34;i++){const px=x0+((hs(i,3)*w+clock*(10+i%5)*3+Math.sin(clock+i)*12)%w+w)%w,py=y0+((hs(i,5)*h+clock*(16+i%7))%h),r=clock*2+i;ctx.fillStyle=['#d9822b','#c0392b','#e0b84a'][i%3];ctx.save();ctx.translate(px,py);ctx.rotate(Math.sin(r)*1.2);ctx.beginPath();ctx.ellipse(0,0,3.2,1.6,0,0,7);ctx.fill();ctx.restore()}}
 else if(s==3){const n=G.w!='sol'?220:70,sp=G.w=='tempestade'?60:22;ctx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<n;i++){const px=x0+((hs(i,7)*w+Math.sin(clock*.8+i)*14+clock*(G.w=='tempestade'?40:4))%w+w)%w,py=y0+((hs(i,9)*h+clock*(sp+i%9*2))%h),r=1.6+(i%3)*.8;ctx.fillRect(px,py,r*1.4,r*1.4)}}}
/* luzes da noite (em tela): janelas das casas acesas, prédios e o facho do farol */
function nightFx(b){const nf=cl((1-b)*1.5-.25,0,1);if(nf<=0)return;
 if(!GLOWC){GLOWC=document.createElement('canvas');GLOWC.width=GLOWC.height=64;const q=GLOWC.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,200,110,.9)');g.addColorStop(.4,'rgba(255,170,70,.35)');g.addColorStop(1,'rgba(255,150,50,0)');q.fillStyle=g;q.fillRect(0,0,64,64)}
 const W2=cv.width,H2=cv.height;for(const o of G.st){if(o.k!='hut'&&o.k!='civ')continue;const hg=o.k=='hut'?hutGeo(o):cityGeo(o),wx=hg?hg.wx:o.x,wy=hg?hg.wy:o.y-14,sx=(VX+wx*VS)*dpr,sy=(VY+wy*VS)*dpr,r=(o.k=='hut'?26:34)*VS*dpr;
  if(sx<-r||sy<-r||sx>W2+r||sy>H2+r)continue;ctx.globalAlpha=nf*(o.k=='hut'?(.55+.12*Math.sin(clock*3+o.x)):.5);ctx.drawImage(GLOWC,sx-r,sy-r,2*r,2*r)}
 ctx.globalAlpha=1;const f=G.st.find(c=>c.t=='farol'&&!c.prog);if(f){const fg=cityGeo(f),sx=(VX+(fg?fg.wx:f.x)*VS)*dpr,sy=(VY+(fg?fg.wy:f.y-88)*VS)*dpr,L2=780*VS*dpr,an=Math.atan2(f.y-CY,f.x-CX)+Math.sin(clock*.45)*.72;ctx.save();ctx.translate(sx,sy);ctx.rotate(an);const g=ctx.createLinearGradient(0,0,L2,0);g.addColorStop(0,'rgba(255,245,190,'+(.5*nf).toFixed(2)+')');g.addColorStop(.3,'rgba(255,245,190,'+(.2*nf).toFixed(2)+')');g.addColorStop(1,'rgba(255,245,190,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(L2,-L2*.15);ctx.lineTo(L2,L2*.15);ctx.closePath();ctx.fill();ctx.restore();ctx.globalAlpha=nf;ctx.drawImage(GLOWC,sx-30*VS*dpr,sy-30*VS*dpr,60*VS*dpr,60*VS*dpr);ctx.globalAlpha=1}}
/* clareira: os moradores cortam aos poucos as árvores coladas nas casas e prédios (viram madeira) */
function clearTown(){const bs=G.st.filter(s=>s.k=='hut'||s.k=='civ'||s.k=='fire');if(!bs.length)return;let n=0;
 G.trees=G.trees.filter(t=>{if(n>=3)return true;const near=bs.some(b=>Math.abs(b.x-t.x)<(b.r||30)*.85+10&&t.y-b.y>-(b.r||30)*.5&&t.y-b.y<45);if(near&&R()<.5){n++;G.wood+=2;return false}return true});
 if(n&&G.day-(G.clrL||-99)>=20){G.clrL=G.day;L('🪓 Os moradores abriram uma clareira em volta das casas.')}}

/* ===== v16 · SPRITES: personagens e casas desenhados em pixel art (folhas 4×4 de 32×32); roupa, cabelo e telhado são pintados por código. Sem as imagens, volta ao desenho antigo ===== */
const SPR={ok:0,n:0,img:{},px:{},cache:{},on:1};try{SPR.on=localStorage.getItem('naufrago_spr')!='0'}catch(e){}
(function(){for(const k in SPRSRC){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const q=c.getContext('2d');q.drawImage(im,0,0);SPR.px[k]=q.getImageData(0,0,c.width,c.height);SPR.img[k]=c;if(++SPR.n==Object.keys(SPRSRC).length)SPR.ok=1};im.src=SPRSRC[k]}})();
const hexRGB=h=>{h=String(h).replace('#','');if(h.length==3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255]};
/* pinta uma folha: pessoas (pele intacta, cabelo e roupa recoloridos) ou casa (telhado e parede) */
function sprTint(key,A,B,dark){const id=key+'|'+A+'|'+B+'|'+(dark||0);if(SPR.cache[id])return SPR.cache[id];const src=SPR.px[key];if(!src)return null;const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const q=c.getContext('2d'),d=q.createImageData(src.width,src.height),s=src.data,o=d.data,a=hexRGB(A),b=hexRGB(B),dk=dark?.68:1;
 for(let i=0;i<s.length;i+=4){let r=s[i],g=s[i+1],bl=s[i+2];const al=s[i+3];if(!al){o[i+3]=0;continue}const lum=.3*r+.59*g+.11*bl,mx=Math.max(r,g,bl),mn=Math.min(r,g,bl),sat=mx-mn;
  if(key=='h'){const fy=((i>>2)/src.width|0)%32;if(fy<9&&sat<=14&&lum>=70){}else if(bl>=r+6&&lum<95){const k=.5+.5*lum/62;r=a[0]*k;g=a[1]*k;bl=a[2]*k}else if(sat<=14&&lum>=78){const k=.62+.38*lum/118;r=b[0]*k;g=b[1]*k;bl=b[2]*k}}
  else if(!(r-bl>=50&&lum>150)){if(r>bl+10&&r>=g&&sat>=14&&lum<150&&lum>=28&&!((key=='zw'||key=='zf')&&((i>>2)/src.width|0)%32>=17)){const k=lum/88;r=b[0]*k;g=b[1]*k;bl=b[2]*k}else if(key!='r'&&sat<=14&&lum>=30&&!(key[0]=='z'&&lum>185)){const k=lum/92;r=a[0]*k;g=a[1]*k;bl=a[2]*k}}
  o[i]=Math.min(255,r*dk);o[i+1]=Math.min(255,g*dk);o[i+2]=Math.min(255,bl*dk);o[i+3]=al}
 q.putImageData(d,0,0);SPR.cache[id]=c;return c}
/* pessoa: direção (0 frente, 1 esquerda, 2 direita, 3 costas), 4 quadros de caminhada; acessórios por cima */
/* pose do morador: 'zw' homem cortando/pescando, 'zf' mulher plantando/colhendo, 'zt' sentado, 'zs' dormindo */
function poseOf(a,mv,f,k){if(mv||k||!SPR.px.zw)return null;const ac=a.act,sd=a._dir==1||a._dir==2||a.face!=null;
 if(!f&&ac=='chop')return{k:'zw',r:1,side:1};if(!f&&ac=='fish')return{k:'zw',r:3,side:1};if(f&&(ac=='plant'||ac=='farm'))return{k:'zf',r:1,side:1};if(f&&ac=='forage')return{k:'zf',r:2,side:0};
 if(['rest','chat','talk','celebrate','eat','drink'].includes(ac))return(ac=='chat'||ac=='talk')?{k:'zt',r:f?3:1,side:1}:{k:'zt',r:f?2:0,side:0};return null}
function sprPose(a,x,y,s,pz,TS,HR){const sh_=sprTint(pz.k,TS,HR);if(!sh_)return false;const sc=s*1.08,fr=((clock*(pz.k=='zt'?2:6)+a.id)|0)%4,fl=pz.side&&(a.face||1)>0;sh(x,y,7*s);
 ctx.save();ctx.translate(x,y);if(fl)ctx.scale(-1,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(sh_,fr*32,pz.r*32,32,32,-16*sc,-31*sc,32*sc,32*sc);ctx.restore();
 if(pz.k!='zs')acc(a,x,y-(pz.k=='zt'?19:24)*sc,s*1.25,pz.side?(a.face||1):1,0,y-2*sc);return true}
function sprSleep(a,x,y,s,k,TS,HR){if(!SPR.ok||!SPR.on||!SPR.px.zs)return false;const sh_=sprTint('zs',TS,HR);if(!sh_)return false;const sc=s*1.08,fr=((clock*1.5+a.id)|0)%4;ctx.imageSmoothingEnabled=false;ctx.drawImage(sh_,fr*32,(k?2:0)*32,32,32,x-16*sc,y-29*sc,32*sc,32*sc);
 ctx.fillStyle='#fff';ctx.font='bold 8px sans-serif';ctx.fillText('z',x+6,y-22*sc-Math.sin(clock*3)*2);ctx.font='6px sans-serif';ctx.fillText('z',x+11,y-27*sc-Math.sin(clock*3+1)*2);return true}
function sprP(a,x,y,s,mv,f,k,TS,HR){if(!SPR.ok||!SPR.on)return false;{const pz=poseOf(a,mv,f,k);if(pz&&sprPose(a,x,y,s,pz,TS,HR))return true}const key=k?(f||!SPR.px.b?'k':'b'):f?'f':'m',sh_=sprTint(key,TS,HR);if(!sh_)return false;
 if(mv&&a.tx!=null){const dx=a.tx-a.x,dy=a.ty-a.y;if(Math.abs(dx)+Math.abs(dy)>3)a._dir=Math.abs(dx)>Math.abs(dy)*.8?(dx<0?1:2):(dy<0?3:0)}else if(a._dir==3)a._dir=0;
 const d=a._dir||0,fr=mv?((clock*7+a.id)|0)%4:0,sc=s*1.08;ctx.imageSmoothingEnabled=false;ctx.drawImage(sh_,fr*32,d*32,32,32,x-16*sc,y-31*sc,32*sc,32*sc);
 if(a.pg>=0){ctx.fillStyle=TS;ctx.beginPath();ctx.ellipse(x+(d==1?-3:d==2?3:0)*sc,y-12*sc,3.4*sc,3*sc,0,0,7);ctx.fill()}
 acc(a,x,y-24*sc,s*1.25,d==1?-1:d==2?1:(a.face||1),0,y-2*sc);return true}
/* casa: telhado e parede conforme o nível; danificada fica escura */
const HUTC=[['#c29a48','#9c7144'],['#7a4a2e','#8a6440'],['#8a3f30','#a9aba5']],hutS=o=>[2.2,2.4,2.6][(o.lv||1)-1];
function sprHut(o){if(!SPR.ok||!SPR.on)return false;const lv=o.lv||1,c=HUTC[lv-1],sh_=sprTint('h',c[0],c[1],o.hp<50);if(!sh_)return false;const hs=hutS(o);sh(o.x,o.y+4,30);ctx.imageSmoothingEnabled=false;ctx.drawImage(sh_,0,0,32,32,o.x-16*hs,o.y+5-31*hs,32*hs,32*hs);return true}
/* chaminé e janela da casa (para fumaça e luz da noite) */
const hutGeo=o=>{const cg=cityGeo(o);if(cg)return cg;if(SPR.ok&&SPR.on){const hs=hutS(o);return{cx:o.x+11*hs,cy:o.y+5-29*hs,wx:o.x-8*hs,wy:o.y+5-8*hs}}const sc=[1.75,1.95,2.15][(o.lv||1)-1];return{cx:o.x+11.5*sc,cy:o.y-35*sc,wx:o.x+10*sc,wy:o.y-8*sc}};


/* ===== v19 · VISUAL COMPLETO: árvores no estilo das eras, cervo, neve nos telhados, ruas por era e andaimes nas obras ===== */
const TSPR2={},SNOWC={};
/* árvores: 0 pinheiro, 1 carvalho, 2 bétula; cores da estação; neve no inverno */
function treeSpr2(ty,se,bk){const key=ty+'|'+se+'|'+bk;if(TSPR2[key])return TSPR2[key];const s=(.45+bk/8*.55)*1.45,SS=2,cw=Math.ceil(60*s)+4,ch=Math.ceil(80*s)+4,ox=cw/2,oy=ch-6*s-2,cn=document.createElement('canvas');cn.width=cw*SS;cn.height=ch*SS;const g=cn.getContext('2d');g.scale(SS,SS);
 let sd=ty*97+se*13+bk*7+1;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},x=ox,y=oy,px=(c,X,Y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(X),Math.round(Y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))},win=se==3,aut=se==2;
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+3*s,y+1,18*s,6*s,0,0,7);g.fill();
 if(ty==0){px('#3a2616',x-2*s,y-10*s,4*s,11*s);const C=win?['#1c3330','#2b4a45','#3f6660']:['#14302c','#224a40','#3a6e5a'];
  for(let t=0;t<4;t++){const t0=y-8*s-t*13*s,hw=(20-t*4.2)*s,hh=17*s;
   g.fillStyle='#0b1a17';g.beginPath();g.moveTo(x-hw-1,t0+1);g.lineTo(x,t0-hh-1);g.lineTo(x+hw+1,t0+1);g.fill();
   g.fillStyle=C[0];g.beginPath();g.moveTo(x-hw,t0);g.lineTo(x,t0-hh);g.lineTo(x+hw,t0);g.fill();
   g.fillStyle=C[1];g.beginPath();g.moveTo(x-hw*.85,t0-1);g.lineTo(x,t0-hh);g.lineTo(x+hw*.15,t0-1);g.fill();
   for(let i=0;i<9;i++){const u=rr()*2-1,v=rr();px(C[2],x+u*hw*(1-v)*.8-1,t0-v*hh*.9,1.2*s+1,1.4)}
   if(win){g.fillStyle='rgba(240,245,250,.92)';g.beginPath();g.moveTo(x-hw*.7,t0-hh*.25);g.lineTo(x,t0-hh);g.lineTo(x+hw*.5,t0-hh*.3);g.lineTo(x,t0-hh*.55);g.fill()}}}
 else{const bir=ty==2;px(bir?'#d8d2c4':'#3e2a18',x-2.6*s,y-22*s,5.2*s,23*s);if(bir)for(let i=0;i<5;i++)px('#2a2420',x-2.6*s+(i%2)*2*s,y-20*s+i*4*s,2*s,1.2*s);else px('#2a1c10',x+.8*s,y-22*s,1.8*s,23*s);
  const C=win?(bir?['#5a5c58','#7a7c76','#9a9c96']:['#3e413c','#575a52','#74776e']):aut?(bir?['#7a5a14','#b48a22','#e2c04a']:['#5a2c14','#8e4a1e','#c47a30']):(bir?['#2f4a22','#4f7032','#7c9c4c']:['#1e3018','#34502a','#5a7a3c']),R=bir?15:19,cy0=y-(bir?34:32)*s,N=win?22:46,s0=sd;
  for(let i=0;i<N;i++){const an=rr()*6.283,d=Math.sqrt(rr()),r=(3+rr()*3)*s;g.fillStyle='#0c1408';g.beginPath();g.arc(x+Math.cos(an)*d*R*s,cy0+Math.sin(an)*d*R*.8*s+1,r+.8,0,7);g.fill()}
  sd=s0;for(let i=0;i<N;i++){const an=rr()*6.283,d=Math.sqrt(rr()),r=(3+rr()*3)*s,X=x+Math.cos(an)*d*R*s,Y=cy0+Math.sin(an)*d*R*.8*s,lt=(cy0-Y)/(R*s)-(X-x)/(R*s)*.3;g.fillStyle=C[lt>.3?2:lt>-.3?1:0];g.beginPath();g.arc(X,Y,r,0,7);g.fill()}
  for(let i=0;i<30;i++){const an=rr()*6.283,d=rr();px(i%3?C[2]:C[0],x+Math.cos(an)*d*R*s,cy0+Math.sin(an)*d*R*.8*s,1.6,1.2)}
  if(win)for(let i=0;i<14;i++){const an=-1.57+(rr()-.5)*2.4,d=.6+rr()*.4;px('rgba(240,245,250,.9)',x+Math.cos(an)*d*R*s,cy0+Math.sin(an)*d*R*.8*s,3*s,1.6*s)}}
 return TSPR2[key]={cn,ox,oy,cw,ch}}
/* neve nos telhados: no inverno, as imagens das construções ganham uma camada branca por cima */
function snowImg(k,im){if(SNOWC[k])return SNOWC[k];try{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const q=c.getContext('2d');q.drawImage(im,0,0);const d=q.getImageData(0,0,c.width,c.height),p=d.data,W2=c.width,H2=c.height,dep=Math.max(2,Math.round(H2*.035));
  const mix=(i,t)=>{p[i]+=(238-p[i])*t;p[i+1]+=(242-p[i+1])*t;p[i+2]+=(248-p[i+2])*t};
  for(let x=0;x<W2;x++){let y0=-1;for(let y=0;y<H2;y++)if(p[(y*W2+x)*4+3]>140){y0=y;break}if(y0<0)continue;for(let y=y0;y<Math.min(H2,y0+dep);y++)mix((y*W2+x)*4,.85)}
  for(let y=0;y<H2*.5;y++)for(let x=0;x<W2;x++){const i=(y*W2+x)*4;if(p[i+3]<140)continue;const mx=Math.max(p[i],p[i+1],p[i+2]),mn=Math.min(p[i],p[i+1],p[i+2]),l=.3*p[i]+.59*p[i+1]+.11*p[i+2];if(mx-mn<34&&l<140)mix(i,.4*(1-y/(H2*.5)))}
  q.putImageData(d,0,0);return SNOWC[k]=c}catch(e){return SNOWC[k]=im}}
/* andaimes: três dias depois de construir ou reformar */
function scaffold(o,w,h){const x0=o.x-w/2,yb=o.y+6,t=h*.82;ctx.strokeStyle='#6b4a2a';ctx.lineWidth=1.6;ctx.beginPath();for(const f of[.08,.36,.64,.92]){ctx.moveTo(x0+f*w,yb);ctx.lineTo(x0+f*w,yb-t)}ctx.stroke();ctx.strokeStyle='#a87a44';ctx.lineWidth=2.4;ctx.beginPath();for(const f of[.3,.62]){ctx.moveTo(x0+w*.05,yb-t*f);ctx.lineTo(x0+w*.95,yb-t*f)}ctx.stroke();ctx.strokeStyle='rgba(60,40,20,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x0+w*.08,yb);ctx.lineTo(x0+w*.36,yb-t*.62);ctx.moveTo(x0+w*.64,yb);ctx.lineTo(x0+w*.92,yb-t*.62);ctx.stroke()}
/* cervo: imagem das eras, virada para onde anda */
function deerDraw(n){const im=CITY.img.cervo;if(!im||!cityOn())return false;const f=n.tx>n.x?1:-1,m=Math.hypot(n.tx-n.x,n.ty-n.y)>3,w=26,h=w*im.height/im.width,bob=m?Math.abs(Math.sin(clock*9+n.x))*1.2:0;sh(n.x,n.y,9);ctx.save();ctx.translate(n.x,n.y);ctx.scale(f>0?-1:1,1);ctx.imageSmoothingEnabled=true;ctx.drawImage(im,-w/2,-h+1-bob,w,h);ctx.restore();return true}
/* ruas: trilha de terra na aldeia, cascalho na vila, calçamento na cidade */
function roads(path,eng){const T=Tnow(),C=[['rgba(120,92,60,.5)','rgba(150,116,78,.7)'],['rgba(80,62,42,.55)','#8a6e4e'],['rgba(72,60,46,.6)','#8c7a62'],['rgba(56,54,50,.65)','#8f8b82']][eng?3:T];ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=C[0];ctx.lineWidth=T>=1?14:8;path();ctx.strokeStyle=C[1];ctx.lineWidth=T>=1?10:5;path();
 if(T>=2||eng){ctx.strokeStyle=T>=3||eng?'rgba(60,58,54,.45)':'rgba(70,60,46,.35)';ctx.lineWidth=T>=3||eng?7:3;ctx.setLineDash([2.5,3.5]);path();ctx.setLineDash([])}}
/* ===== v18 · ERAS DAS CONSTRUÇÕES: cada casa e prédio evolui do acampamento à cidade de pedra, reformado aos poucos ===== */
/* era das construções: 0 acampamento, 1 madeira (aldeia), 2 ferro (vila com metalurgia), 3 pedra (cidade com alvenaria) */
const Tnow=()=>{const s=G.stage||0;return Math.min(s,tec('alvenaria')?3:tec('metalurgia')?2:1)},tvOf=o=>o.tv==null?Tnow():o.tv,cap1=s=>String(s).charAt(0).toUpperCase()+String(s).slice(1);
/* imagem de cada construção em cada era */
const TIERS={hut:[['cabana'],['casa2a','casa2b'],['casa3a','casa3b'],['casaA','casaB','casaC']],salao:['comunal','comunal','salao3','salao'],cadeia:['jaula','jaula','jaula','cadeia'],escola:['escola2','escola2','escola','escola'],
 celeiro:['celeiro3','celeiro3','celeiro3','celeiro'],enfermaria:['curandeiro','curandeiro','enfermaria3','enfermaria'],oficina:['forja','forja','forja','oficina'],mercado:['feira','feira','feira','mercado'],
 poco:['poco2','poco2','poco3','poco'],muralha:['torre2','torre2','torre2','torre'],porto:['pier','pier','pier','navio'],farol:['farol','farol','farol','farol']};
const tierKey=o=>{if(o.k=='hut'){const L=TIERS.hut[tvOf(o)],v=((o.x*7+o.y*3)|0)%L.length;return L[Math.abs(v)]}if(o.k=='civ'){const L=TIERS[o.t];return L?L[tvOf(o)]:CMAP[o.t]}return o.k=='cist'?'barril':o.k=='pen'?'curral':o.k=='farm'&&o.gh?'estufa':null};
/* largura no mundo de cada imagem */
const cW=(k,im)=>CITYWW[k]||im.width*KC;
/* reforma: um pouco por dia, com madeira e pedra; prédios importantes entram nos marcos */
function reformDay(){const T=Tnow(),bs=G.st.filter(o=>(o.k=='hut'||o.k=='civ')&&o.t!='obra');const first=G.eraV==null;if(first)G.eraV=T;for(const o of bs)if(o.tv==null){o.tv=T;if(!first&&G.day>1)o.rf=G.day}
 if(T>G.eraV){G.eraV=T;marco('🏗 Começa a era '+['','da madeira','do ferro','da pedra'][T]+' nas construções');L('🏗 A comunidade começa a reconstruir tudo '+['','em madeira','com ferro e madeira','em pedra'][T]+'.')}
 const up=bs.filter(o=>o.tv<T).sort((a,b)=>(b.k=='civ')-(a.k=='civ')||a.tv-b.tv);if(!up.length)return;
 for(const o of up.slice(0,up.length>12?2:1)){const k0=tierKey(o),nt=o.tv+1,w=2+nt*2,s=nt>=2?nt*2:0;if(G.wood<w||(G.stone||0)<s)break;G.wood-=w;G.stone=(G.stone||0)-s;o.tv=nt;o.rf=G.day;const r0=o.r||0;o.r=Math.round(footR(o));
  if(o.r>r0&&o.t!='porto'&&o.t!='farol'&&G.st.some(p=>p!==o&&(p.k=='hut'||p.k=='civ')&&Math.hypot(p.x-o.x,p.y-o.y)<(p.r||0)+o.r*.75)){const keep=G.st;G.st=G.st.filter(p=>p!==o);const q=bspot(CX+15,CY+35,18,150*SCL[G.stage||0],o.r+10);G.st=keep;o.x=q.x;o.y=q.y}
  const mt=['','em madeira','com ferro e madeira','em pedra'][nt];
  if(o.k=='civ'){if(tierKey(o)==k0)continue;const nm=(CV.find(c=>c[0]==o.t)||[])[4]||o.t,fe=['escola','cadeia','enfermaria','muralha','oficina'].includes(o.t),ar=fe?'A ':'O ',rc=fe?' foi reconstruída ':' foi reconstruído ';L('🏗 '+ar+nm+rc+mt+'.');if(['salao','cadeia'].includes(o.t))marco('🏗 '+ar+nm+rc+mt)}
  else if(G.day-(G.refL||-99)>=10){G.refL=G.day;L('🏗 As famílias estão reformando as casas '+mt+'.')}}}
/* navio noturno: à noite, um barco passa pelo mar guiado pelo farol */
function nightShip(){const f=G.st.find(c=>c.t=='farol'&&!c.prog),hr=H(),im=CITY.img.navio;if(!f||!im||!cityOn()||(hr>5.5&&hr<19))return;const cyc=clock/70,ph=cyc%1;if(Math.floor(cyc)%3==2)return;
 const a0=Math.atan2(f.y-CY,f.x-CX),d=Math.hypot(f.x-CX,f.y-CY)+190,tx=-Math.sin(a0),ty=Math.cos(a0),s=(ph-.5)*1000,x=CX+Math.cos(a0)*d+tx*s,y=CY+Math.sin(a0)*d+ty*s;if(landN(x,y)<1.1)return;
 const w=70,h=w*im.height/im.width,bob=Math.sin(clock*1.6)*1.5;ctx.save();ctx.translate(x,y+bob);ctx.scale(tx<0?-1:1,1);ctx.globalAlpha=.9;ctx.imageSmoothingEnabled=true;ctx.drawImage(im,-w/2,-h,w,h);ctx.restore();
 ctx.fillStyle='rgba(255,220,120,.95)';ctx.beginPath();ctx.arc(x+(tx<0?-8:8),y-h*.45+bob,1.8,0,7);ctx.fill()}
/* ===== v17 · CIDADE: prédios e casas recortados da arte da cidade; cavaleiro a cavalo; pessoas menores e vila mais espaçosa ===== */
const CITY={ok:0,n:0,img:{}},KC=.643; /* KC: unidades do mundo por pixel da imagem */
(function(){const ks=Object.keys(CITYSRC);for(const k of ks){const im=new Image();im.onload=()=>{CITY.img[k]=im;if(++CITY.n==ks.length)CITY.ok=1};im.src=CITYSRC[k]}})();
/* qual imagem usa cada prédio, chaminé [x,y] e janela [x,y] em frações da imagem */
const CMAP={celeiro:'celeiro',salao:'salao',cadeia:'cadeia',escola:'escola',oficina:'oficina',enfermaria:'enfermaria',poco:'poco',mercado:'mercado',farol:'farol',porto:'navio',muralha:'torre'},
 CGEO={casaA:{ch:[.8,.06],w:[.5,.75]},casaB:{w:[.5,.78]},casaC:{ch:[.28,.06],w:[.65,.72]},galpao:{w:[.5,.8]},oficina:{ch:[.42,.05],w:[.75,.7]},escola:{w:[.5,.75]},enfermaria:{w:[.5,.75]},salao:{w:[.5,.75]},farol:{w:[.62,.2]},celeiro:{w:[.6,.65]},cadeia:{w:[.7,.65]}};
const cityOn=()=>CITY.ok&&SPR.on,hutKey=o=>tierKey(o),
 civKey=o=>tierKey(o),
 footR=o=>{const k=civKey(o),im=k&&CITY.img[k];if(im)return cW(k,im)*.42;return o.k=='hut'?30:o.k=='civ'?40:0};
function cityDraw(o){if(!cityOn())return false;const k=civKey(o),im=k&&CITY.img[k];if(!im)return false;const w=cW(k,im),h=w*im.height/im.width;
 if(o.t!='porto')sh(o.x,o.y+3,w*.36);if(o.hp!=null&&o.hp<50)ctx.filter='brightness(.62)';ctx.imageSmoothingEnabled=true;ctx.drawImage(season()==3?snowImg(k,im):im,o.x-w/2,o.y+6-h,w,h);if(o.rf!=null&&G.day-o.rf<3)scaffold(o,w,h);ctx.filter='none';return true}
/* chaminé e janela para fumaça e luz da noite */
function cityGeo(o){const k=civKey(o),im=k&&CITY.img[k],g=CGEO[k];if(!im||!cityOn())return null;const w=cW(k,im),h=w*im.height/im.width,X=f=>o.x-w/2+f*w,Y=f=>o.y+6-h+f*h;return{cx:g&&g.ch?X(g.ch[0]):null,cy:g&&g.ch?Y(g.ch[1]):null,wx:X(g?g.w[0]:.5),wy:Y(g?g.w[1]:.7),w,h}}
/* cada construção ocupa o seu espaço: nada nasce em cima de outra */
function cityFoot(){for(const o of G.st)if(o.k=='hut'||o.k=='civ'){const r=footR(o);if(r)o.r=Math.round(r)}}
const civGap=n=>{const k=tierKey({k:'civ',t:n}),im=k&&CITY.img[k];return im&&cityOn()?Math.round(cW(k,im)*.45)+12:40};
/* cavaleiro: a folha do cavalo com o morador montado (só o cabelo é pintado) */
function sprR(a,x,y,s,mv,HR){if(!SPR.ok||!SPR.on||!SPR.px.r)return false;const sh_=sprTint('r','#888888',HR);if(!sh_)return false;
 if(mv&&a.tx!=null){const dx=a.tx-a.x,dy=a.ty-a.y;if(Math.abs(dx)+Math.abs(dy)>3)a._dir=Math.abs(dx)>Math.abs(dy)*.8?(dx<0?1:2):(dy<0?3:0)}else if(a._dir==3)a._dir=0;
 const d=a._dir||0,fr=mv?((clock*8+a.id)|0)%4:0,sc=s*1.25;sh(x,y,9*sc);ctx.imageSmoothingEnabled=false;ctx.drawImage(sh_,fr*32,d*32,32,32,x-16*sc,y-31*sc,32*sc,32*sc);
 if(G.leader===a.id||a.job=='policial'||season()==3)acc(a,x,y-25*sc,s*1.25,d==1?-1:d==2?1:(a.face||1),0,y-12*sc);return true}
/* lugar para construir: procura cada vez mais longe; árvores não bloqueiam (a clareira diária corta as que ficarem coladas); só prédios, lavouras e a lagoa bloqueiam */
function bspot(cx,cy,r0,r1,gap){for(let pass=0;pass<5;pass++){const R1=r1*(1+pass*.3);for(let i=0;i<70;i++){const an=R()*6.283,r=rnd(r0,R1),x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r;
  if(landN(x,y)<.7&&[...G.st,PD].every(o=>Math.hypot(o.x-x,o.y-y)>gap+(o.r||0))){return{x,y}}}}
 return spotN(cx,cy,r0,r1*2.2,gap*.7,.72)||spot(cx,cy,r0,r1*2.2,gap*.7,.72)}
/* jogos salvos antigos: afasta uma vez os prédios que nasceram uns em cima dos outros */
function relayout(){if(G.lay17||!cityOn())return;G.lay17=1;cityFoot();const bs=G.st.filter(o=>o.k=='civ'||o.k=='hut').sort((a,b)=>(b.r||0)-(a.r||0)),done=[];let mv=0;
 for(const o of bs){const hit=done.some(p=>Math.hypot(p.x-o.x,p.y-o.y)<((p.r||0)+(o.r||0))*.75);if(hit&&o.t!='porto'&&o.t!='farol'&&o.t!='obra'){const keep=G.st;G.st=done.concat(G.st.filter(x=>x.k!='civ'&&x.k!='hut'));const p=bspot(CX+15,CY+35,18,150*SCL[G.stage||0],(o.r||30)+10);G.st=keep;o.x=p.x;o.y=p.y;mv++}done.push(o)}
 if(mv)L('🏗 A cidade foi reorganizada: '+mv+' construção(ões) mudaram de lugar para caber nos novos tamanhos.')}
/* ===== v21 · O DESTINO É VOCÊ: poderes do jogador, morador favorito e desafios ===== */
/* poderes: [id, emoji, nome, custo, descrição, efeito] — o jogador empurra a história, mas ninguém obedece a ele */
const runFate=id=>{const ad=G.ag.filter(a=>okP(a)),al=G.ag.filter(a=>a.alive);for(const k in FATE)for(const e of FATE[k])if(e[0]==id&&(!e[1]||e[1]())){e[2](ad,al);return true}return false};
const POW=[['chuva','🌧','Chuva',1,'enche a lagoa e as cisternas; acaba a seca',()=>{G.w='chuva';PD.lvl=1;ST('cist').forEach(c=>c.w=tec('ceramica')?150:100);L('✨🌧 O Destino mandou chuva sobre a ilha.')}],
 ['colheita','🌾','Colheita farta',2,'lavouras e frutas rendem de uma vez',()=>{G.crop+=Math.max(10,alv()*3);G.trees.forEach(t=>t.fr=3);G.bush.forEach(b=>{if(!b.pet)b.fr=4});L('✨🌾 O Destino abençoou a terra: colheita farta!')}],
 ['naufrago','⛵','Náufrago',2,'chega um sobrevivente novo',()=>{const a=newcomer({});L('✨⛵ O mar trouxe '+a.name+' até a praia.')}],
 ['visao','🔮','Visão',1,'alguém tem uma visão e ganha seguidores',()=>{if(!runFate('visao'))return false}],
 ['paz','🕊','Paz',1,'acalma rixas e brigas',()=>{G.feud=null;const al=G.ag.filter(a=>a.alive);for(const a of al)for(const id in a.rel)if(a.rel[id]<0)a.rel[id]*=.4;al.forEach(a=>a.mo=cl(a.mo+8));L('✨🕊 Um sentimento de paz tomou conta da ilha.')}],
 ['bau','💰','Baú no mar',3,'um náufrago rico chega com ferramentas e livros',()=>{if(!runFate('rico'))return false}],
 ['tempestade','⛈','Tempestade',2,'uma tempestade forte castiga a ilha',()=>{G.w='tempestade';L('✨⛈ O Destino desencadeou uma tempestade.')}],
 ['praga','🐛','Praga',2,'uma praga ataca as lavouras',()=>{if(!runFate('praga'))return false}],
 ['escandalo','📰','Escândalo',2,'um escândalo abala o líder',()=>{if(G.leader==null||!runFate('escandalo'))return false}]];
/* desafios: [id, texto, prazo em dias, cumprido(s), fracassou(s)] */
const CHAL=[['aldeia','Virar aldeia em até 60 dias',60,s=>(G.stage||0)>=1,s=>false],
 ['cem','Chegar a 100 moradores em até 400 dias',400,s=>alv()>=100,s=>false],
 ['semmorte','Passar 30 dias sem nenhuma morte',30,s=>G.day-s.d0>=30,s=>G.deaths>s.m0],
 ['fome','Passar 60 dias sem ninguém morrer de fome',60,s=>G.day-s.d0>=60,s=>((G.dc||{}).fome||0)>s.f0],
 ['democ','Ser uma democracia daqui a 150 dias',150,s=>G.day-s.d0>=150&&G.reg&&G.reg.r=='democracia',s=>G.day-s.d0>=150&&!(G.reg&&G.reg.r=='democracia')],
 ['farol','Construir o farol em até 500 dias',500,s=>hasCiv('farol'),s=>false],
 ['crime','Passar 40 dias sem nenhum crime',40,s=>G.day-s.d0>=40,s=>((G.cnt||{}).crimes||0)>s.c0]];
function destinyDay(){if(G.dp==null)G.dp=2;if(G.day%15==0&&G.dp<5)G.dp++;
 const c=G.ch;if(!c)return;const d=CHAL.find(x=>x[0]==c.id);if(!d){G.ch=null;return}
 if(d[3](c)){G.ch=null;G.dp=Math.min(9,G.dp+2);cnt('desafios');L('🏆 Desafio cumprido: '+d[1]+'! (+2 de destino)');marco('🏆 Desafio cumprido: '+d[1])}
 else if(d[4](c)||G.day>c.d0+d[2]){G.ch=null;L('✘ Desafio perdido: '+d[1]+'.');marco('✘ Desafio perdido: '+d[1])}}
function usePow(id){const p=POW.find(x=>x[0]==id);if(!p||!G||(G.dp||0)<p[3])return;if(p[5]()===false){L('✨ O Destino tentou, mas não havia como: '+p[2].toLowerCase()+'.');return}G.dp-=p[3];cnt('poderes');marco('✨ '+p[2]+' (poder do Destino)')}
function dsHTML(){const fv=G.fav!=null?byId(G.fav):null,c=G.ch,d=c&&CHAL.find(x=>x[0]==c.id),dp=G.dp||0;
 let h='<div class=pc>✨ <b>Pontos de destino: '+dp+'</b> <small>(ganha 1 a cada 15 dias, até 5; desafio cumprido dá +2)</small></div><h4>Poderes</h4><div class=g2>'+POW.map(p=>'<button class=pw data-p="'+p[0]+'"'+(dp<p[3]?' disabled':'')+'><b>'+p[1]+' '+p[2]+'</b> · '+p[3]+'✨<br><small>'+p[4]+'</small></button>').join('')+'</div>';
 const sl=SELID!=null?byId(SELID):null,sb=sl&&sl.alive&&sl.id!==G.fav?'<button class=pw data-f="sel">⭐ Tornar <b>'+esc(sl.name)+'</b> o favorito</button>':'';h+='<h4>⭐ Favorito</h4>'+sb+(fv?'<div class=pc><b>'+esc(fv.name)+'</b>'+(fv.alive?' · '+(fv.age|0)+' anos · '+esc(ttl(fv))+(spouse(fv)?' · 💍 '+esc(spouse(fv).name):'')+' · 👶 '+kidsOf(fv).length+' filhos'+(G.leader===fv.id?' · 👑 líder':'')+'<br><button data-f="seg">👁 Seguir na câmera</button>':' · morreu ('+esc(fv.dcause||'')+')')+'</div>':(sb?'':'<div class=pt>Toque num morador no mapa e volte aqui para torná-lo seu favorito.</div>'));
 h+='<h4>🏆 Desafios</h4>'+(d?'<div class=pc>Em andamento: <b>'+esc(d[1])+'</b><br>Começou no dia '+c.d0+' · prazo até o dia '+(c.d0+d[2])+' <button data-c="x">desistir</button></div>':CHAL.map(x=>'<button class=pw data-c="'+x[0]+'">'+esc(x[1])+'</button>').join(''));
 const n=(G.cnt||{});h+='<button class=pw data-f="share">🔗 Compartilhar esta ilha</button>';return h+'<div class=pt>Poderes usados: '+(n.poderes||0)+' · desafios cumpridos: '+(n.desafios||0)+'</div>'}
function dsOpen(){$('dsw').classList.add('on');$('dsc').innerHTML=dsHTML()}
$('ds').onclick=()=>{if(G)dsOpen()};$('dsx').onclick=()=>$('dsw').classList.remove('on');
$('dsc').onclick=e=>{const p=e.target.closest('[data-p]'),c=e.target.closest('[data-c]'),f=e.target.closest('[data-f]');if(f&&f.dataset.f=='share'){shareIsl();return}if(p)usePow(p.dataset.p);
 else if(c){if(c.dataset.c=='x')G.ch=null;else G.ch={id:c.dataset.c,d0:G.day,m0:G.deaths,f0:(G.dc||{}).fome||0,c0:(G.cnt||{}).crimes||0};}
 else if(f&&f.dataset.f=='sel'&&SELID!=null){const a=byId(SELID);if(a&&a.alive){G.fav=a.id;L('⭐ Você passou a acompanhar '+a.name+'.')}}else if(f&&G.fav!=null){FOL=G.fav;Z=Math.max(Z,2.2);$('dsw').classList.remove('on');return}$('dsc').innerHTML=dsHTML()};
/* ===== v22 · LENDAS E GERAÇÕES: heróis e vilões lembrados, fama de família, Livro das Eras, desastres raros e um final ===== */
/* lenda: a ilha guarda quem marcou a história, mesmo depois que morre */
function legend(a,t,why){if(!a||!G)return;G.lend=G.lend||[];if(G.lend.some(l=>l.id===a.id&&l.t===t))return;G.lend.push({id:a.id,n:a.name,fam:a.fam,t,why,d:G.day});if(G.lend.length>60)G.lend.shift();a.lg=a.lg||t;a.rp=cl((a.rp||50)+8);
 cnt('lendas');L('🌟 '+a.name+' entrou para a história como '+t+': '+why+'.');marco('🌟 Lenda: '+a.name+', '+t)}
/* fama de família: quem descende de uma lenda carrega o nome (para o bem ou para o mal) */
const ancLeg=a=>{const ps=(a.pa||[]).map(byId).filter(Boolean),gp=ps.flatMap(p=>(p.pa||[]).map(byId)).filter(Boolean);return ps.concat(gp).find(p=>p.lg)||null},BADL=['tirano','tirana','golpista','fora da lei'];
function legendDay(){const al=G.ag.filter(a=>a.alive),ld=G.leader!=null?byId(G.leader):null;if(!G.lend)G.lend=[];
 if(ld&&ld.alive&&!G.fund){G.fund=1;legend(ld,ld.sex=='f'?'fundadora':'fundador','foi a primeira pessoa a liderar a comunidade')}
 if(ld&&ld.alive&&G.gov){const dd=G.day-(G.gov.since||G.day),rg=G.reg&&G.reg.r;if(rg=='tirania'&&dd>=60)legend(ld,ld.sex=='f'?'tirana':'tirano','governou pelo medo por '+dd+' dias');else if(dd>=120&&(G.gov.style=='justo'||G.gov.style=='sabio')&&rg!='tirania')legend(ld,ld.sex=='f'?'grande líder':'grande líder','governou com justiça por '+dd+' dias')}
 if(G.day%5)return;
 for(const a of al){if((a.crimes||0)>=8)legend(a,'fora da lei','cometeu '+a.crimes+' crimes');if(!a.kid&&a.age>=120){const n=G.ag.filter(o=>(o.pa||[]).includes(a.id)||(o.pa||[]).some(p=>{const q=byId(p);return q&&(q.pa||[]).includes(a.id)})).length;if(n>=12&&!(a.lg))legend(a,a.sex=='f'?'matriarca':'patriarca','deixou '+n+' filhos e netos')}
  if(!a.kid&&a.sk){G.mst=G.mst||{};const t=Object.entries(a.sk).find(e=>e[1]>=10&&!G.mst[e[0]]);if(t&&a.age>=60){G.mst[t[0]]=1;legend(a,a.sex=='f'?'mestra':'mestre',(a.sex=='f'?'foi a primeira':'foi o primeiro')+' a dominar por completo a arte '+({convivio:'do convívio',construcao:'da construção',pastoreio:'do pastoreio',lenha:'do lenhador',lavoura:'da lavoura',coleta:'da coleta',pesca:'da pesca',caca:'da caça',cura:'da cura',oficio:'do ofício',mineracao:'da mineração',ensino:'do ensino'}[t[0]]||'de '+t[0]))}}}
 /* Livro das Eras: a cada 100 dias, um capítulo */
 if(G.day%100==0&&G.day>0){G.eras=G.eras||[];const p0=G.eras.length?G.eras[G.eras.length-1]:{d:0,b:0,m:0,c:0},c=G.cnt||{},fam={};al.forEach(a=>fam[a.fam]=(fam[a.fam]||0)+(a.w||0)+1);const tf=Object.entries(fam).sort((x,y)=>y[1]-x[1])[0],
  lg=G.lend.filter(l=>l.d>p0.d).map(l=>l.n+' ('+l.t+')'),ls=((G.gov&&G.gov.hist)||[]).filter(h=>h.d>p0.d).map(h=>h.n),dis=(G.marcos||[]).filter(m=>m.d>p0.d&&/🌋|🌊|☠|⚔ Guerra|🔥 Revolu|🏴/.test(m.t)).map(m=>m.t.replace(/^\S+ /,''));
  const e={n:G.eras.length+1,d:G.day,pop:al.length,st:civName(),rg:G.reg&&G.reg.r&&REG[G.reg.r]?REG[G.reg.r][1]:'',b:G.births,m:G.deaths,c:c.crimes||0,ld:[...new Set(ls)].slice(0,5),lg:lg.slice(0,6),fam:tf?tf[0]:'',ev:dis.slice(0,5),era:['acampamento','madeira','ferro','pedra'][typeof Tnow=='function'?Tnow():0]};
  G.eras.push(e);if(G.eras.length>40)G.eras.shift();L('📚 Termina o capítulo '+e.n+' do Livro das Eras: '+e.pop+' moradores, '+(e.b-p0.b)+' nascimentos, '+(e.m-p0.m)+' mortes.');marco('📚 Capítulo '+e.n+' do Livro das Eras')}}
/* desastres raros: no máximo um a cada 300 dias, só depois do dia 150 */
function disasterDay(){if(G.blight>0)G.blight--;if(G.day<150||G.day-(G.disD||-999)<300||R()>.0025*(wq().fate||1))return;G.disD=G.day;const al=G.ag.filter(a=>a.alive),k=pick(['terremoto','tsunami','fome']);cnt('desastres');
 if(k=='terremoto'){const hs=G.st.filter(o=>o.k=='hut'||o.k=='civ');pickN(hs,Math.ceil(hs.length*rnd(.2,.4))).forEach(o=>o.hp=Math.min(o.hp==null?100:o.hp,25));const v=pickN(al.filter(a=>!a.kid),Math.min(4,Math.floor(rnd(1,5))));v.forEach(a=>{a.hp-=60;a.cause='terremoto';if(a.hp<=0)die(a,'terremoto')});al.forEach(a=>a.mo=cl(a.mo-15));
  L('🌋 Um terremoto sacudiu a ilha! Casas desabaram e '+v.length+' pessoas ficaram feridas.');marco('🌋 O grande terremoto')}
 else if(k=='tsunami'){const v=al.filter(a=>landN(a.x,a.y)>.72&&R()<.6);v.slice(0,8).forEach(a=>die(a,'tsunami'));G.crop=Math.floor(G.crop*.5);G.fishI=0;G.st.filter(o=>o.t=='porto').forEach(o=>o.hp=20);al.forEach(a=>a.mo=cl(a.mo-12));
  L('🌊 Um tsunami varreu a costa: '+Math.min(8,v.length)+' mortos, lavouras e barcos destruídos.');marco('🌊 O tsunami')}
 else{G.blight=120;al.forEach(a=>a.mo=cl(a.mo-8));L('☠ Uma doença das plantas e do mar começou: por 120 dias, lavouras e peixes vão render pouco.');marco('☠ Os anos da grande fome')}}
/* final: com o farol aceso e a cidade grande, um dia o mundo encontra a ilha */
function endingDay(){if(G.fim||!hasCiv('farol')||(G.stage||0)<3||alv()<50)return;G.farD=G.farD||G.day;if(G.day-G.farD<60||R()>.03)return;G.fim=G.day;
 L('⚓ Uma frota de navios guiada pelo farol ancorou em '+townName()+'. A ilha foi encontrada pelo mundo.');marco('⚓ A ilha é encontrada pelo mundo');if(!TESTING)setTimeout(epilogo,400)}
function epiHTML(){const al=G.ag.filter(a=>a.alive),c=G.cnt||{},rh=(G.reg&&G.reg.hist)||[],lg=(G.lend||[]).slice(-12),yr=Math.floor((G.day-1)/60)+1;
 return '<p>Depois de <b>'+yr+' anos</b> ('+G.day+' dias), os náufragos de '+esc(townName())+' não estão mais sozinhos. O que começou com um homem numa praia virou uma '+esc(civName().toLowerCase())+' de <b>'+al.length+'</b> pessoas.</p>'
 +'<p>👶 '+G.births+' nascimentos · 💀 '+G.deaths+' mortes · 👥 maior população '+G.maxp+'<br>🚨 '+(c.crimes||0)+' crimes · ✊ '+(c.revoltas||0)+' revoltas · 🔥 '+(c.revolucoes||0)+' revoluções · ⚔ '+(c.golpes||0)+' golpes · 🌋 '+(c.desastres||0)+' desastres</p>'
 +(rh.length?'<p><b>Regimes:</b> '+rh.map(x=>REG[x.r][1]).filter((v,i,a)=>a.indexOf(v)===i).join(' → ')+'</p>':'')
 +(lg.length?'<p><b>Lendas:</b><br>'+lg.map(l=>'🌟 '+esc(l.n)+', '+esc(l.t)+' — '+esc(l.why)).join('<br>')+'</p>':'')
 +'<p>🔑 Código da ilha: <b>'+esc(G.code||'—')+'</b></p>'}
function epilogo(){$('epc').innerHTML=epiHTML();$('epw').classList.add('on')}
$('epk').onclick=()=>$('epw').classList.remove('on');
$('epn').onclick=()=>{try{archive(G,'encontrada pelo mundo');localStorage.removeItem(SK);localStorage.removeItem(SKB)}catch(e){}location.reload()};
/* livro: aba das lendas */
function bkLendas(){const lg=(G.lend||[]).slice().reverse(),er=(G.eras||[]).slice().reverse();
 let h='<h4>🌟 Lendas da ilha</h4>'+(lg.length?lg.map(l=>{const p=byId(l.id),viva=p&&p.alive;return '<div class=pc><b>'+esc(l.n)+'</b> · '+esc(l.t)+(viva?'':' <small>(já morreu)</small>')+'<br><small>Dia '+l.d+' — '+esc(l.why)+' · família '+esc(l.fam||'')+'</small></div>'}).join(''):'<div class=pt>Ainda ninguém entrou para a história.</div>');
 const her=G.ag.filter(a=>a.alive&&!a.kid&&a.her);if(her.length)h+='<h4>👪 Herdeiros da fama</h4><div class=pt>'+her.slice(0,15).map(a=>esc(a.name)+' <small>(de '+esc(a.her)+')</small>').join(' · ')+'</div>';
 h+='<h4>📚 Livro das Eras</h4>'+(er.length?er.map(e=>'<div class=pc><b>Capítulo '+e.n+'</b> · até o dia '+e.d+'<br>'+e.pop+' moradores · '+esc(e.st)+(e.rg?' · '+esc(e.rg):'')+' · construções da era '+esc(e.era)+(e.ld.length?'<br>👑 '+e.ld.map(esc).join(', '):'')+(e.lg.length?'<br>🌟 '+e.lg.map(esc).join(', '):'')+(e.ev.length?'<br>⚠ '+e.ev.map(esc).join(', '):'')+(e.fam?'<br>💰 família mais forte: '+esc(e.fam):'')+'</div>').join(''):'<div class=pt>O primeiro capítulo fecha no dia 100.</div>');
 if(G.fim)h+='<h4>⚓ Final</h4><div class=pc>A ilha foi encontrada pelo mundo no dia '+G.fim+'. <button onclick="epilogo()">ver epílogo</button></div>';
 return h}
/* ===== v23 · OUTRAS ILHAS: comunidades vizinhas com regime e humor próprios; visitas, comércio, tratados, guerra e conquista ===== */
const ISN=[['Ilha do Corvo','#c0392b','🔴'],['Arquipélago Azul','#2e86c1','🔵'],['Rochedo Negro','#4a4a4a','⚫'],['Ilha das Palmas','#27ae60','🟢'],['Baía dos Ventos','#e0b84a','🟡'],['Ilha da Névoa','#8e44ad','🟣']],
 ISR=['democracia','tirania','comuna','oligarquia','teocracia'],TRN={comercio:'comércio',paz:'paz',alianca:'aliança'};
/* força de defesa da nossa ilha (a mesma conta usada contra piratas) */
function defPow(){const ad=G.ag.filter(okP);return(hasCiv('muralha')?25:0)+((G.law&&G.law.pol)||0)*6+ad.filter(a=>a.mr.v>50).length*(art('milicia')?3:1.2)+ad.length*(art('milicia')?.6:.15)}
const allyN=()=>(G.isls||[]).filter(s=>!s.gone&&!s.war&&s.tr=='alianca').length,dipL=(t,mk)=>{(G.dip=G.dip||[]).push({d:G.day,t});if(G.dip.length>60)G.dip.shift();L(t);if(mk)marco(t.slice(0,80))};
function discoverIsl(){G.isls=G.isls||[];const used=G.isls.map(s=>s.n),o=pick(ISN.filter(x=>!used.includes(x[0])));if(!o)return;G.islD=G.day;
 const rg=pick(ISR),my=G.reg&&G.reg.r,s={n:o[0],c:o[1],e:o[2],rg,pop:Math.round(rnd(25,140)),ri:Math.round(rnd(20,80)),mil:Math.round(rnd(30,90)),at:Math.round(rnd(-30,40)+(my&&my==rg?15:0)-(my&&((my=='tirania')!=(rg=='tirania'))?12:0)),ld:pick(NOMM.concat(NOMF)),tr:null,war:0,d:G.day};
 G.isls.push(s);cnt('ilhas');dipL('🌍 Um navio de '+s.n+' ('+s.rg+', '+s.pop+' habitantes, liderada por '+s.ld+') encontrou '+townName()+'. Não estamos sós no mar.',1)}
/* assembleia (ou o líder, em tirania) decide os tratados */
function propose(s,kind){const vs=voters(),ld=G.leader!=null?byId(G.leader):null,tir=G.reg&&['tirania','teocracia'].includes(G.reg.r)&&okP(ld);let y=0,n=0;
 const f=p=>(p.mr.b-50)/100+s.at/150+(kind=='paz'&&s.war?.35+(s.wd||0)/150:0)+(kind=='alianca'&&G.day-(G.pirD||-99)<120?.2:0)-(typeof fiel=='function'&&fiel(p,'pureza')?.3:0)-(kind=='comercio'?-.15:0)+rnd(-.2,.2);
 if(tir){const ok=f(ld)+(ambi(ld)>65&&kind!='paz'?-.2:0)>0;ok?y=1:n=1}else for(const p of vs)f(p)>0?y++:n++;
 const ok=y>n,who=tir?'O líder '+ld.name:'A assembleia';
 if(ok){if(kind=='paz'){s.war=0;s.wd=0;s.tr='paz';s.at=Math.max(s.at,5);cnt('pazes')}else s.tr=kind;dipL('🤝 '+who+' aceitou: tratado de '+TRN[kind]+' com '+s.n+(tir?'':' ('+y+' a '+n+')')+'.',kind!='comercio')}
 else{s.at-=8;dipL('✘ '+who+' recusou o tratado de '+TRN[kind]+' proposto por '+s.n+(tir?'':' ('+y+' a '+n+')')+'.')}}
function declareWar(s,who){s.war=1;s.wd=0;s.nr=G.day+Math.round(rnd(4,9));s.tr=null;s.turn=who=='us'?'us':'them';cnt('guerras_ext');const ld=G.leader!=null?byId(G.leader):null;
 if(who=='us'&&ld){offL('⚔ '+ld.name+' declarou guerra a '+s.n+' de olho nas riquezas deles.','📢 '+s.n+' nos ameaçava: '+ld.name+' declarou guerra para proteger a ilha.',1);marco('⚔ Guerra contra '+s.n+' ('+ld.name+')')}
 else dipL('⚔ '+s.n+' declarou guerra a '+townName()+'!',1)}
/* combate: ataques alternados até alguém cansar ou ser conquistado */
function raid(s){s.nr=G.day+Math.round(rnd(10,18));const ad=G.ag.filter(okP),our=defPow()+allyN()*12;
 if(s.turn=='them'){const atk=s.mil*1.5*rnd(.6,1.3);s.turn='us';
  if(our>=atk){s.mil=Math.max(0,s.mil-10);s.at-=4;const h=ad.slice().sort((x,y)=>y.mr.v-x.mr.v)[0];if(h){h.rp=cl(h.rp+10);if(!(s.hl))legend(h,h.sex=='f'?'heroína':'herói','resistiu ao ataque de '+s.n);s.hl=1}dipL('⚔ Guerreiros de '+s.n+' atacaram '+townName()+' e foram repelidos.')}
  else{const v=pickN(ad.filter(a=>a.id!==G.leader),Math.min(3,Math.max(0,Math.floor(rnd(0,3.5)))));v.forEach(a=>die(a,'morto(a) na guerra contra '+s.n));G.crop=Math.floor(G.crop*.7);G.tes=(G.tes||0)*.7;s.ri=Math.min(100,s.ri+6);G.ag.forEach(a=>{if(a.alive)a.mo=cl(a.mo-8)});dipL('⚔ '+s.n+' saqueou '+townName()+(v.length?': '+(v.length==1?'1 morto':v.length+' mortos'):'')+'.')}}
 else{const atk=our*rnd(.6,1.3);s.turn='them';
  if(atk>s.mil*1.5){const lt=Math.round(s.ri*.6);s.ri=Math.max(0,s.ri-12);s.pop=Math.max(0,s.pop-Math.round(rnd(3,9)));s.mil=Math.max(0,s.mil-12);G.crop+=lt;G.iron=(G.iron||0)+Math.round(lt/6);G.tes=(G.tes||0)+lt;dipL('⚔ Nossos guerreiros atacaram '+s.n+' e voltaram com '+lt+' de saque.');
   if(s.mil<8&&s.pop<40){s.gone=G.day;s.war=0;const n=Math.min(10,Math.round(s.pop/3));for(let i=0;i<n;i++)newcomer({});cnt('conquistas');dipL('🏳 '+s.n+' se rendeu e foi anexada. '+n+' de seus moradores vieram viver em '+townName()+'.',1)}}
  else{const v=pickN(ad.filter(a=>a.id!==G.leader&&a.mr.v>40),Math.min(2,Math.floor(rnd(1,3))));v.forEach(a=>die(a,'morto(a) atacando '+s.n));G.ag.forEach(a=>{if(a.alive)a.mo=cl(a.mo-6)});dipL('⚔ O ataque a '+s.n+' fracassou'+(v.length?': '+(v.length==1?'1 dos nossos morreu':v.length+' dos nossos morreram'):'')+'.')}}}
/* visita: um navio vizinho chega para trocar e conversar */
function visit(s){const c=coast(0),an=Math.atan2(c.y-CY,c.x-CX);G.vs={i:G.isls.indexOf(s),d:G.day,x:c.x+Math.cos(an)*115,y:c.y+Math.sin(an)*115};
 const n=alv(),sp=Math.max(0,(G.pres||0)-n*8)+Math.max(0,G.crop-n*4),give=Math.min(40,Math.floor(sp*(s.tr=='comercio'||s.tr=='alianca'?.6:.35)));
 if(give>=6){if(G.crop>=give)G.crop-=give;else{G.pres=Math.max(0,(G.pres||0)-(give-G.crop));G.crop=0}const k=s.tr=='comercio'||s.tr=='alianca'?1.6:1,got=[];const r=x=>Math.max(1,Math.round(x*k*(.5+s.ri/100)));
  const a=r(give/8);G.iron=(G.iron||0)+a;got.push(a+' de ferro');const b=r(give/6);G.stone=(G.stone||0)+b;got.push(b+' de pedra');if(R()<.5){G.glass=(G.glass||0)+r(2);got.push('vidro')}G.know=(G.know||0)+r(8);s.at=Math.min(100,s.at+3);cnt('trocas');
  dipL('⛵ Um navio de '+s.n+' trocou '+give+' de comida por '+got.join(', ')+' e trouxe ideias novas.')}
 else{s.at+=1;dipL('⛵ Um navio de '+s.n+' passou por '+townName()+', mas não havia o que trocar.')}
 if(s.at>65&&s.tr!='alianca')propose(s,'alianca');else if(s.at>40&&!s.tr)propose(s,'paz');else if(s.at>15&&!s.tr)propose(s,'comercio')}
/* incidentes e exigências: o mar também cria inimizades */
const INC=[[-1,'pescadores de %s invadiram nosso mar'],[-1,'um navio de %s afundou um barco nosso'],[-1,'%s acusou nossos comerciantes de roubo'],[-1,'um enviado de %s insultou nosso líder'],[-1,'%s abrigou um criminoso fugido daqui'],[1,'um casamento uniu famílias de %s e daqui'],[1,'%s mandou ajuda num inverno difícil'],[1,'náufragos de %s foram salvos por nossos pescadores']];
function incident(s){const e=R()<.65?pick(INC.filter(x=>x[0]<0)):pick(INC.filter(x=>x[0]>0)),v=e[0]*Math.round(rnd(10,28));s.at=cl(s.at+v,-100,100);dipL((v<0?'😠 ':'💛 ')+cap1(e[1].replace('%s',s.n))+'.')}
function tribute(s){const vs=voters(),ld=G.leader!=null?byId(G.leader):null,tir=G.reg&&['tirania','teocracia'].includes(G.reg.r)&&okP(ld),f=p=>(p.mr.v-45)/100+(p.mr.g-50)/200+rnd(-.2,.2);let ref=0,acc=0;if(tir)f(ld)>0?ref=1:acc=1;else for(const p of vs)f(p)>0?ref++:acc++;
 if(ref>acc){s.at-=30;dipL('🛡 '+s.n+' exigiu tributo e '+townName()+' recusou. A tensão cresce.',1)}else{const q=Math.round((G.tes||0)*.3),c=Math.floor(G.crop*.3);G.tes=(G.tes||0)-q;G.crop-=c;s.ri=Math.min(100,s.ri+8);s.at+=6;G.ag.forEach(a=>{if(a.alive)a.mo=cl(a.mo-4)});dipL('💸 '+townName()+' pagou tributo a '+s.n+': '+q+' do tesouro e '+c+' de grãos.',1)}}
function worldDay(){if((G.stage||0)<2)return;G.isls=G.isls||[];
 if(G.isls.filter(s=>!s.gone).length<3&&G.day-(G.islD||-99)>=40&&R()<(hasCiv('porto')||tec('navegacao')?.05:.015))discoverIsl();
 const live=G.isls.filter(s=>!s.gone);if(!live.length)return;const my=G.reg&&G.reg.r;
 for(const s of live){s.pop=Math.max(0,Math.round(s.pop*(1+rnd(-.012,.015))));s.ri=cl(s.ri+rnd(-1,1.2),0,100);s.mil=cl(s.mil+rnd(-.8,1.1)+(s.rg=='tirania'?.3:0),0,100);
  s.at=cl(s.at+(s.tr?.25:0)-(s.war?.6:0)+(my&&my==s.rg?.15:-.05)+rnd(-1,1),-100,100);if(R()<.002){s.rg=pick(ISR);dipL('🌍 '+s.n+' mudou de regime: agora é '+s.rg+'.')}
  if(s.pop<8){s.gone=G.day;s.war=0;dipL('🌍 '+s.n+' ficou deserta. Ninguém mais responde de lá.',1);continue}
  if(!s.war&&R()<.03)incident(s);if(!s.war&&['tirania','oligarquia'].includes(s.rg)&&s.mil*1.5>defPow()&&s.tr!='alianca'&&R()<.008)tribute(s);
  if(s.war){s.wd=(s.wd||0)+1;if(G.day>=s.nr)raid(s);if(s.war&&s.wd>35&&R()<.04)propose(s,'paz')}
  else if(s.at<-40&&s.mil*1.5>defPow()*.7&&s.tr!='alianca'&&R()<(s.tr=='paz'?.006:.025))declareWar(s,'them')}
 const ld=G.leader!=null?byId(G.leader):null;if(okP(ld)&&ambi(ld)>62&&!live.some(s=>s.war)&&R()<.007){const t=live.filter(s=>s.tr!='alianca'&&s.mil*1.5<defPow()*.9&&s.ri>30&&s.at<30)[0];if(t)declareWar(t,'us')}
 if(G.day>=(G.visD||0)&&season()!=3){G.visD=G.day+Math.round(rnd(12,22));const s=pick(live.filter(x=>!x.war));if(s)visit(s)}}
/* navio visitante, com a bandeira da ilha */
function visitShip(){const v=G.vs,im=CITY.img.navio;if(!v||G.day-v.d>1||!im||!cityOn())return;const s=(G.isls||[])[v.i];if(!s)return;const w=78,h=w*im.height/im.width,bob=Math.sin(clock*1.5)*1.5;
 ctx.imageSmoothingEnabled=true;ctx.drawImage(im,v.x-w/2,v.y-h+bob,w,h);ctx.fillStyle=s.c;ctx.fillRect(v.x-2,v.y-h-9+bob,12,7);ctx.fillStyle='#3a2a1a';ctx.fillRect(v.x-3,v.y-h-10+bob,1.5,14)}
/* livro: aba do mundo */
function bkMundo(){const ls=G.isls||[],lb=a=>a>40?'amistosa':a>10?'cordial':a>-20?'neutra':a>-55?'desconfiada':'hostil';
 let h='<h4>🌍 Ilhas conhecidas</h4>'+(ls.length?ls.map(s=>'<div class=pc>'+s.e+' <b>'+esc(s.n)+'</b>'+(s.gone?' <small>('+(s.gone&&s.pop<8?'deserta':'anexada')+' no dia '+s.gone+')</small>':'')+'<br>'+esc(s.rg)+' · '+s.pop+' habitantes · líder '+esc(s.ld)+'<br>Riqueza '+Math.round(s.ri)+' · força '+Math.round(s.mil)+' · relação <b>'+lb(s.at)+'</b>'+(s.tr?' · tratado de '+TRN[s.tr]:'')+(s.war?' · <b style="color:#a33">⚔ em guerra há '+(s.wd||0)+' dias</b>':'')+'</div>').join(''):'<div class=pt>'+((G.stage||0)<2?'Quando a comunidade virar vila, navios de outras ilhas podem aparecer.':'Nenhum navio de outra ilha chegou ainda. Um porto ajuda a ser encontrado.')+'</div>');
 h+='<div class=pt>Nossa força de defesa: <b>'+Math.round(defPow())+'</b>'+(allyN()?' + aliados':'')+'</div>';
 const dl=(G.dip||[]).slice().reverse();if(dl.length)h+='<h4>📜 Diplomacia e guerra</h4>'+dl.slice(0,30).map(e=>'<div class=pt><b>Dia '+e.d+'</b> — '+esc(e.t)+'</div>').join('');return h}
/* ===== v24 · APLICATIVO: instalar no celular, funcionar sem internet e compartilhar a ilha ===== */
let INSTP=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTP=e;const b=$('inst');if(b)b.style.display=''});
$('inst').onclick=async()=>{if(!INSTP)return;INSTP.prompt();try{await INSTP.userChoice}catch(e){}INSTP=null;$('inst').style.display='none'};
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
/* link da ilha: ?ilha=CODIGO abre a tela inicial com o código já preenchido */
try{const q=new URLSearchParams(location.search).get('ilha');if(q&&$('seed'))$('seed').value=normCode(q)}catch(e){}
function shareIsl(){const c=G&&G.code;if(!c)return;const web=/^https?:$/.test(location.protocol),u=web?location.origin+location.pathname+'?ilha='+c:'',t='Minha ilha no Náufrago IA: '+townName()+', '+civName().toLowerCase()+' de '+alv()+' pessoas no dia '+G.day+'. Código da ilha: '+c+'.';
 if(!web){L('🔑 Código da ilha: '+c+'. No site publicado, este botão gera um link que abre a mesma ilha.');return}
 if(navigator.share)navigator.share({title:'Náufrago IA',text:t,url:u}).catch(()=>{});else{try{navigator.clipboard.writeText(t+' '+u).then(()=>L('🔗 Link da ilha copiado: '+u),()=>L('🔗 Link da ilha: '+u))}catch(e){L('🔗 Link da ilha: '+u)}}}
/* ===== v25 · TRADIÇÕES: cemitério e funerais, céu e mar raros, festival e torneio anual, estátua do herói ===== */
const TRD=()=>G.trad=G.trad||{},isHero=l=>!!l&&!BADL.includes(l.t),ela=(a,m,f)=>a&&a.sex=='f'?f:m,
 yearN=()=>Math.floor((G.day-1)/60)+1,ordN=n=>n+'º',deTown=()=>G.town?'de '+G.town:'do acampamento',Town=()=>G.town||'O acampamento';
/* lugar livre para cemitério e estátua: em terra, fora do lago e longe de prédios e lavouras (com mata, abre clareira) */
function tradSpot(r,r0,r1,mata){const s=SCL[G.stage||0];for(let i=0;i<240;i++){const an=R()*6.283,d=rnd(r0,r1)*s,x=CX+15+Math.cos(an)*d,y=CY+35+Math.sin(an)*d*.8;
  if(landN(x,y)>=.66||Math.hypot(PD.x-x,PD.y-y)<PD.r+r+16)continue;if(G.st.some(o=>Math.hypot(o.x-x,o.y-y)<(o.r||(o.k=='farm'?24:16))+r+14))continue;
  if(!mata&&G.trees.some(t=>Math.hypot(t.x-x,t.y-y)<r+8))continue;return{x,y}}return null}
function clearAt(p,r){G.trees=G.trees.filter(t=>{if(Math.hypot(t.x-p.x,t.y-p.y)<r){G.wood+=2;return false}return true})}
/* ---- cemitério e funerais ---- */
function bury(a,c){if(!G||!a||a.mig||a.exiled)return;const T=TRD();let cm=G.st.find(o=>o.k=='cem');
 if(!cm){const p=tradSpot(42,150,250)||tradSpot(42,150,330,1);if(!p)return;clearAt(p,52);cm={k:'cem',x:p.x,y:p.y,r:42,gr:[]};G.st.push(cm);L('⚰ Os moradores separaram um terreno para o cemitério da ilha.');marco('⚰ Nasce o cemitério '+deTown())}
 const lg=(G.lend||[]).find(l=>l.id===a.id);cm.gr.push({id:a.id,n:a.name,sx:a.sex,d:G.day,c:String(c||''),h:lg&&isHero(lg)?lg.t:null});
 if(cm.gr.length>400){const i=cm.gr.findIndex(g=>!g.h);cm.gr.splice(i<0?0:i,1)}(T.fun=T.fun||[]).push(a.id)}
function funeralDay(){const T=TRD(),cm=G.st.find(o=>o.k=='cem');if(!cm||!(T.fun||[]).length)return;const ids=T.fun.splice(0),ds=ids.map(byId).filter(Boolean);if(!ds.length)return;
 const al=G.ag.filter(okP);let tot=0;
 for(const d of ds){const g=cm.gr.find(x=>x.id===d.id),hero=g&&g.h,fam=al.filter(o=>o.sp===d.id||(o.pa||[]).includes(d.id)||(d.pa||[]).includes(o.id)),
   att=hero?al:al.filter(o=>fam.includes(o)||((o.rel||{})[d.id]||0)>=20);
  att.forEach(o=>{o.mo=cl(o.mo+3);remTo(o,'me despedi de '+d.name+' no cemitério')});tot+=att.length;
  if(ds.length==1)L(hero?'⚰ A ilha inteira se despediu de '+d.name+', '+hero+'.':att.length>=2?'⚰ Funeral de '+d.name+': '+att.length+' pessoas se despediram.':'⚰ '+d.name+ela(d,' foi enterrado',' foi enterrada')+' em silêncio.');
  if(hero&&!/^mestr/.test(hero))marco('⚰ Funeral de '+d.name+', '+hero)}
 if(ds.length>1)L('⚰ Funerais de '+ds.slice(0,3).map(d=>d.name).join(', ')+(ds.length>3?' e mais '+(ds.length-3):'')+': '+tot+' despedidas.');
 G.fx.push({x:cm.x,y:cm.y-24,t:clock,e:'🕯'});cnt('funerais',ds.length)}
function graveDay(){const T=TRD(),cm=G.st.find(o=>o.k=='cem');if(!cm||!cm.gr.length)return;const al=G.ag.filter(okP);if(!al.length)return;
 /* Dia da Memória: uma vez por ano, no começo do outono */
 if((G.day-1)%60==31&&cm.gr.length>=3){T.mem=G.day;al.forEach(o=>o.mo=cl(o.mo+5));cm.gr.forEach(g=>g.fl=G.day);L('🕯 Dia da Memória: '+Town()+' acende velas no cemitério para '+cm.gr.length+' pessoas que se foram.');return}
 if(R()>.18)return;
 /* alguém visita o túmulo de um parente, de um amigo ou de um herói */
 const cand=[];for(const o of al)for(const g of cm.gr){const d=byId(g.id);const k=(o.pa||[]).includes(g.id)||o.sp===g.id||(d&&(d.pa||[]).includes(o.id))?3:((o.rel||{})[g.id]||0)>=30?2:g.h?1:0;if(k)cand.push([o,g,k])}
 if(!cand.length)return;cand.sort((p,q)=>q[2]-p[2]+R()*1.5-.75);const[o,g]=cand[0];o.mo=cl(o.mo+4);g.fl=G.day;remTo(o,'levei flores ao túmulo de '+g.n);
 if(G.day-(T.visL||-99)>=8){T.visL=G.day;L('🌹 '+o.name+' levou flores ao túmulo de '+g.n+(g.h?', '+g.h:'')+'.')}}
/* ---- céu e mar raros ---- */
function skyDay(){const T=TRD();if(T.sky&&G.tt>T.sky.b)T.sky=null;if(T.sky||G.day<8||G.day-(T.skyD||-99)<18)return;const s=season(),r=R(),d0=Math.floor(G.tt);let k=null;
 if(r<.012)k='cometa';else if(r<.02)k='eclipse';else if(s==3&&r<.07)k='aurora';else if(s<2&&r<.075)k='baleias';if(!k)return;
 T.skyD=G.day;T.nsk=T.nsk||{};const n=T.nsk[k]=(T.nsk[k]||0)+1,al=G.ag.filter(okP),one=al.length?pick(al):null;
 if(k=='cometa'){T.sky={k,a:d0+.75,b:d0+3.25,an:R()*.6-.3};L('☄ Um cometa risca o céu da ilha. Por três noites, ninguém consegue tirar os olhos dele.');al.forEach(o=>o.mo=cl(o.mo+4));if(one)remTo(one,'vi o cometa e senti que algo grande vai acontecer');marco(n==1?'☄ Passa o grande cometa: os mais velhos vão contar essa noite por gerações':'☄ O cometa voltou ('+n+'ª vez)')}
 if(k=='eclipse'){T.sky={k,a:d0+10.6/24,b:d0+12/24};L('🌑 Eclipse! O sol vai sumir no meio do dia.');if(one){one.mo=cl(one.mo-8);L('😨 '+one.name+' diz que o eclipse é um mau presságio.')}marco('🌑 O dia virou noite: eclipse sobre a ilha')}
 if(k=='aurora'){T.sky={k,a:d0+.8,b:d0+1.22};L('🌌 Luzes coloridas vão dançar no céu esta noite de inverno.');al.forEach(o=>o.mo=cl(o.mo+6));if(n==1)marco('🌌 A primeira aurora vista na ilha')}
 if(k=='baleias'){T.sky={k,a:d0,b:d0+1.6,an:R()*6.283};G.fish=Math.min(fishK(),G.fish+fishK()*.15);al.forEach(o=>o.mo=cl(o.mo+3));L('🐋 Baleias passam perto da ilha! Os peixes vieram junto.');if(n==1)marco('🐋 As primeiras baleias vistas da ilha')}
 cnt('ceu')}
const skyOn=k=>{const s=G&&G.trad&&G.trad.sky;return s&&s.k==k&&G.tt>=s.a&&G.tt<=s.b?s:null},
 trEcl=()=>{const s=skyOn('eclipse');return s?Math.sin(Math.PI*(G.tt-s.a)/(s.b-s.a)):0};
/* desenho do céu, por cima da tela (cometa e aurora só aparecem à noite) */
function trSky(w,h,b){if(!G||!G.trad||!G.trad.sky)return;const c=skyOn('cometa'),au=skyOn('aurora'),dk=cl((.55-b)/.35,0,1);if(dk<=0)return;ctx.save();ctx.globalCompositeOperation='lighter';
 if(c){const u=(G.tt-c.a)/(c.b-c.a),x=w*(.85-u*.55),y=h*(.12+u*.06),an=2.6+c.an,L2=Math.min(w,h)*.33,tx=x+Math.cos(an)*L2,ty=y+Math.sin(an)*L2*-1,g=ctx.createLinearGradient(x,y,tx,ty);
  g.addColorStop(0,'rgba(220,240,255,'+(.75*dk).toFixed(2)+')');g.addColorStop(1,'rgba(120,170,255,0)');ctx.strokeStyle=g;ctx.lineCap='round';for(const lw of[10,5,2]){ctx.lineWidth=lw*h/900;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(tx,ty);ctx.stroke()}
  const hg=ctx.createRadialGradient(x,y,0,x,y,h*.025);hg.addColorStop(0,'rgba(255,255,255,'+dk.toFixed(2)+')');hg.addColorStop(1,'rgba(160,200,255,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(x,y,h*.025,0,7);ctx.fill()}
 if(au){const f=Math.sin(Math.PI*cl((G.tt-au.a)/(au.b-au.a),0,1))*dk;for(let k=0;k<3;k++){const col=['80,255,170','120,200,255','200,120,255'][k];ctx.beginPath();for(let i=0;i<=24;i++){const x=w*i/24,y=h*(.1+k*.05)+Math.sin(i*.55+clock*.35+k)*h*.035;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}
  for(let i=24;i>=0;i--){const x=w*i/24,y=h*(.22+k*.05)+Math.sin(i*.5+clock*.3+k*2)*h*.03;ctx.lineTo(x,y)}ctx.closePath();const g=ctx.createLinearGradient(0,0,0,h*.35);g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.6,'rgba('+col+','+(.16*f).toFixed(2)+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.fill()}}
 ctx.restore()}
/* desenho no mundo: baleias no mar e bandeirinhas no dia do festival */
function trWorld(){if(!G||!G.trad)return;const bw=skyOn('baleias');
 if(bw)for(let i=0;i<3;i++){const an=bw.an+i*.35+clock*.012,d=1.12+i*.05,x=CX+Math.cos(an)*RX*rr(an)*d,y=CY+Math.sin(an)*RY*rr(an)*d,dv=Math.sin(clock*.5+i*2),dir=Math.cos(an+1.57)<0?-1:1;
  if(dv<-.3)continue;ctx.save();ctx.translate(x,y);ctx.scale(dir*1.9,1.9);ctx.globalAlpha=.85;ctx.fillStyle='#2c3e57';ctx.beginPath();ctx.ellipse(0,0,22,7,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-20,0);ctx.lineTo(-32,-7);ctx.lineTo(-30,0);ctx.lineTo(-32,7);ctx.closePath();ctx.fill();
  ctx.fillStyle='#8fa6bf';ctx.beginPath();ctx.ellipse(4,3,12,2.5,0,0,7);ctx.fill();ctx.restore();ctx.globalAlpha=1;
  const sp=(clock*.7+i*.37)%1;if(sp<.25){ctx.fillStyle='rgba(255,255,255,'+(.8*(1-sp*4)).toFixed(2)+')';for(let j=0;j<5;j++){ctx.beginPath();ctx.arc(x+dir*22+(j-2)*4*sp*8,y-16-sp*60+Math.abs(j-2)*sp*16,3,0,7);ctx.fill()}}}
 if(G.trad.festD===G.day){const c=G.st.find(o=>o.k=='civ'&&o.t=='salao')||ST('fire')[0];if(c){const R0=70,cols=['#e74c3c','#f1c40f','#3498db','#2ecc71','#9b59b6'];ctx.strokeStyle='rgba(90,60,30,.8)';ctx.lineWidth=1;
  for(let s=0;s<8;s++){const a0=s/8*6.283,a1=(s+1)/8*6.283,x0=c.x+Math.cos(a0)*R0,y0=c.y+Math.sin(a0)*R0*.6-18,x1=c.x+Math.cos(a1)*R0,y1=c.y+Math.sin(a1)*R0*.6-18;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+8,x1,y1);ctx.stroke();
   for(let j=1;j<6;j++){const t=j/6,px=x0+(x1-x0)*t,py=y0+(y1-y0)*t+8*4*t*(1-t)*.5*2;ctx.fillStyle=cols[(s+j)%5];ctx.beginPath();ctx.moveTo(px-2.5,py);ctx.lineTo(px+2.5,py);ctx.lineTo(px,py+5);ctx.closePath();ctx.fill()}}}}}
/* ---- festival e torneio anual (meio do verão) ---- */
const PROVAS={pesca:['🎣','pesca',a=>(a.sk&&a.sk.pesca||0)*2],corrida:['🏃','corrida',a=>(a.age<40?6:a.age<70?3:0)+(a.en||50)/25],forca:['💪','força',a=>(a.sk&&(a.sk.lenha||0)+(a.sk.construcao||0)||0)+(a.hp||50)/25],colheita:['🧺','colheita',a=>(a.sk&&(a.sk.lavoura||0)+(a.sk.coleta||0))||0],caca:['🏹','arco e flecha',a=>(a.sk&&a.sk.caca||0)*2]};
function festivalDay(){const T=TRD();if((G.day-1)%60!=24)return;const al=G.ag.filter(o=>okP(o)&&!(o.sick>0)&&o.age<130),y=yearN();
 if(al.length<4)return;if(food0()<alv()*2){if(T.fest&&T.fest.length)L('🎪 Sem comida sobrando, o festival deste ano foi cancelado.');return}
 T.festD=G.day;G.festa=G.day;let k=Math.ceil(alv()/3);while(k-->0){if(G.crop>0)G.crop--;else if(G.fruit>0)G.fruit--;else if(G.fishI>0)G.fishI--;else break}
 T.fest=T.fest||[];const nf=T.fest.length+1,ps=Object.keys(PROVAS).sort(()=>R()-.5).slice(0,3),ws=[];
 L('🎪 '+ordN(nf)+' Festival '+deTown()+': a ilha para para as disputas do ano!');if(nf==1)marco('🎪 Primeiro festival e torneio '+deTown());
 for(const p of ps){const[e,nm,sc]=PROVAS[p];let best=null,bs=-1;for(const a of al){const v=sc(a)+R()*6;if(v>bs){bs=v;best=a}}if(!best)continue;
  best.tor=(best.tor||0)+1;best.rp=cl((best.rp||50)+5);best.mo=cl(best.mo+15);remTo(best,'venci a prova de '+nm+' no festival');ws.push([p,best.name]);L('🏆 '+e+' Prova de '+nm+': '+best.name+' venceu!');
  G.fx.push({x:best.x,y:best.y-30,t:clock,e:'🏆'});if(best.tor>=3)legend(best,ela(best,'campeão da ilha','campeã da ilha'),'venceu '+best.tor+' provas nos festivais')}
 G.ag.forEach(o=>{if(o.alive)o.mo=cl(o.mo+8)});T.fest.push({y,d:G.day,w:ws});if(T.fest.length>40)T.fest.shift();cnt('festivais')}
/* ---- estátua do herói ---- */
function statueDay(){const T=TRD(),ob=G.st.find(o=>o.k=='est'&&o.prog<1);
 if(ob){const st=Math.min(3,G.stone||0);if(st<1)return;G.stone-=st;ob.prog=Math.min(1,ob.prog+st/30);if(ob.prog>=1){G.ag.forEach(o=>{if(o.alive)o.mo=cl(o.mo+10)});G.ag.filter(o=>o.alive&&o.fam&&o.fam===ob.fam).forEach(o=>o.rp=cl((o.rp||50)+5));
  L('🗿 A estátua de '+ob.n+' está pronta no centro '+deTown()+'. Todos vieram ver.');marco('🗿 Erguida a estátua de '+ob.n+', '+ob.t);cnt('estatuas')}return}
 const n=G.st.filter(o=>o.k=='est').length;if(n>=2||G.day-(T.estD||-999)<250||((G.stage||0)<2&&alv()<25)||(G.stone||0)<25||G.wood<15)return;
 const done=new Set(G.st.filter(o=>o.k=='est').map(o=>o.hid)),hs=(G.lend||[]).filter(l=>isHero(l)&&!done.has(l.id)).map(l=>({l,a:byId(l.id)})).filter(x=>x.a);if(!hs.length)return;
 hs.sort((p,q)=>(!q.a.alive)-(!p.a.alive)||(q.a.rp||0)-(p.a.rp||0));const{l,a}=hs[0],p=tradSpot(20,40,120)||tradSpot(20,40,170,1);if(!p)return;clearAt(p,30);
 G.wood-=15;T.estD=G.day;G.st.push({k:'est',x:p.x,y:p.y,r:20,hid:a.id,n:a.name,fam:a.fam,t:l.t,sx:a.sex,prog:0});L('🗿 A comunidade começa a esculpir uma estátua de '+a.name+', '+l.t+'.')}
/* desenho do cemitério e da estátua */
function dTrad(o){ctx.save();ctx.translate(o.x,o.y);ctx.scale(o.k=='est'?1.8:1.35,o.k=='est'?1.8:1.35);ctx.translate(-o.x,-o.y);try{dTrad0(o)}finally{ctx.restore()}}
function dTrad0(o){const x=o.x,y=o.y,era=Tnow?Tnow():0;
 if(o.k=='cem'){ctx.fillStyle='rgba(40,60,30,.35)';ctx.fillRect(x-34,y-20,68,40);ctx.strokeStyle=era>=3?'#8d8d8d':'#7a5532';ctx.lineWidth=1.6;ctx.strokeRect(x-34,y-20,68,40);
  ctx.fillStyle=era>=3?'#8d8d8d':'#7a5532';for(let i=0;i<=8;i++){ctx.fillRect(x-34+i*8.5-1,y-24,2,5);ctx.fillRect(x-34+i*8.5-1,y+17,2,5)}
  const gs=o.gr.slice(-24),fl=G.day;gs.forEach((g,i)=>{const gx=x-28+(i%6)*11,gy=y-12+((i/6)|0)*9;ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(gx-3,gy+1,7,2);
   if(g.h){ctx.fillStyle='#cfcfd4';ctx.fillRect(gx-3,gy-7,7,8);ctx.beginPath();ctx.arc(gx+.5,gy-7,3.5,Math.PI,0);ctx.fill();ctx.fillStyle='#f1c40f';ctx.fillRect(gx,gy-6,1.5,1.5)}
   else if(era>=2){ctx.fillStyle='#a9a9b0';ctx.fillRect(gx-2,gy-5,5,6);ctx.beginPath();ctx.arc(gx+.5,gy-5,2.5,Math.PI,0);ctx.fill()}
   else{ctx.fillStyle='#6b4a2a';ctx.fillRect(gx,gy-7,1.6,8);ctx.fillRect(gx-2,gy-5,5.6,1.6)}
   if(g.fl!=null&&fl-g.fl<6){ctx.fillStyle=['#e74c3c','#f39c12','#ecf0f1'][i%3];ctx.beginPath();ctx.arc(gx+3,gy,1.3,0,7);ctx.fill()}
   if(G.trad&&G.trad.mem===G.day&&(H()>17||H()<5)){ctx.fillStyle='rgba(255,210,120,.9)';ctx.fillRect(gx-3,gy-2,1.4,2.5)}})
  return}
 if(o.k=='est'){const p=o.prog==null?1:o.prog;ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y+2,16,6,0,0,7);ctx.fill();ctx.fillStyle='#9a958c';ctx.fillRect(x-12,y-10,24,12);ctx.fillStyle='#b5b0a6';ctx.fillRect(x-14,y-12,28,4);ctx.fillRect(x-14,y-1,28,3);
  if(p>.15){const hh=34*Math.min(1,p),c=p>=1?'#9a7440':'#b9b3a6';ctx.save();ctx.beginPath();ctx.rect(x-12,y-12-hh,24,hh);ctx.clip();ctx.fillStyle=c;ctx.fillRect(x-4,y-30,8,18);ctx.fillRect(x-7,y-28,3,12);ctx.fillRect(x+4,y-34,3,14);
   ctx.beginPath();ctx.arc(x,y-34,4.5,0,7);ctx.fill();if(o.sx=='f'){ctx.beginPath();ctx.moveTo(x-6,y-12);ctx.lineTo(x+6,y-12);ctx.lineTo(x+4,y-24);ctx.lineTo(x-4,y-24);ctx.closePath();ctx.fill()}ctx.restore()}
  if(p<1)scaffold({x,y:y-4},26,44);else if(H()>18||H()<6){ctx.fillStyle='rgba(255,200,110,.85)';ctx.fillRect(x-11,y-13,2,3);ctx.fillRect(x+9,y-13,2,3)}}}
function tradDay(){try{funeralDay();graveDay();skyDay();festivalDay();statueDay()}catch(e){console.error(e)}}
/* ===== MÓDULO 8 · INTERFACE: painel do topo, laço principal, velocidade, zoom e toque ===== */
const bar=(v,c)=>'<span class=br><u style="width:'+Math.round(v*.3)+'px;background:'+c+'"></u></span>';
function ui(){const hr=H(),hh=Math.floor(hr),mm=Math.floor((hr%1)*60);$('mm').style.top=($('dt').getBoundingClientRect().bottom+8)+'px';
 if(GR){const mg=$('mm').getContext('2d'),k=110/W,k2=150/H0;mg.imageSmoothingEnabled=false;mg.drawImage(GR,0,0,110,150);G.st.forEach(o=>{mg.fillStyle=o.k=='hut'?'#fff':o.k=='fire'?'#ff9a2e':'#9c6';mg.fillRect(o.x*k-1.5,o.y*k2-1.5,3,3)});G.ag.forEach(a=>{if(a.alive){mg.fillStyle='#ffe04a';mg.fillRect(a.x*k-2,a.y*k2-2,4,4)}})}
 $('dt').textContent='Dia '+G.day+' · '+SEAS[season()]+' · '+String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')+' '+(G.w=='sol'?(hr>=6&&hr<19?'☀️':'🌙'):G.w=='chuva'?'🌧':'⛈')+' · '+TP()+'°C · 🏛'+civName()+' · 👥'+G.ag.filter(a=>a.alive).length;
 $('brain').textContent=speed>=20?'⏩ acelerado':SAMPLE?(pend?'🧠 pensando…':'🧠 IA ativa'):'⚙ instinto';
 $('inv').innerHTML=((s)=>s.split('  ').filter(Boolean).map(t=>'<span class=sl>'+t+'</span>').join(''))('🪵'+G.wood+'  🧱'+(G.stone||0)+'  🪨'+G.iron+'  ⏳'+G.sand+'  🔮'+G.glass+'  🦌'+G.hide+'  🍖'+G.meat+'  🍎'+G.fruit+'  🐟'+G.fishI+'  🌾'+G.crop+'  🥫'+(G.pres||0)+'  🌱'+G.seeds+'  💧'+Math.round(PD.lvl*100)+'%  🐠'+Math.round(G.fish));
 $('lg').innerHTML=G.log.slice(-4).map(t=>'<div>'+t+'</div>').join('');bookRender();const e=$('inv');if(e&&G){if(e.querySelectorAll)e.querySelectorAll('.pt').forEach(x=>x.remove());if(pets().length&&e.insertAdjacentHTML)e.insertAdjacentHTML('beforeend','<span class="sl pt">🐦 '+tamed().length+'/'+pets().length+(ST('pen').length?' 🏡':'')+'</span>')};const al=G.ag.filter(a=>a.alive),s=al.find(a=>a.id==SELID),cr=al.filter(a=>a!==s).map(a=>[Math.min(a.hu,a.th,a.en,a.hp,a.mo),a]).sort((p,q)=>p[0]-q[0]).slice(0,s?2:3).filter(p=>p[0]<55).map(p=>p[1]),sh=s?[s,...cr]:cr;
$('cards').innerHTML=sh.map(crd).join('')+'<div class=c data-pn="1" style="opacity:.85"><b>👥 '+al.length+' moradores</b><i>toque aqui para a lista e informações da vila</i></div>';if($p('pn').classList.contains('on')&&PTAB!='m')v5render(0);else if($p('pn').classList.contains('on')&&PTAB=='m'&&$p('rl'))$p('rl').innerHTML=v5roster()}
let last=performance.now(),uit=0;
function loop(t){requestAnimationFrame(loop);try{loop2(t)}catch(e){console.error(e)}}
function loop2(t){const dt=Math.min(.1,(t-last)/1000);last=t;clock+=dt;
 if(started&&G&&!G.over&&speed>0){const d0=dt*speed/DL,ns=Math.max(1,Math.ceil(d0/.0025));for(let i=0;i<ns&&!G.over;i++)step(d0/ns);
  if(speed<20&&SAMPLE&&!pend&&t-lastAI>7000&&G.ag.some(a=>a.alive&&!a.kid&&!(G.q[a.id]||[]).length))think();if(speed<20&&SAMPLE&&!gmPend&&G.day>=Math.max(4,gmAt+2))gm();if(speed<20&&SAMPLE&&G.cr.length&&!jPend)judge()}
 if(G){draw();if(t-uit>400){uit=t;ui()}}}
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{speed=+b.dataset.s;document.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',x==b))});
$('go').onclick=async()=>{audio();try{const d=ldSave();if(d&&d.G&&!d.G.over)archive(d.G,'deixada')}catch(e){}newGame($('seed').value);started=true;speed=1;$('ov').style.display='none';
 try{SAMPLE=await window.claude.use('sample')}catch(e){SAMPLE=null}
 if(!SAMPLE){try{const pr=await fetch('/.netlify/functions/ai');if(pr.ok)SAMPLE=async p=>{const r=await fetch('/.netlify/functions/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:p})});if(!r.ok)throw new Error('ai '+r.status);return await r.json()}}catch(e){}}
 if(SAMPLE)think()};
let Z=2.1,PX=0,PY=0,VS=1,VX=0,VY=0;
function vw(){const c0=(innerWidth/2-OX)/S,c1=(innerHeight/2-OY)/S;VS=S*Z;VX=innerWidth/2-(c0+PX)*VS;VY=innerHeight/2-(c1+PY)*VS}
function clampP(){PX=cl(PX,-650,650);PY=cl(PY,-800,800)}
function zoomAt(f,sx,sy){const nz=cl(Z*f,.5,5);if(nz==Z)return;vw();const wx=(sx-VX)/VS,wy=(sy-VY)/VS;Z=nz;vw();PX+=wx-(sx-VX)/VS;PY+=wy-(sy-VY)/VS;clampP()}
const pts=new Map();
cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const o=pts.get(e.pointerId),n=[e.clientX,e.clientY];
 if(pts.size==1){PX-=(n[0]-o[0])/VS;PY-=(n[1]-o[1])/VS}
 else if(pts.size==2){const ot=[...pts].find(([id])=>id!=e.pointerId)[1],d0=Math.hypot(o[0]-ot[0],o[1]-ot[1]),d1=Math.hypot(n[0]-ot[0],n[1]-ot[1]);if(d0>0)zoomAt(d1/d0,(n[0]+ot[0])/2,(n[1]+ot[1])/2)}
 pts.set(e.pointerId,n);clampP()});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,e=>pts.delete(e.pointerId)));
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.12:1/1.12,e.clientX,e.clientY)},{passive:false});
$('zi').onclick=()=>zoomAt(1.25,innerWidth/2,innerHeight/2);$('zo').onclick=()=>zoomAt(.8,innerWidth/2,innerHeight/2);$('zr').onclick=()=>{Z=1;PX=0;PY=0};$('sp').style.opacity=SPR.on?1:.45;$('sp').onclick=()=>{SPR.on=!SPR.on;try{localStorage.setItem('naufrago_spr',SPR.on?'1':'0')}catch(e){}$('sp').style.opacity=SPR.on?1:.45};$('th').style.opacity=SHOWTH?1:.45;$('th').onclick=()=>{SHOWTH=SHOWTH?0:1;try{localStorage.setItem('naufrago_th',SHOWTH)}catch(e){}$('th').style.opacity=SHOWTH?1:.45};$('mu').onclick=()=>{musicOn=!musicOn;if(mg)mg.gain.value=musicOn?.55:0;$('mu').style.opacity=musicOn?1:.45};
const TSPR={},tg=(g,c)=>{const q=g.createRadialGradient(-.38,-.4,.04,0,0,1);q.addColorStop(0,c[2]);q.addColorStop(.5,c[1]);q.addColorStop(1,c[0]);return q};
/* ===== MÓDULO 9 · LIVRO DA ILHA: pessoas, leis e história para o observador ===== */
let VIG;const LITE=Math.min(innerWidth,innerHeight)<700;
function chron(t){if(/[💀👶⛵👩🔥💥🚨🦠⚖📜🏛🎉🤰🐦🐣🏡💔⛈😠🍃💡🏗👑🗳💍🕊🕯✊🏰🏆🎊📯🔓🏃🛡🗣💢🌑🌱🐛❄☀🌪🎭💰🕳🐟🌾🦸📰⚔💘🔮✨⭐✘🌟📚🌋🌊☠⚓🌍🏳📢🏴⛓🗳🤝🛐🌊🌳🌅🌙⭐🌩]/u.test(t)){(G.chron=G.chron||[]).push({d:G.day,t});if(G.chron.length>400)G.chron.shift()}}
const ACTPT={pilfer:'mexendo no estoque',patrol:'fazendo a ronda',preso:'preso na cadeia',mediate:'mediando uma briga',upgrade:'melhorando uma casa',heal:'cuidando de um doente',preserve:'preparando conservas',drink:'bebendo água',eat:'comendo',forage:'colhendo frutas',chop:'cortando madeira',fish:'pescando',spear:'fazendo uma lança',fire:'acendendo fogueira',refuel:'cuidando da fogueira',hut:'construindo cabana',plant:'plantando árvore',farm:'cuidando da lavoura',cistern:'construindo cisterna',rest:'descansando',wander:'passeando',bond:'com o parceiro',mine:'minerando ferro',sand:'coletando areia',hunt:'caçando',craft:'fabricando',talk:'conversando',chat:'conversando',teach:'ensinando',celebrate:'festejando',steal:'roubando',hoard:'escondendo comida',give:'ajudando alguém',attack:'agredindo',civic:'construindo para a comunidade',tame:'domesticando um bichinho',feed:'alimentando bichinhos',pen:'construindo curral'};
let bkTab=0,bkT=0;
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const mb=(v,c)=>'<span class=mb><i style="width:'+Math.round(cl(v))+'%;background:'+c+'"></i></span>';
function bkPessoas(){const al=G.ag.filter(a=>a.alive),dd=G.ag.filter(a=>!a.alive),fm={},nm=l=>l.map(o=>esc(o.name)).join(', ');al.forEach(a=>(fm[a.fam||'—']=fm[a.fam||'—']||[]).push(a));
 const card=a=>{const m=a.mt&&a.mt.alive?a.mt.name:'',s=spouse(a),ps=(a.pa||[]).map(byId).filter(Boolean),ks=kidsOf(a),fr=friends(a).filter(o=>o!==s&&!kin(a,o)).slice(0,3),rv=rivals(a).slice(0,3);
  return '<div class=pc><div class=pn>'+(a.kid?'🧒':a.sex=='f'?'👩':'👨')+' <b>'+esc(a.name)+'</b>'+(a.id===G.leader?' 👑':'')+(G.law&&G.law.judge===a.id?' ⚖':'')+(G.law&&G.law.del===a.id?' 🛡':'')+' <small>'+(a.kid?'criança':esc(a.tr))+(a.tp&&a.tp!='comum'?' · '+TPS[a.tp][0]+' '+TPS[a.tp][1]:'')+(a.role?' · '+esc(a.role):'')+(a.job&&JOBS[a.job]?' · hoje: '+JOBS[a.job][0]+' '+JOBS[a.job][1]:'')+' · '+Math.max(0,G.day-(a.born||1))+' dias na ilha</small></div>'
  +'<div class=pt>'+(a.jail>0?'🔒 preso(a) por mais '+a.jail+' dia(s) · ':'')+(a.crimes?'🚨 '+a.crimes+' crime(s) · ':'')+(a.pg>=0?'🤰 grávida · ':'')+(a.sick>0?'🤒 '+esc(a.dz)+' · ':'')+(a.cl?'🧥 com roupa · ':'')+(a.act=='sleep'&&a.ph==2?'😴 dormindo':esc(ACTPT[a.act]||'pensando'))+(m?' · 🐦 '+esc(m):'')+'</div>'
  +'<div class=g2>'+[['🍖 Fome',a.hu,'#e8a33d'],['💧 Sede',a.th,'#4aa8e0'],['⚡ Energia',a.en,'#d6c52e'],['❤ Vida',a.hp,'#e0455a'],['😊 Moral',a.mo,'#8a6ad0']].map(r=>'<div>'+r[0]+mb(r[1],r[2])+'</div>').join('')+'</div>'
  +'<div class=pt>'+(a.kid?'🎓 educação '+Math.round(a.edu||0)+'%':s?'💍 casal com '+esc(s.name):a.widow!=null?'viúvo(a)':'solteiro(a)')+(ps.length?' · pais: '+nm(ps):'')+(ks.length?' · filhos: '+nm(ks):'')+(fr.length?'<br>🤝 amigos: '+nm(fr):'')+(rv.length?'<br>⚡ rivais: '+nm(rv):'')+'</div>'
  +'<div class=pt>Índole: bondade '+Math.round(a.mr.b)+' · ganância '+Math.round(a.mr.g)+' · violência '+Math.round(a.mr.v)+'<br>Reputação '+Math.round(a.rp)+' · comida guardada '+a.sf+' · 💰 bens '+Math.round(a.w||0)+(a.cr!=null&&G.fe&&G.fe[a.cr]?' · '+G.fe[a.cr].e+' '+esc(G.fe[a.cr].n):'')+'</div>'
  +(a.goal?'<div class=pt>🎯 '+esc(a.goal)+'</div>':'')+((a.mem||[]).length?'<div class=pm>'+a.mem.slice(-4).map(x=>'• '+esc(x)).join('<br>')+'</div>':'')+'</div>'};
 let h=Object.keys(fm).sort((x,y)=>fm[y].length-fm[x].length).map(f=>'<h4>👪 Família '+esc(f)+' ('+fm[f].length+')</h4>'+fm[f].sort((p,q)=>(p.kid-q.kid)||(p.id-q.id)).map(card).join('')).join('');
 if(dd.length)h+='<h4>🪦 Memorial</h4>'+dd.slice(-60).reverse().map(a=>'<div class=pc dead>'+(a.sex=='f'?'👩':'👨')+' <b>'+esc(a.name)+'</b> '+esc(a.fam||'')+' — do dia '+(a.born||1)+' ao dia '+(a.dday||'?')+' · '+esc(a.dcause||a.cause||'causa desconhecida')+'</div>').join('');
 return h||'Ninguém vivo.'}
function bkLeis(){const c=G.chron||[],js=c.filter(e=>/⚖|🚨|🔓|🏃|🛡/.test(e.t)),g=G.gov||{},ld=G.leader!=null?byId(G.leader):null,sy=STY[g.style]||STY.justo,fd=G.feud?[byId(G.feud[0]),byId(G.feud[1])]:null,lw=G.law,nm=id=>{const p=id!=null?byId(id):null;return p&&p.alive?esc(p.name):'—'},pr=G.ag.filter(a=>a.alive&&a.jail>0),jd=lw&&lw.judge!=null?byId(lw.judge):null;
 let h='<h4>👑 Governo</h4>'+(ld&&ld.alive?'<div class=pc><b>'+esc(ld.name)+'</b> (família '+esc(ld.fam||'—')+') · líder '+sy[0]+' '+sy[1]+' desde o dia '+g.since+'<br><small>'+sy[2]+'</small><br>Aprovação: <b>'+(g.ap>=15?'alta':g.ap<-8?'baixa':'média')+'</b> · próxima eleição em '+Math.max(0,(g.next||0)-G.day)+' dia(s)</div>':'<div class=pt>Ainda não há líder. A primeira eleição acontece quando houver 4 adultos.</div>')
 +((g.hist||[]).length?'<div class=pt>'+g.hist.slice().reverse().map(e=>'<b>Dia '+e.d+'</b> — '+esc(e.n)+' ('+(STY[e.s]||sy)[1]+'), '+e.v+' de '+e.t+' votos · '+esc(e.why)).join('<br>')+'</div>':'')
 +(fd&&fd[0]&&fd[1]?'<div class=pt>⚡ Rixa atual: <b>'+esc(fd[0].name)+'</b> e <b>'+esc(fd[1].name)+'</b>. Um líder, mestre ou mediador pode fazer as pazes.</div>':'')
 ;
 h+='<h4>⚖ Justiça</h4>'+(lw?'<div class=pc>Juiz: <b>'+nm(lw.judge)+'</b>'+(jd&&jd.alive?' <small>('+(jd.mr.v-jd.mr.b>20?'severo':jd.mr.b-jd.mr.v>30?'brando':'equilibrado')+(jd.mr.g>70?', ganancioso':'')+')</small>':'')+'<br>Delegado: <b>'+(hasCiv('cadeia')?nm(lw.del):'— (falta construir a cadeia)')+'</b> · Policiais: <b>'+(lw.pol||0)+'</b>'+(pr.length?'<br>🔒 Presos: '+pr.map(a=>esc(a.name)+' ('+a.jail+' d)').join(', '):'<br>Ninguém preso agora.')+'</div>':'<div class=pt>A justiça nasce com a constituição, votada quando o acampamento virar aldeia.</div>');
 h+='<h4>📜 Constituição</h4>'+(lw?(lw.arts.length?lw.arts.map((id,i)=>'<div class=pc>Art. '+(i+1)+' — '+esc(artTxt(id))+'</div>').join(''):'<div class=pt>Nenhum artigo em vigor.</div>')+'<div class=pt>Votada no dia '+lw.since+'. Próxima votação de emendas por volta do dia '+lw.next+'.</div>':'<div class=pt>Ainda não há constituição.</div>');
 if(lw&&lw.hist.length)h+='<h4>🗳 Votações</h4>'+lw.hist.slice().reverse().slice(0,30).map(e=>'<div class=pt><b>Dia '+e.d+'</b> — '+(e.by=='constituinte'?'📜 ':e.ok?'✔ ':'✘ ')+esc(e.t)+' <small>('+e.y+' a '+e.n+(e.by!='constituinte'?', proposta de '+esc(e.by):'')+')</small></div>').join('');
 if(G.civ.laws.length)h+='<h4>📜 Leis do conselho</h4>'+G.civ.laws.map((l,i)=>'<div class=pc>'+(i+1)+'. '+esc(l)+'</div>').join('');
 if(G.strat)h+='<h4>📋 Estratégia do conselho</h4><div class=pc>'+esc(G.strat)+'</div>';
 return h+'<h4>⚖ Crimes e sentenças</h4>'+(js.length?js.slice(-30).reverse().map(e=>'<div class=pt><b>Dia '+e.d+'</b> — '+esc(e.t)+'</div>').join(''):'<div class=pt>Nenhum crime registrado.</div>')}
function bkHist(){const c=(G.chron||[]).slice(-150).reverse(),st=G.stage||0,nx=STREQ[st+1],hs=G.hist||[],yr=d=>Math.floor((d-1)/60)+1;
 let h='<div class=pc>🏰 <b>'+(st?STG[st][0]+' de '+esc(G.town||''):'Acampamento')+'</b> · ano '+yr(G.day)+' · dia '+G.day+' · Era '+ERAS[era()]+'<br>🔑 código da ilha <b>'+esc(G.code||'—')+'</b> · 🗺 '+esc(worldDesc(G.world))+'<br>👥 '+alv()+' moradores (máx. '+G.maxp+', limite atual '+popCap()+') · 👶 '+G.births+' nascimentos · 💀 '+G.deaths+' mortes'+(G.cnt?'<br>'+[['💍','casais',G.cnt.casais],['🗳','eleições',G.cnt.eleicoes],['🕊','mediações',G.cnt.mediacoes],['⛵','navios',G.cnt.navios],['🦠','epidemias',G.cnt.epidemias],['🔥','incêndios',G.cnt.incendios],['🎊','festas',G.cnt.festas],['🚨','crimes',G.cnt.crimes],['🔒','prisões',G.cnt.prisoes],['🚪','exílios',G.cnt.exilios],['☠','execuções',G.cnt.execucoes],['✊','revoltas',G.cnt.revoltas],['📜','emendas',G.cnt.emendas],['🌀','grandes acasos',G.cnt.destino]].filter(x=>x[2]).map(x=>x[0]+' '+x[2]+' '+x[1]).join(' · '):'')+'</div>';
 h+=nx?'<h4>🎯 Para virar '+STG[st+1][0].toLowerCase()+'</h4><div class=pt>'+nx.map(r=>(r[1]()?'✔ ':'○ ')+r[0]).join('<br>')+'</div>':'<h4>🏆 Grande obra</h4><div class=pt>'+(hasCiv('farol')?'✔ O Farol foi concluído.':'○ Construir o Farol: exige Navegação, porto e 4 vidros; sobe em 20 etapas de 2 de madeira e 3 de pedra.'+(G.st.some(c=>c.t=='obra')?' <b>Etapa '+G.st.find(c=>c.t=='obra').p+' de 20.</b>':''))+'</div>';
 if(hs.length>2){const mx=Math.max(1,...hs.map(e=>e.p)),pts=hs.map((e,i)=>(i/(hs.length-1)*300).toFixed(1)+','+(58-e.p/mx*52).toFixed(1)).join(' ');h+='<h4>📈 População do dia '+hs[0].d+' ao '+hs[hs.length-1].d+' (máx. '+mx+')</h4><svg viewBox="0 0 300 60" preserveAspectRatio="none" style="width:100%;height:70px;background:rgba(0,0,0,.06);border-radius:6px"><polyline fill="none" stroke="#3f7a35" stroke-width="2" points="'+pts+'"/></svg>'}
 if(G.dc)h+='<h4>💀 Causas de morte</h4><div class=pt>'+Object.entries(G.dc).sort((x,y)=>y[1]-x[1]).map(e=>esc(e[0])+' <b>'+e[1]+'</b>').join(' · ')+'</div>';
 h+='<h4>🗿 Marcos</h4>'+((G.marcos||[]).length?G.marcos.slice().reverse().map(e=>'<div class=pt><b>Dia '+e.d+'</b> (ano '+yr(e.d)+') — '+esc(e.t)+'</div>').join(''):'<div class=pt>Nenhum marco ainda.</div>');
 return h+'<h4>🕮 Crônica</h4>'+(c.length?c.map(e=>'<div class=pt><b>Dia '+e.d+'</b> — '+esc(e.t)+'</div>').join(''):'<div class=pt>A história ainda vai começar...</div>')}
function bkNat(){const n=alv(),bs=bioShare(),s=season(),c=(G.day-1)%60,wild=pets().filter(p=>!p.tame).length,adt=G.trees.filter(t=>t.age>=1).length,cs=ST('cist'),cw=cs.length?cs.reduce((t,x)=>t+x.w,0)/cs.length:0,per=G.fruit+G.fishI+G.meat,
 dias=n?(G.fruit*20+G.fishI*45+G.meat*50+G.crop*32+(G.pres||0)*40)/(n*27):0,row=(l,v,mx,col,x)=>'<div>'+l+' <b>'+x+'</b>'+mb(v/mx*100,col)+'</div>';
 return '<div class=pc>🗺 Esta ilha: <b>'+esc(worldDesc(G.world))+'</b></div><div class=pc>'+SEAS[s]+' · dia '+((G.day-1)%15+1)+' de 15 · '+TP()+'°C · '+(s==3?'<b>inverno agora</b>':'inverno em <b>'+(45-c)+' dias</b>')+'</div>'
 +'<h4>🗺 Biomas da ilha</h4><div class=g2>'+row('🌲 Floresta',bs.f,1,'#2f7a35',Math.round(bs.f*100)+'%')+row('🌾 Campo',bs.c,1,'#9ac24a',Math.round(bs.c*100)+'%')+row('⛰ Rochas',bs.r,1,'#8c8f8a',Math.round(bs.r*100)+'%')+'</div><div class=pt>Árvores e bichinhos vivem na floresta, arbustos e animais de caça no campo, e o ferro fica nas rochas.</div>'
 +'<h4>🐟 Vida selvagem</h4><div class=g2>'+row('🐠 Peixes no mar',G.fish,fishK(),'#4aa8e0',Math.round(G.fish)+' de '+Math.round(fishK()))+row('🦌 Animais de caça',G.an.length,gameK(),'#b07a44',G.an.length+' de '+gameK())+row('🐦 Bichinhos selvagens',wild,10,'#3fa7a0',wild)+row('🌳 Árvores adultas',adt,110,'#3f9b4a',adt)+'</div>'
 +'<div class=pt>'+(G.fish<fishK()*.3?'⚠ Defeso: a pesca está suspensa até o mar se recuperar.':'A pesca está liberada.')+(G.an.length<=gameK()*.4?' ⚠ Caça suspensa até a manada se recuperar.':' A caça está liberada.')+'</div>'
 +'<h4>💧 Água</h4><div class=g2>'+row('Lagoa',PD.lvl,1,'#4aa8e0',Math.round(PD.lvl*100)+'%')+row('Cisternas ('+cs.length+')',cw,tec('ceramica')?150:100,'#4aa8e0',Math.round(cw/(tec('ceramica')?150:100)*100)+'%')+'</div>'
 +'<h4>🍽 Comida estocada</h4><div class=g2>'+row('🍎🐟🍖 Perecível',per,Math.max(1,n*6),'#e8a33d',per)+row('🌾 Grãos',G.crop,Math.max(1,n*6),'#c9a82a',G.crop)+row('🥫 Conservas',G.pres||0,Math.max(1,n*10),'#b0623a',G.pres||0)+'</div>'
 +'<div class=pt>Dá para cerca de <b>'+Math.round(dias)+' dias</b> para '+n+' pessoa(s). O inverno dura 15 dias e quase nada cresce nele.</div>'}
function bkCiv(){const ad=G.ag.filter(a=>a.alive&&!a.kid),hs=ST('hut'),lv=[1,2,3].map(l=>hs.filter(h=>(h.lv||1)==l).length);
 let h='<div class=pc>🏛 <b>Era '+ERAS[era()]+'</b> · '+civName()+' · 💡 conhecimento <b>'+Math.floor(G.know||0)+'</b> (+'+knowRate().toFixed(1)+' por dia)</div>';
 h+='<h4>💡 Tecnologias</h4>'+TECH.map(t=>{const k=tec(t[0]);return '<div class=pt>'+(k?'✔':'○')+' <b>'+t[1]+'</b> — '+t[4]+' <small>('+(k?(G.tech[t[0]]>1?'dia '+G.tech[t[0]]:'já conhecida'):(t[2]?'custa '+t[2]+' de conhecimento':'descoberta na prática')+(t[3]()?'':'; requisito: '+t[5]))+')</small></div>'}).join('');
 h+='<h4>🏠 Moradias</h4><div class=pt>'+lv[0]+' cabana(s) · '+lv[1]+' casa(s) de madeira · '+lv[2]+' casa(s) de pedra · lugar para <b>'+popCap()+'</b> pessoas</div>';
 h+='<h4>🏗 Prédios</h4>'+CV.map(c=>{const k=hasCiv(c[0]),rq=TECH.find(t=>t[0]==c[3]);return '<div class=pt>'+(k?'✔':'○')+' <b>'+c[4]+'</b> — '+c[5]+(k?'':' <small>('+[c[1]?c[1]+' madeira':'',c[2]?c[2]+' pedra':''].filter(Boolean).join(' e ')+(rq&&!tec(c[3])?'; requer '+rq[1]:'')+')</small>')+'</div>'}).join('');
 h+='<h4>⚒ Trabalho de hoje</h4>'+(ad.length<4?'<div class=pt>Com menos de 4 adultos, cada um decide sozinho o que fazer.</div>':'<div class=g2>'+Object.keys(JOBS).map(j=>{const c=ad.filter(a=>a.job==j);return c.length?'<div>'+JOBS[j][0]+' '+JOBS[j][1]+' <b>'+c.length+'</b><br><small>'+c.slice(0,4).map(a=>esc(a.name)).join(', ')+(c.length>4?'…':'')+'</small></div>':''}).join('')+'</div>');
 return h}
function bookRender(force){const b=$('book');if(!b||!b.classList.contains('on')||!G)return;const n=performance.now();if(!force&&n-bkT<1200)return;bkT=n;const c=$('bkc'),st=c.scrollTop;
 $('bktabs').innerHTML=['👥 Pessoas','📜 Leis e governo','⚔ Poder','🌍 Mundo','🏛 História','🌟 Lendas','🌿 Natureza','🏗 Civilização'].map((t,i)=>'<button data-t='+i+(i==bkTab?' class=on':'')+'>'+t+'</button>').join('');
 c.innerHTML=[bkPessoas,bkLeis,bkPoder,bkMundo,bkHist,bkLendas,bkNat,bkCiv][bkTab]();c.scrollTop=st}
$('bk').onclick=()=>{$('book').classList.add('on');bookRender(1)};
$('bkx').onclick=()=>$('book').classList.remove('on');
$('bktabs').onclick=e=>{const t=e.target.dataset&&e.target.dataset.t;if(t!=null){bkTab=+t;$('bkc').scrollTop=0;bookRender(1)}};
/* ===== MÓDULO 10 · BICHINHOS: dados de apoio (as regras estão nas funções do módulo 2) ===== */
INS.tame='Vou tentar domesticar um bichinho.';INS.feed='Os bichinhos precisam comer.';INS.pen='Vou construir um curral.';
const NA=['tame','feed','pen'],PNM=['Pip','Nina','Tuco','Lola','Bento','Mimi','Zeca','Duda','Fifi','Otto','Lili','Bolt'];
const pets=()=>G.bush.filter(b=>b.pet),tamed=()=>pets().filter(b=>b.tame);
const rem=t=>{if(G)G.ag.forEach(a=>{if(a.alive&&!a.kid)a.mem=(a.mem||[]).concat('D'+G.day+': '+t).slice(-6)})};
function mkPet(x,y,tame,age,h,sex){let _res39;_fim39:{const p={pet:1,id:G.id++,x,y,tx:x,ty:y,h:h==null?pick([130,150,170,190,205]):h,sex:sex||(R()<.5?'m':'f'),age:age==null?4:age,tame:tame?1:0,hu:70,rd:null,f:1,mv:0,name:pick(PNM),ld:-99,cd:0,fr:-1e9};G.bush.push(p);{_res39=p;break _fim39}}const p=_res39;p.alive=1;return p}
/* ===== MÓDULO 11 · SALVAMENTO: salvar, cópia de reserva, restaurar, continuar e resumo ===== */
const SK='naufrago_save_v1',SKB='naufrago_save_bak',SV=2;let lastBak=0;
function snapData(){const g=Object.assign({},G,{q:{},conv:null,fx:[]});return JSON.stringify({v:SV,t:Date.now(),gm:gmAt,lw:lawAt,pd:PD.lvl,G:g},(k,v)=>k==='o'?undefined:(k==='mt'||k==='rd')?(v&&v.id!=null?{ref:v.id}:v&&v.ig!=null?v:null):v)}
function sane(g){try{return!!(g&&g.ag.length&&Array.isArray(g.st)&&Array.isArray(g.bush)&&isFinite(g.tt)&&g.ag.every(a=>isFinite(a.hu)&&isFinite(a.hp)&&isFinite(a.x)&&isFinite(a.y)))}catch(e){return false}}
function ldSave(){for(const k of[SK,SKB]){try{const raw=localStorage.getItem(k);if(!raw)continue;const d=JSON.parse(raw);if(d&&d.G&&(d.v||1)<=SV&&Array.isArray(d.G.ag)&&d.G.ag.length&&Array.isArray(d.G.bush)&&Array.isArray(d.G.st))return d}catch(e){}}return null}
function snap(){if(TESTING||!G||!started||G.over||!sane(G))return;try{const n=snapData(),cur=localStorage.getItem(SK);if(cur&&Date.now()-lastBak>180000){try{if(JSON.parse(cur).G){localStorage.setItem(SKB,cur);lastBak=Date.now()}}catch(e){}}localStorage.setItem(SK,n)}catch(e){if(!snap.w){snap.w=1;L('⚠ Não foi possível salvar (armazenamento cheio ou bloqueado).')}}}
function fixRefs(){const num=(o,k,d)=>{if(!isFinite(o[k])||o[k]===null)o[k]=d};const ids=new Set();G.ag=G.ag.filter(a=>a&&a.id!=null&&!ids.has(a.id)&&ids.add(a.id));
G.id=Math.max(G.id||0,...G.ag.map(a=>a.id+1),...G.bush.filter(b=>b.pet).map(b=>b.id+1));
for(const a of G.ag){['hu','th','en','hp','mo'].forEach(k=>num(a,k,60));num(a,'x',CX);num(a,'y',CY);num(a,'bond',0);num(a,'sf',0);num(a,'rp',50);if(!a.mr)a.mr={b:50,g:40,v:20};if(!a.tp)a.tp='comum';a.hist=a.hist||[];a.rel=a.rel||{};a.fam=a.fam||pick(SOBR);a.edu=a.edu||0;if(a.sp===undefined)a.sp=null;if(a.sp!=null){const s=G.ag.find(o=>o.id==a.sp);if(!s||!s.alive||s.sp!=a.id)a.sp=a.alive?null:a.sp}if(a.mt&&a.mt.alive===0)a.mt=null}
for(const b of G.bush)if(b.pet){if(b.rd&&!b.rd.alive)b.rd=null;num(b,'x',CX);num(b,'y',CY);num(b,'hu',60)}
G.st=G.st.filter(o=>o&&isFinite(o.x)&&isFinite(o.y));G.civ=G.civ||{k:0,laws:[],hist:[]};G.civ.laws=G.civ.laws||[];G.civ.hist=G.civ.hist||[];G.cr=G.cr||[];G.chron=G.chron||[];if(!G.gov)G.gov={leader:G.leader==null?null:G.leader,style:'justo',since:G.day,next:G.day,low:0,hist:[]}}
function restore(){try{const d=ldSave();if(!d)return 0;G=d.G;PD.lvl=d.pd;gmAt=d.gm||0;lawAt=d.lw||0;gmPend=0;jPend=0;
 const pt=id=>G.bush.find(b=>b.pet&&b.id==id),ag=id=>G.ag.find(a=>a.id==id);
 for(const b of G.bush)if(b.pet){b.rd=b.rd&&b.rd.ref!=null?ag(b.rd.ref)||null:null;b.alive=1}
 for(const a of G.ag){a.mt=a.mt&&a.mt.ref!=null?pt(a.mt.ref)||null:null;a.act=0;a.o=0;a.ph=0;a.wk=0;a.tx=a.x;a.ty=a.y}
 fixRefs();G.q={};G.conv=null;G.fx=[];G.boat=null;G.ship=null;G.nc=0;G.cv=0;G.hist=G.hist||[];GRs=-1}catch(e){return 0}
 G.ag.forEach(initSk);if(G.isl){RP=G.isl.rp;PD.x=G.isl.pd.x;PD.y=G.isl.pd.y;PD.r=G.isl.pd.r}CODE=G.code||'';setBio(G.isl&&G.isl.bio);decor();fixEco();try{assignJobs()}catch(e){}return 1}
async function cont(){let away=0;try{away=(Date.now()-JSON.parse(localStorage.getItem(SK)).t)/1000}catch(e){}
if(!restore())return;started=true;speed=0;$('ov').style.display='none';const n=Math.min(away,1200),steps=Math.floor(n*10);
if(steps>30){const b={d:G.day,b:G.births,x:G.deaths,p:alv()};SAMPLE=null;let i=0;while(i<steps&&!G.over){for(let k=0;k<250&&i<steps;k++,i++)step(.1/DL);$('brain').textContent='⏳ simulando ausência '+Math.round(i/steps*100)+'%';await new Promise(r=>setTimeout(r,0))}
if(!G.over)L('⏳ Você ficou fora '+(away>3600?Math.round(away/3600)+' h':Math.round(away/60)+' min')+(away>1200?' (simulei 20 min)':'')+': +'+(G.day-b.d)+' dias, 👶 '+(G.births-b.b)+', 💀 '+(G.deaths-b.x)+', população '+b.p+' → '+alv())}
speed=1;audio();try{SAMPLE=await window.claude.use('sample')}catch(e){SAMPLE=null}
if(!SAMPLE){try{const pr=await fetch('/.netlify/functions/ai');if(pr.ok)SAMPLE=async p=>{const r=await fetch('/.netlify/functions/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:p})});if(!r.ok)throw new Error('ai '+r.status);return await r.json()}}catch(e){}}
if(SAMPLE)think()}
function evoHTML(d){const g=d.G,al=g.ag.filter(a=>a.alive),m=Math.round((Date.now()-d.t)/60000);
return '<b>Vila salva</b> (há '+(m<60?m+' min':m<1440?Math.round(m/60)+' h':Math.round(m/1440)+' dias')+')<br>Dia <b>'+g.day+'</b> · População <b>'+al.length+'</b> (máx. '+g.maxp+') · 👶 '+g.births+' · 💀 '+g.deaths+'<br>🐦 Bichinhos domesticados: <b>'+g.bush.filter(b=>b.pet&&b.tame).length+'</b> · 🏠 Cabanas: '+g.st.filter(s=>s.k=='hut').length+' · 🌾 Lavouras: '+g.st.filter(s=>s.k=='farm').length+'<br>'+(g.strat?'📋 '+g.strat+'<br>':'')+'<small>'+g.log.slice(-3).join('<br>')+'</small>'}
function evoChart(h){if(!h||h.length<2)return null;const c=document.createElement('canvas');c.width=300;c.height=80;c.style.cssText='width:min(300px,86vw);height:80px;background:rgba(255,255,255,.07);border-radius:8px;margin:6px 0';const x=c.getContext('2d'),n=h.length;
[['p','#7ddc5a'],['b','#58b6ff'],['f','#ffb347']].forEach(([k,col])=>{const m=Math.max(1,...h.map(e=>e[k]));x.strokeStyle=col;x.lineWidth=2;x.beginPath();h.forEach((e,i)=>{const X=4+i/(n-1)*292,Y=76-e[k]/m*60;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()});
x.fillStyle='rgba(255,255,255,.75)';x.font='10px sans-serif';x.fillText('Evolução: 🟢 pessoas 🔵 bichinhos 🟠 comida (dia '+h[0].d+' a '+h[n-1].d+')',6,11);return c}
(function(){try{const d=ldSave();if(d){if(d.G){$('ovp').innerHTML=evoHTML(d);const go=$('go');go.textContent='Novo jogo (apaga o salvo)';const b=document.createElement('button');b.id='cont';b.textContent='▶ Continuar de onde parei';b.className=go.className;b.style.cssText=go.style.cssText+';margin-bottom:8px';go.parentNode.insertBefore(b,go);const ch=evoChart(d.G.hist);if(ch)go.parentNode.insertBefore(ch,b);b.onclick=cont}}}catch(e){}
const sv=document.createElement('button');sv.textContent='💾';sv.onclick=()=>{snap();if(G&&started)L('💾 Progresso salvo.')};$('ctl').appendChild(sv)})();
setInterval(snap,10000);addEventListener('visibilitychange',()=>{if(document.hidden)snap()});addEventListener('pagehide',snap);
/* ===== MÓDULO 12 · HABILIDADES, POPULAÇÃO E PAINEL DO OBSERVADOR ===== */
const SKL={lenha:['🪓','Lenhador'],coleta:['🍎','Coletor'],caca:['🏹','Caçador'],pesca:['🎣','Pescador'],lavoura:['🌾','Agricultor'],construcao:['🔨','Construtor'],oficio:['⚒','Artesão'],convivio:['💬','Mediador'],pastoreio:['🐦','Pastor']};
const SKM={chop:'lenha',forage:'coleta',hunt:'caca',fish:'pesca',farm:'lavoura',plant:'lavoura',hut:'construcao',fire:'construcao',refuel:'construcao',cistern:'construcao',civic:'construcao',mine:'oficio',craft:'oficio',upgrade:'construcao',heal:'convivio',patrol:'convivio',mediate:'convivio',preserve:'oficio',sand:'oficio',spear:'oficio',talk:'convivio',teach:'convivio',give:'convivio',celebrate:'convivio',bond:'convivio',tame:'pastoreio',feed:'pastoreio',pen:'pastoreio'};
const ACTL={pilfer:'mexendo no estoque',patrol:'fazendo a ronda',preso:'preso na cadeia',mediate:'mediando uma briga',upgrade:'melhorando uma casa',heal:'cuidando de um doente',preserve:'preparando conservas',drink:'bebendo',eat:'comendo',forage:'colhendo frutas',chop:'cortando madeira',fish:'pescando',spear:'fazendo lança',fire:'acendendo fogo',refuel:'alimentando o fogo',hut:'construindo cabana',plant:'plantando árvore',farm:'cuidando da lavoura',cistern:'construindo cisterna',steal:'roubando comida',hoard:'acumulando comida',give:'dividindo comida',attack:'brigando',civic:'construindo prédio cívico',talk:'conversando',teach:'ensinando',celebrate:'festejando',mine:'minerando',sand:'juntando areia',hunt:'caçando',craft:'fabricando',bond:'namorando',sleep:'dormindo',rest:'descansando',wander:'passeando',tame:'domesticando bichinho',feed:'alimentando bichinhos',pen:'construindo curral'};
const NMS=['Ari','Beto','Cida','Dino','Eva','Fabi','Gil','Hana','Ivo','Jade','Kai','Lara','Malu','Nico','Olga','Paco','Quim','Rita','Saulo','Tati','Uri','Vera','Yara','Zico','Alba','Bruno','Clara','Dora','Enzo','Flor','Gaia','Hugo','Inês','Jonas','Kira','Luca','Maya','Nuno','Opal','Pablo','Rui','Sara','Tom','Vitor','Wanda','Zeca'];
const initSk=a=>{if(a.sk)return;a.sk={};const ks=Object.keys(SKL);ks.forEach(k=>a.sk[k]=rnd(0,1.2));a.tal=[];while(a.tal.length<2){const k=pick(ks);if(!a.tal.includes(k))a.tal.push(k)}a.tal.forEach(k=>a.sk[k]+=rnd(1.5,3.5))};
const alv=()=>G.ag.filter(a=>a.alive).length,v5top=a=>Math.max(0,...Object.values(a.sk||{})),v5min=a=>Math.min(a.hu,a.th,a.en,a.hp);
const ttl=a=>{if(a.role)return a.role;const e=Object.entries(a.sk||{}).sort((p,q)=>q[1]-p[1])[0];return a.kid?'Criança':e&&e[1]>=2?SKL[e[0]][1]:'Sem especialidade'};
const pnd=(ac,f)=>G.ag.filter(x=>x.alive&&x.act==ac&&(!f||f(x))).length,popCap=()=>Math.min(STG[G.stage||0][1],3+hutCap());
const BC=['#e0455a','#e8a33d','#4aa8e0','#e8d63d','#b08ae0'],bv=a=>[a.hp,a.hu,a.th,a.en,a.mo];
/* toque no mapa seleciona um morador */
let tp0=null;cv.addEventListener('pointerdown',e=>{tp0=[e.clientX,e.clientY,performance.now()]});
cv.addEventListener('pointerup',e=>{if(!tp0||!G||!started)return;const d=Math.hypot(e.clientX-tp0[0],e.clientY-tp0[1]),t=performance.now()-tp0[2];tp0=null;if(d>8||t>500)return;vw();const wx=(e.clientX-VX)/VS,wy=(e.clientY-VY)/VS;let b=null,bd=26;for(const a of G.ag)if(a.alive){const q=Math.hypot(a.x-wx,a.y-10-wy);if(q<bd){bd=q;b=a}}SELID=b?b.id:null;if(b){ui()}});
/* painel do observador */
document.head.insertAdjacentHTML('beforeend','<style>#pn{position:fixed;inset:0;z-index:60;background:rgba(8,14,24,.97);color:#e8eef8;display:none;flex-direction:column;font:13px/1.45 system-ui,sans-serif}#pn.on{display:flex}#pn .tb{display:flex;gap:6px;padding:10px;padding-top:calc(10px + env(safe-area-inset-top,0px));border-bottom:1px solid #26364f}#pn button,#pn select,#pn input{font:inherit;color:#e8eef8;background:#152036;border:1px solid #334155;border-radius:8px;padding:7px 9px}#pn .tb button.on{border-color:#4ade80;background:#1d3a2c}#pn .bd{flex:1;overflow:auto;padding:10px;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}.rw{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid #26364f;border-radius:10px;margin-bottom:6px;background:#0f1a2c}.rw b{flex:1;min-width:0}.rw small{color:#94a3b8;display:block;font-weight:400}.mb{display:flex;gap:2px;align-items:flex-end;height:24px}.mb i{display:block;width:5px;border-radius:2px}.sb{display:flex;align-items:center;gap:6px;margin:3px 0}.sb span{width:118px;font-size:12px}.sb div{flex:1;height:8px;background:#1f2937;border-radius:4px;overflow:hidden}.sb div i{display:block;height:100%}.sb em{width:30px;font-style:normal;text-align:right;font-size:12px}.kv{display:grid;grid-template-columns:1fr 1fr;gap:3px 10px}.kv span{color:#94a3b8}.hd{font-weight:700;margin:14px 0 4px;color:#9fe8b8}.ln{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}</style><div id="pn"><div class="tb"><button data-t="v">🏛 Vila</button><button data-t="m">👥 Moradores</button><button data-t="d">🧍 Detalhe</button><button id="px" style="margin-left:auto">✖</button></div><div class="bd" id="pb"></div></div>');
let PTAB='v',CHC={n:-1,el:null};const $p=id=>document.getElementById(id);
const sbar=(l,v,c,x)=>'<div class="sb"><span>'+l+'</span><div><i style="width:'+Math.round(Math.max(0,Math.min(100,v)))+'%;background:'+c+'"></i></div><em>'+(x==null?Math.round(v):x)+'</em></div>';
const mbars=a=>'<div class="mb">'+bv(a).map((q,i)=>'<i style="height:'+Math.max(2,Math.round(q/100*22))+'px;background:'+(q<25?'#ff3b3b':BC[i])+'"></i>').join('')+'</div>';
const rowH=a=>'<div class="rw" data-id="'+a.id+'"><div style="font-size:20px">'+(a.kid?'🧒':a.sex=='f'?'👩':'👨')+'</div><b>'+esc(a.name)+'<small>'+esc(ttl(a))+' · '+(a.age|0)+' anos · '+esc(a.sick>0?'🤒 '+a.dz:a.act&&a.ph==2?'dormindo':ACTL[a.act]||'pensando')+'</small></b>'+mbars(a)+'</div>';
function v5roster(){const q=($p('rq')||{}).value||'',f=($p('rf')||{}).value||'t',o=($p('ro')||{}).value||'n';let l=G.ag.filter(a=>a.alive);
if(q)l=l.filter(a=>(a.name+' '+ttl(a)).toLowerCase().includes(q.toLowerCase()));if(f=='a')l=l.filter(a=>!a.kid);if(f=='c')l=l.filter(a=>a.kid);if(f=='d')l=l.filter(a=>a.sick>0);if(f=='k')l=l.filter(a=>v5min(a)<35);
const m={n:(a,b)=>a.name.localeCompare(b.name),f:(a,b)=>a.hu-b.hu,v:(a,b)=>a.hp-b.hp,i:(a,b)=>b.age-a.age,h:(a,b)=>v5top(b)-v5top(a),c:(a,b)=>Math.min(a.hu,a.th,a.en,a.hp,a.mo)-Math.min(b.hu,b.th,b.en,b.hp,b.mo)};l.sort(m[o]);
return '<small style="color:#94a3b8">'+l.length+' de '+alv()+' moradores</small>'+(l.map(rowH).join('')||'<p>Ninguém encontrado.</p>')}
function v5vila(){const al=G.ag.filter(a=>a.alive),ad=al.filter(a=>!a.kid),av=k=>al.length?Math.round(al.reduce((s,a)=>s+a[k],0)/al.length):0,food=food0(),pw=pets();
const tops=Object.keys(SKL).map(k=>{const b=ad.slice().sort((p,q)=>(q.sk[k]||0)-(p.sk[k]||0))[0];return b?'<div class="sb"><span>'+SKL[k][0]+' '+SKL[k][1]+'</span><div><i style="width:'+(b.sk[k]*10)+'%;background:#58b6ff"></i></div><em style="width:90px">'+esc(b.name)+' '+b.sk[k].toFixed(1)+'</em></div>':''}).join('');
let h='<div class="hd">📊 Resumo</div><div class="kv"><div><span>Dia</span> '+G.day+' · '+SEAS[season()]+'</div><div><span>Clima</span> '+G.w+' · '+TP()+'°C</div><div><span>População</span> <b>'+al.length+'</b> (máx. '+G.maxp+')</div><div><span>Adultos/crianças</span> '+ad.length+'/'+(al.length-ad.length)+'</div><div><span>Nascimentos</span> '+G.births+'</div><div><span>Mortes</span> '+G.deaths+'</div><div><span>Doentes</span> '+al.filter(a=>a.sick>0).length+'</div><div><span>👑 Líder</span> '+esc((G.ag.find(x=>x.id==G.leader&&x.alive)||{name:'—'}).name)+'</div><div><span>Rotina agora</span> '+ROT[blk()]+'</div><div><span>Grávidas</span> '+al.filter(a=>a.pg>=0).length+'</div><div><span>Civilização</span> '+esc(civName())+'</div><div><span>Comida/pessoa</span> '+(al.length?(food/al.length).toFixed(1):0)+'</div></div>';
h+='<div class="hd">🎒 Estoque</div><div class="ln">'+[['🪵',G.wood],['🪨',G.iron],['⏳',G.sand],['🔮',G.glass],['🦌',G.hide],['🍖',G.meat],['🍎',G.fruit],['🐟',G.fishI],['🌾',G.crop],['🌱',G.seeds]].map(x=>'<span class="sl">'+x[0]+x[1]+'</span>').join('')+'</div>';
h+='<div class="hd">🏗 Construções</div><div class="ln"><span class="sl">🏠 cabanas '+ST('hut').length+'</span><span class="sl">🌾 lavouras '+ST('farm').length+'</span><span class="sl">💧 cisternas '+ST('cist').length+'</span><span class="sl">🔥 fogueiras '+ST('fire').length+'</span><span class="sl">🏛 cívicos '+ST('civ').length+'</span><span class="sl">🏡 currais '+ST('pen').length+'</span></div>';
h+='<div class="hd">🐦 Bichinhos</div>'+pw.filter(p=>p.tame).length+' domesticados · '+pw.filter(p=>!p.tame).length+' selvagens'+(G.civ.laws.length?'<div class="hd">📜 Leis</div>'+G.civ.laws.map(esc).join('<br>'):'');
h+='<div class="hd">🎯 Estratégia do conselho</div>'+esc(G.strat||'—')+'<div class="hd">🧠 Maiores especialistas</div>'+tops+'<div class="hd">📈 Evolução</div><div id="evo"></div><div class="hd">🛠 Diagnóstico</div>'+(ERRS.length?ERRS.slice(0,3).map(esc).join('<br>'):'sem erros registrados')+'<div class="hd">📖 Diário</div>'+G.log.slice(-12).reverse().map(t=>'<div>'+esc(t)+'</div>').join('');return h}
function v5det(){const a=G.ag.find(x=>x.id==SELID&&x.alive);if(!a)return '<p>Toque em um morador na lista (👥) ou no mapa para ver os detalhes.</p>';
const pr=ptn(a),mt=a.mt&&a.mt.alive?a.mt:null,sk=Object.entries(a.sk||{}).sort((p,q)=>q[1]-p[1]);
let h='<div class="ln"><button data-a="prev">◀</button><button data-a="next">▶</button><button data-a="map">📍 Ver no mapa</button><button data-a="fol">'+(FOL==a.id?'⏹ Parar de seguir':'👁 Seguir')+'</button><button data-a="fav">'+(G.fav==a.id?'★ Favorito':'☆ Favoritar')+'</button></div><div style="font-size:18px;font-weight:700">'+(a.kid?'🧒':a.sex=='f'?'👩':'👨')+' '+esc(a.name)+'</div><div style="color:#9fe8b8">'+esc(ttl(a))+'</div>';
h+=sbar('❤ Vida',a.hp,'#e0455a')+sbar('🍖 Fome (saciedade)',a.hu,'#e8a33d')+sbar('💧 Sede (hidratação)',a.th,'#4aa8e0')+sbar('⚡ Energia',a.en,'#e8d63d')+sbar('😊 Lazer/humor',a.mo,'#b08ae0')+sbar('🤝 Laço',a.bond,'#ff7ab8')+sbar('⭐ Reputação',a.rp,'#7ddc5a');
h+='<div class="hd">🧍 Situação</div><div class="kv"><div><span>Idade</span> '+(a.age|0)+' anos</div><div><span>Traço</span> '+esc(a.tr)+'</div><div><span>Ação</span> '+esc(a.act&&a.ph==2?'dormindo':ACTL[a.act]||'pensando')+'</div><div><span>Função hoje</span> '+(a.job&&JOBS[a.job]?JOBS[a.job][0]+' '+JOBS[a.job][1]:'livre')+'</div><div><span>Meta</span> '+esc(a.goal||'—')+'</div><div><span>Saúde</span> '+(a.sick>0?'🤒 '+esc(a.dz):'ok')+'</div><div><span>Roupa</span> '+(a.cl?'🧥 sim':'não')+'</div><div><span>Gravidez</span> '+(a.pg>=0?'🤰 sim':'—')+'</div><div><span>Comida própria</span> '+a.sf+'</div><div><span>Parceiro(a)</span> '+(spouse(a)?'💍 '+esc(spouse(a).name):pr&&a.bond>30?esc(pr.name):'—')+'</div><div><span>Família</span> '+esc(a.fam||'—')+'</div><div><span>Montaria</span> '+(mt?'🐦 '+esc(mt.name):'—')+'</div></div>';
h+=sbar('🧼 Higiene',a.hg==null?80:a.hg,'#7dd3c8')+sbar('🛡 Segurança',safety(a),'#9db4ff')+'<div class="kv"><div><span>🌡 Sensação térmica</span> '+felt(a)+'°C</div><div><span>Rotina agora</span> '+ROT[blk()]+'</div></div>'+(G.leader==a.id?'<div>👑 Líder da comunidade</div>':'');if(a.thought)h+='<div class="hd">💭 Pensamento</div>'+esc(a.thought);
h+='<div class="hd">🧠 Habilidades</div>'+sk.map(([k,v])=>sbar(SKL[k][0]+' '+SKL[k][1]+(a.tal&&a.tal.includes(k)?' ★':''),v*10,'#58b6ff',v.toFixed(1))).join('')+'<small style="color:#94a3b8">★ talento natural · sobem com o trabalho (mais rápido por necessidade)</small>';
h+='<div class="hd">⚖ Moral</div><div class="kv"><div><span>Bondade</span> '+Math.round(a.mr.b)+'</div><div><span>Ganância</span> '+Math.round(a.mr.g)+'</div><div><span>Violência</span> '+Math.round(a.mr.v)+'</div></div>';
h+='<div class="hd">📝 Memória</div>'+((a.mem&&a.mem.length)?a.mem.map(t=>'<div>• '+esc(t)+'</div>').join(''):'—')+'<div class="hd">🕘 Últimas ações</div>'+((a.hist&&a.hist.length)?a.hist.slice(-6).reverse().map(t=>'<div>• '+esc(t)+'</div>').join(''):'—');return h}
function v5render(first){if(!G)return;const pb=$p('pb');document.querySelectorAll('#pn .tb [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t==PTAB));
if(PTAB=='m'){if(first||!$p('rl')){pb.innerHTML='<div class="ln"><input id="rq" placeholder="🔎 buscar nome ou função" style="flex:1;min-width:140px"><select id="rf"><option value="t">Todos</option><option value="a">Adultos</option><option value="c">Crianças</option><option value="d">Doentes</option><option value="k">Críticos</option></select><select id="ro"><option value="n">Nome</option><option value="c">Mais críticos</option><option value="f">Mais fome</option><option value="v">Menos vida</option><option value="i">Idade</option><option value="h">Habilidade</option></select></div><div id="rl"></div>';['rq','rf','ro'].forEach(i=>$p(i).oninput=()=>{$p('rl').innerHTML=v5roster()})}$p('rl').innerHTML=v5roster()}
else if(PTAB=='v'){pb.innerHTML=v5vila();const h=G.hist||[];if(CHC.n!=h.length){CHC={n:h.length,el:evoChart(h)}}if(CHC.el&&$p('evo'))$p('evo').appendChild(CHC.el)}
else pb.innerHTML=v5det()}
function v5open(t){PTAB=t;$p('pn').classList.add('on');v5render(1)}
$p('pn').onclick=e=>{const b=e.target.closest('[data-t]');if(b){PTAB=b.dataset.t;v5render(1);return}if(e.target.id=='px'){$p('pn').classList.remove('on');return}
const r=e.target.closest('.rw');if(r){SELID=+r.dataset.id;PTAB='d';v5render(1);return}const ac=e.target.closest('[data-a]');if(ac){const al=G.ag.filter(a=>a.alive),i=al.findIndex(a=>a.id==SELID),k=ac.dataset.a;
if(k=='prev'&&al.length)SELID=al[(i-1+al.length)%al.length].id;else if(k=='next'&&al.length)SELID=al[(i+1)%al.length].id;else if(k=='fol')FOL=FOL==SELID?null:SELID;else if(k=='fav'){G.fav=G.fav==SELID?null:SELID;const fv=G.fav!=null&&byId(G.fav);if(fv)L('⭐ Você passou a acompanhar '+fv.name+'.')}else if(k=='map'){const a=al[i];if(a){PX=a.x-(innerWidth/2-OX)/S;PY=a.y-(innerHeight/2-OY)/S;clampP();$p('pn').classList.remove('on')}}v5render(1)}};
/* cartões compactos: só quem precisa de atenção + selecionado */
const crd=a=>'<div class=c data-id="'+a.id+'"'+(a.id==SELID?' style="outline:1px solid #ffe04a"':'')+'><b>'+(a.sex=='f'?'👩':'👨')+' '+esc(a.name)+' · '+esc(ttl(a))+'</b><i>'+(a.pg>=0?'🤰 ':'')+(a.sick>0?'🤒'+esc(a.dz)+' ':'')+(a.act&&a.ph==2?'😴 dormindo':esc(ACTL[a.act]||'—'))+'</i>'+['🍖','💧','⚡','❤','😊'].map((e,i)=>'<span class=br>'+e+bar([a.hu,a.th,a.en,a.hp,a.mo][i],['#e8a33d','#4aa8e0','#e8d63d','#e0455a','#b08ae0'][i])+'</span>').join('')+'</div>';
$('cards').onclick=e=>{if(e.target.closest('[data-pn]')){v5open('m');return}const c=e.target.closest('[data-id]');if(c){SELID=+c.dataset.id;v5open('d')}};
const b1=document.createElement('button');b1.textContent='👥';b1.onclick=()=>v5open('v');const b2=document.createElement('button');b2.textContent='🏷';b2.onclick=()=>{NPM=(NPM+1)%3;L2('🏷 Nomes: '+['desligados','só o selecionado','nomes de todos'][NPM])};$('ctl').appendChild(b1);$('ctl').appendChild(b2);
const L2=t=>{if(G){G.log.push('D'+G.day+' · '+t);if(G.log.length>30)G.log.shift()}};
if($('cont'))$('cont').onclick=cont;
/* ===== MÓDULO 13 · ROTINA, CASAS, HIGIENE E LIDERANÇA: dados de apoio ===== */
const ERRS=[];addEventListener('error',e=>{ERRS.unshift('D'+(G?G.day:0)+' · '+(e.message||'erro')+(e.lineno?' (linha '+e.lineno+')':''));ERRS.length=Math.min(ERRS.length,20)});
const blk=()=>{const h=H();return h<6||h>=21?'sono':h<8?'manha':h<12?'trab':h<13?'almoco':h<17?'trab':h<19?'lazer':'jantar'};
const ROT={sono:'hora de dormir 🌙',manha:'manhã: beber e comer 🌅',trab:'horário de trabalho 🔨',almoco:'almoço 🍽',lazer:'lazer e convívio 💬',jantar:'jantar e descanso 🍲'};
const SKACT={lenha:'chop',coleta:'forage',caca:'hunt',pesca:'fish',lavoura:'farm',construcao:'hut',oficio:'craft',pastoreio:'feed'};
const mntd=a=>!!(a.mt&&a.mt.alive&&a.mt.tame&&a.mt.hu>=20&&a.mt.rd===a&&!(a.act=='sleep'&&a.ph==2));
const inHut=a=>!!(a._sl&&a._h&&clock-a._t>=.9);
const felt=a=>Math.round(TP()+(a.cl?5:0)+(inHut(a)?6:0)+(ST('fire').some(f=>f.fuel>0&&dist(f,a)<110)?8:0));
const safety=a=>{let s=55+(ST('hut').some(h=>dist(h,a)<120)?15:0)+(ST('fire').some(f=>f.fuel>0&&dist(f,a)<120)?10:0)+Math.min(15,G.ag.filter(o=>o.alive&&o!==a&&dist(o,a)<90).length*5);if(H()>=19||H()<6){if(!G.ag.some(o=>o.alive&&o!==a&&dist(o,a)<90))s-=20}if(a.sick>0)s-=10;if(a.hp<40)s-=10;return Math.max(0,Math.min(100,s))};
const foodP=()=>G.fruit+G.fishI+G.crop+G.meat,food0=()=>foodP()+(G.pres||0);
/* nomes: só o selecionado (ou de todos, se você pedir); sem barras */
let NPM=1,SELID=null,FOL=null;
/* ===== MÓDULO 14 · AUTOTESTE: confere a página, o código e uma partida curta (botão 🧪 na tela inicial) ===== */
function lintCodigo(){const t=[...document.scripts].map(s=>s.textContent).join('\n'),n={},p=new Set();
 for(const m of t.matchAll(/^(?:async )?function ([\w$]+)\(/gm))n[m[1]]=(n[m[1]]||0)+1;
 for(const k in n)if(n[k]>1)p.add('função "'+k+'" definida '+n[k]+' vezes');
 for(const m of t.matchAll(/^(?:const|let|var) (_[\w$]+)=([\w$]+);\s*\2=(?:async )?function/gm))p.add('função "'+m[2]+'" substituída por cima');
 for(const m of t.matchAll(/^([\w$]+)=(?:async )?function/gm))if(n[m[1]])p.add('função "'+m[1]+'" substituída por cima');
 return[...p]}
function autoteste(){const out=[],ok=(n,f)=>{try{f();out.push([true,n,''])}catch(e){out.push([false,n,String(e&&e.message||e)])}};
 const sv={clock,speed,musicOn};TESTING=true;started=false;speed=0;musicOn=false;
 try{
  ok('Página completa',()=>{const f=['c','c2','dt','brain','inv','mm','lg','ctl','ov','ovp','go','book','bkc','bktabs','bk','bkx','cards','pn','pb','errbar'].filter(i=>!document.getElementById(i));if(f.length)throw new Error('faltam os elementos: '+f.join(', '))});
  ok('Código sem funções empilhadas',()=>{const p=lintCodigo();if(p.length)throw new Error(p.slice(0,3).join('; '))});
  ok('Novo jogo',()=>{newGame();if(G.ag.length!=1||G.trees.length<20||!pets().length)throw new Error('mundo incompleto')});
  ok('Simulação de 3 dias',()=>{for(let i=0;i<1500;i++){clock+=.26;step(.002)}if(!sane(G))throw new Error('valores inválidos');if(G.day<3)throw new Error('o tempo não avançou')});
  ok('Decisões',()=>{const a=G.ag.find(x=>x.alive&&!x.kid)||mk('m','Teste',1,CX,CY),r=inst(a);if(!INS[r])throw new Error('ação desconhecida: '+r)});
  ok('Ecossistema',()=>{const b=bioShare();if(b.f<.2||b.c<.2||b.r<.08)throw new Error('biomas desequilibrados');if(!(G.fish>0&&G.fish<=fishK()))throw new Error('peixes fora do limite');if(!G.an.length)throw new Error('sem animais de caça')});
  ok('Civilização',()=>{for(const c of CV)if(c[3]&&!TECH.some(t=>t[0]==c[3]))throw new Error('prédio com tecnologia desconhecida: '+c[0]);research();assignJobs();if(!isFinite(G.know))throw new Error('conhecimento inválido');for(const j in JOBS)for(const x of JOBS[j][2])if(!INS[x])throw new Error('profissão com ação desconhecida: '+x)});
  ok('Sociedade',()=>{const a=mk('f','TesteA',1,CX,CY),b=mk('m','TesteB',1,CX+10,CY);mk('f','TesteC',1,CX,CY+10);mk('m','TesteD',1,CX+10,CY+10);marry(a,b);if(spouse(a)!==b||ptn(b)!==a)throw new Error('casal não formado');a.pg=7;birth(a);socialDay();if(G.leader==null)throw new Error('eleição não aconteceu');relAdd(a,b,-200,true);if(relLabel(a,b)!='casal')throw new Error('relação inválida')});
  ok('História',()=>{STREQ.slice(1).forEach(l=>l.forEach(r=>r[1]()));checkStage(1);G.stage=3;G.town=G.town||'Teste';G.pres=900;G.tech.engenharia=1;trade();hazards();bkHist();const p=coast(0);if(landN(p.x,p.y)>1)throw new Error('porto fora da ilha');G.ship={x:CX,y:CY+200,ph:1,t:.05};for(const c of CV)if(c[6])c[6]()});
  ok('Código, destino e justiça',()=>{newGame('TESTE1');const t1=G.trees.map(t=>t.x|0).join(),m1=JSON.stringify(G.f2.mr);newGame('teste-1');if(G.trees.map(t=>t.x|0).join()!=t1||JSON.stringify(G.f2.mr)!=m1)throw new Error('o código da ilha não repete o mesmo mundo');
   const ps=[];for(let i=0;i<6;i++)ps.push(mk(i%2?'m':'f','J'+i,1,CX+i*8,CY));ps[0].tp='ladrao';G.stage=1;constitution();if(!G.law)throw new Error('constituição não foi votada');G.law.arts=['roubo_cadeia','agr_cadeia','sem_morte','trab_obrig','partilha'];if(G.law.judge==null)nameJudge();G.st.push({k:'civ',t:'cadeia',x:CX,y:CY+40});nameDel();G.crimeD=[G.day];policeCount();
   crime(ps[0],ps[1],'roubo');const c=G.cr.shift(),s=sentence(c);if(!s)throw new Error('sem sentença');applySent(c,s);amend();for(const k in FATE)for(const e of FATE[k])if(!e[1]||e[1]())e[2](G.ag.filter(a=>okP(a)),G.ag.filter(a=>a.alive));
   for(let i=0;i<300;i++){clock+=.26;step(.002)}justiceDay();fate();vw();draw();bkLeis();bkPessoas();arqHTML();if(!sane(G))throw new Error('valores inválidos depois do destino')});
  ok('Correções 13.1',()=>{newGame('T131');const ps=[];for(let i=0;i<8;i++)ps.push(mk(i%2?'m':'f','K'+i,1,CX+i*8,CY));G.stage=1;constitution();if(!G.cult)throw new Error('sem cultura da ilha');
   for(let i=0;i<6;i++){G.law.next=G.day;amend();G.day+=3}const h=G.law.hist.filter(e=>e.by!='constituinte'),ks=h.map(e=>e.t);if(ks.length>2&&new Set(ks).size<ks.length-1)throw new Error('emendas repetidas em sequência');
   G.once={};const g0=FATE.Bgood.find(e=>e[0]=='gruta');G.once.gruta=1;const l=FATE.Bgood.filter(e=>!(ONCE.includes(e[0])&&G.once[e[0]]));if(l.includes(g0))throw new Error('gruta repetível');
   const a=ps[0];a.crimes=4;G.st.push({k:'civ',t:'cadeia',x:CX,y:CY+40});G.law.arts=['roubo_multa'];G.law.judge=null;const s=sentence({id:a.id,what:'furto do estoque'});if(!s||s.k=='multa'||s.k=='advertencia')throw new Error('reincidente só levou '+(s&&s.k))});
  ok('Poder, riqueza e fé',()=>{newGame('T14');const ps=[];for(let i=0;i<14;i++)ps.push(mk(i%2?'m':'f','P'+i,1,CX+i*6,CY));G.stage=1;constitution();const n1=G.law.arts.length;G.stage=2;regimeDay();if(G.law.arts.length<=n1&&G.law.arts.length<7)throw new Error('a constituição não cresceu ao virar vila');
   G.law.arts=G.law.arts.filter(x=>!/imposto/.test(x)).concat('imposto10');for(let i=0;i<12;i++){econDay();regimeDay();G.day++}if(!(G.tes>0)||!G.eco||!G.mt)throw new Error('economia sem tesouro ou medidores');
   const ld=byId(G.leader)||ps[0];G.leader=ld.id;ld.mr.g=95;ld.mr.b=5;ld.mr.v=80;ld.amb0=15;G.law.arts.push('vitalicio');G.gov.coup=1;G.gov.next=G.day+99999;for(let i=0;i<10;i++){regimeDay();G.day++}if(G.reg.r!='tirania')throw new Error('líder vitalício e golpista não virou tirania: '+G.reg.r);
   offL('real','📢 oficial',1);ps.forEach(a=>{if(a!==ld){a.mo=5;relAdd(a,ld,-80)}a.job=null});revolution(ld);if(G.leader===ld.id||ld.alive&&!ld.exiled)throw new Error('a revolução não derrubou o tirano');if(!(G.off||[]).every(x=>x.rv))throw new Error('a verdade não veio à tona');
   foundFaith(ps[3]);if(!G.fe||!G.fe.length)throw new Error('fé não nasceu');faithDay();pirates();refugees();powerDay();inherit(ps[5]);bkPoder();bkLeis();if(!sane(G))throw new Error('valores inválidos depois do poder')});
  ok('Correções 14.1',()=>{newGame('T141');const ps=[];for(let i=0;i<10;i++)ps.push(mk(i%2?'m':'f','Q'+i,1,CX+i*6,CY));G.stage=2;constitution();
   const o=ps[1];o.hu=20;ps[0].sf=3;ps[0].o=o;ps[0].x=o.x;ps[0].y=o.y;const L0=G.log.length;for(const g of ps.slice(0,4)){g.sf=2;g.o=o;g.x=o.x;g.y=o.y;g.act='give';doneBase(g)}if(G.log.filter(t=>/alimenta/.test(t)).length>1)throw new Error('alimentar repetido no registro');
   G.fe=[];foundFaith(ps[2]);foundFaith(ps[3]);if(G.fe.length==2&&G.fe[0].k==G.fe[1].k)throw new Error('fés com o mesmo preceito');if(/ do Os /.test(deF({n:'Os da Estrela Guia'})))throw new Error('português da fé');
   G.leader=ps[4].id;ps[4].mr.g=99;G.tes=500;G.gov=G.gov||{};let n=0;for(let i=0;i<200;i++){const t0=G.tes;econDay();if(G.tes<t0-60)n++;G.day++}if(n>9)throw new Error('desvios demais: '+n)});
  ok('Visual 15',()=>{newGame('T15');const a=mk('m','V1',1,CX,CY);G.leader=a.id;G.st.push({k:'hut',x:CX,y:CY+30,lv:2,hp:100});G.st.push({k:'civ',t:'farol',x:CX+60,y:CY+60});
   for(const sd of [0,2,3]){G.tt=Math.floor(G.tt)+.9;G.day=sd*15+2;G.w=sd==3?'chuva':'sol';a.act='walk';a.ph=0;a.tx=a.x;a.ty=a.y-80;vw();draw()}
   G.mt={ig:50,lib:60,medo:10,fel:80,desc:0};const d=JSON.parse(snapData());if(!(d.G.mt&&d.G.mt.ig!=null))throw new Error('medidores perdidos ao salvar');
   for(let i=0;i<30;i++){const p=spotB('f',CX,CY,0,480,24,.64);if(farTown(p)===false)continue}});
  ok('Personagens e casas em imagem',()=>{if(!SPR.ok)throw new Error('as imagens dos personagens não carregaram');for(const k of 'mfk')if(!sprTint(k,'#5e8bb8','#2b1a10'))throw new Error('folha '+k+' falhou');[1,2,3].forEach(l=>sprHut({x:CX,y:CY,lv:l,hp:100}));
   newGame('T16');const on=SPR.on;SPR.on=1;const a=mk('f','S1',1,CX,CY),b=mk('m','S2',0,CX+20,CY);a.act='walk';a.ph=0;a.tx=CX-50;a.ty=CY;G.st.push({k:'hut',x:CX,y:CY+40,lv:2,hp:30});vw();draw();if(a._dir!=1)throw new Error('direção errada: '+a._dir);SPR.on=0;draw();SPR.on=on});
  ok('Cidade e cavaleiro',()=>{if(!CITY.ok)throw new Error('as imagens da cidade não carregaram');if(!SPR.px.r)throw new Error('a montaria não carregou');newGame('T17');const on=SPR.on;SPR.on=1;
   for(const t in CMAP)G.st.push({k:'civ',t,x:CX+rnd(-100,100),y:CY+rnd(-100,100)});for(let l=1;l<4;l++)G.st.push({k:'hut',x:CX+l*70,y:CY+60,lv:l,hp:l==1?30:100});cityFoot();if(!G.st.filter(o=>o.k=='civ').every(o=>o.r>10))throw new Error('prédio sem tamanho');
   const a=mk('m','C1',1,CX,CY),p={x:CX,y:CY,id:999,h:120,f:1,age:9,tame:1,hu:80,alive:1,pet:1,mv:1,i:1};G.bush.push(p);a.mt=p;p.rd=a;a.act='walk';a.ph=0;a.tx=CX+60;a.ty=CY;vw();draw();if(a._dir!=2)throw new Error('cavaleiro na direção errada: '+a._dir);
   G.tt=Math.floor(G.tt)+.9;draw();SPR.on=0;draw();SPR.on=on});
  ok('Eras das construções',()=>{for(const k in CITYWW)if(!CITY.img[k])throw new Error('imagem '+k+' não carregou');if(!SPR.px.b)throw new Error('menino não carregou');newGame('T18');const on=SPR.on;SPR.on=1;
   G.stage=0;const h=[];for(let i=0;i<3;i++){const o={k:'hut',x:CX+i*90,y:CY+60,lv:1,hp:100};G.st.push(o);h.push(o)}G.st.push({k:'civ',t:'salao',x:CX-120,y:CY-80});reformDay();if(tierKey(h[0])!='cabana')throw new Error('acampamento sem cabana');
   G.stage=3;G.tech.metalurgia=1;G.tech.alvenaria=1;G.wood=999;G.stone=999;for(let i=0;i<20;i++){G.day++;cityFoot();reformDay()}const sl=G.st.find(o=>o.t=='salao');if(sl.tv!=3||tierKey(sl)!='salao')throw new Error('salão não evoluiu: '+sl.tv);if(!h.every(o=>o.tv==3))throw new Error('casas não evoluíram');
   G.st.push({k:'civ',t:'farol',x:CX+300,y:CY});G.tt=Math.floor(G.tt)+.95;const b=mk('m','B',0,CX,CY);vw();draw();SPR.on=on});
  ok('Visual completo',()=>{for(let t=0;t<3;t++)for(let se=0;se<4;se++){const s=treeSpr2(t,se,8);if(!s.cn.width)throw new Error('árvore '+t)}if(!CITY.img.cervo)throw new Error('cervo não carregou');snowImg('salao',CITY.img.salao);
   newGame('T19');const on=SPR.on;SPR.on=1;G.stage=2;G.st.push({k:'civ',t:'salao',x:CX,y:CY,tv:2,rf:G.day});G.st.push({k:'hut',x:CX+80,y:CY,lv:1,hp:100});G.an.push({x:CX+40,y:CY+40,tx:CX+60,ty:CY+40});G.day=48;vw();draw();SPR.on=on});
  ok('Poses',()=>{for(const k of['zs','zt','zw','zf'])if(!SPR.px[k]||!sprTint(k,'#5e8bb8','#2b1a10'))throw new Error('pose '+k+' não carregou');newGame('T20');const on=SPR.on;SPR.on=1;
   const m=mk('m','P1',1,CX,CY),w=mk('f','P2',1,CX+30,CY),c=mk('m','P3',0,CX+60,CY);m.act='chop';m.ph=1;w.act='forage';w.ph=1;c.act='sleep';c.ph=2;if(poseOf(m,false,false,false).k!='zw'||poseOf(w,false,true,false).k!='zf')throw new Error('pose errada');vw();draw();
   m.act='rest';if(poseOf(m,false,false,false).k!='zt')throw new Error('sentado errado');draw();SPR.on=on});
  ok('Destino do jogador',()=>{newGame('T21');for(let i=0;i<8;i++)mk(i%2?'m':'f','D'+i,1,CX+i*9,CY);G.dp=20;const n0=alv();usePow('naufrago');if(alv()!=n0+1)throw new Error('náufrago não chegou');for(const p of POW)usePow(p[0]);if(!(G.dp<20))throw new Error('poder não gastou pontos');
   G.ch={id:'semmorte',d0:G.day,m0:G.deaths,f0:0,c0:0};G.day+=31;destinyDay();if(G.ch)throw new Error('desafio não terminou');G.fav=G.ag[1].id;dsHTML();vw();draw()});
  ok('Lendas, eras, desastres e final',()=>{newGame('T22');const ps=[];for(let i=0;i<10;i++)ps.push(mk(i%2?'m':'f','L'+i,1,CX+i*9,CY));G.leader=ps[0].id;G.gov={since:G.day,style:'justo',hist:[]};legendDay();if(!(G.lend||[]).length)throw new Error('fundador não virou lenda');
   const k=mk('m','K1',0,CX,CY);k.pa=[ps[0].id,ps[1].id];k.age=10;grow(k);if(!k.her)throw new Error('herdeiro sem fama');G.day=100;legendDay();if(!(G.eras||[]).length)throw new Error('sem capítulo do Livro das Eras');
   G.day=600;G.disD=-999;const fr=R;let ok=0;for(let i=0;i<4000&&!ok;i++){G.disD=-999;disasterDay();ok=G.disD==G.day}if(!ok)throw new Error('desastre nunca acontece');G.blight=0;
   G.stage=3;G.st.push({k:'civ',t:'farol',x:CX+200,y:CY});for(let i=0;i<50;i++)mk('m','E'+i,1,CX,CY+i);G.farD=G.day-61;for(let i=0;i<500&&!G.fim;i++)endingDay();if(!G.fim)throw new Error('final não acontece');epiHTML();bkLendas()});
  ok('Outras ilhas',()=>{newGame('T23');for(let i=0;i<12;i++)mk(i%2?'m':'f','W'+i,1,CX+i*9,CY);G.stage=2;G.crop=400;discoverIsl();discoverIsl();if((G.isls||[]).length!=2)throw new Error('ilhas não descobertas');const s=G.isls[0];s.at=70;visit(s);
   declareWar(G.isls[1],'them');for(let i=0;i<6;i++){G.day=G.isls[1].nr||G.day;raid(G.isls[1])}propose(G.isls[1],'paz');s.mil=2;s.pop=20;s.war=1;s.turn='us';raid(s);G.vs={i:0,d:G.day,x:CX,y:CY+300};vw();draw();bkMundo();if(!sane(G))throw new Error('valores inválidos')});
  ok('Aplicativo e compartilhar',()=>{if(!$('inst')||typeof shareIsl!='function')throw new Error('falta o botão de instalar');newGame('T24');shareIsl();if(!dsHTML().includes('data-f="share"'))throw new Error('sem botão de compartilhar')});
  ok('Desenho e painéis',()=>{const s0=G.st.slice();G.st.push({k:'hut',x:CX,y:CY,hp:100,lv:2},{k:'hut',x:CX+60,y:CY,hp:100,lv:3});CV.forEach((c,i)=>G.st.push({k:'civ',t:c[0],x:CX+i*30,y:CY+60}));try{vw();G.st.forEach(o=>dSt2(o));draw();ui();bkPessoas();bkLeis();bkHist();bkNat();bkCiv();v5vila()}finally{G.st=s0}});
  ok('Tradições',()=>{newGame('T25');for(let i=0;i<8;i++)mk(i%2?'m':'f','R'+i,1,CX+i*9,CY);const a=G.ag.find(x=>x.alive&&!x.kid);legend(a,a.sex=='f'?'fundadora':'fundador','teste');die(a,'velhice');const cm=G.st.find(o=>o.k=='cem');if(!cm||!cm.gr.length)throw new Error('sem cemitério');if(landN(cm.x,cm.y)>=.7)throw new Error('cemitério fora da ilha');funeralDay();
   G.crop=500;G.day=25;festivalDay();if(!(G.trad.fest||[]).length)throw new Error('o festival não aconteceu');
   G.stage=2;G.stone=200;G.wood=200;G.trad.estD=-999;statueDay();const e=G.st.find(o=>o.k=='est');if(!e)throw new Error('a estátua não começou');for(let i=0;i<40;i++)statueDay();if(e.prog<1)throw new Error('a estátua não ficou pronta');
   const on=SPR.on;for(const k of['cometa','eclipse','aurora','baleias']){G.tt=Math.floor(G.tt)+(k=='eclipse'?.47:.95);G.trad.sky={k,a:G.tt-.1,b:G.tt+.5,an:0};if(!skyOn(k))throw new Error(k+' não apareceu');vw();draw()}G.trad.sky=null;G.trad.festD=G.day;draw();SPR.on=on});
  ok('Salvar e carregar',()=>{const d=JSON.parse(snapData());if(d.v!=SV||!sane(d.G)||d.G.ag.length!=G.ag.length)throw new Error('dados salvos inválidos')});
 }finally{try{newGame()}catch(e){}clock=sv.clock;speed=sv.speed;musicOn=sv.musicOn;started=false;TESTING=false}
 return out}
(function(){const b=document.createElement('button'),r=document.createElement('div');b.id='tstb';b.textContent='🧪 Testar o jogo';b.style.cssText='background:none;border:1px solid rgba(255,255,255,.35);font-size:12px;font-weight:400;padding:6px 12px;color:var(--fg)';r.id='tstr';r.style.cssText='font-size:12px;line-height:1.5;text-align:left;max-width:340px';
 b.onclick=()=>{const o=autoteste(),f=o.filter(x=>!x[0]).length;r.innerHTML='<b>'+(f?'⚠ '+f+' problema(s)':'✔ Tudo certo')+' · versão '+VERSAO+' · '+(o.length-f)+' de '+o.length+' verificações</b><br>'+o.map(x=>(x[0]?'✔ ':'✘ ')+esc(x[1])+(x[2]?' — '+esc(x[2]):'')).join('<br>')};
 $('ov').appendChild(b);$('ov').appendChild(r);
 const p=lintCodigo();if(p.length){const e=document.getElementById('errbar');if(e){e.textContent='⚠ Código com funções empilhadas: '+p.slice(0,2).join('; ')+(p.length>2?' (+'+(p.length-2)+')':'')+' — toque para fechar';e.style.display='block'}}})();
/* ===== INICIALIZAÇÃO (sempre por último) ===== */
window.onresize=rs;rs();newGame();requestAnimationFrame(loop);
