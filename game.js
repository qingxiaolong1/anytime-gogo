// おまけのミニゲーム「シェイカーブースター」。絵・名前・音はすべてこのアプリのために作ったもの。開いた時だけ読み込む
(()=>{
const W=160,H=236,PAL=['#c6d0a2','#a0ae7b','#61734d','#222d22'];
// ---------- ドット絵（左半分だけ書き、左右対称にする）．=透明 1〜3=濃さ ----------
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const fromRows=(rows,v)=>{const R=v?[...rows,...rows.slice().reverse()]:rows,hw=R[0].length;
  return(fl)=>mk(hw*2,R.length,g=>R.forEach((r,y)=>{for(let i=0;i<hw*2;i++){const ch=r[i<hw?i:hw*2-1-i];if(ch!=='.'){g.fillStyle=fl?PAL[1]:PAL[+ch];g.fillRect(i,y,1,1)}}}))};
// 大きい絵：四角[x,y,w,h,濃さ]と丸['o',x,y,r,濃さ]を左半分に置く（0=地の色）
const fromShapes=(hw,h,A)=>fl=>mk(hw*2,h,g=>{const px=(x,y,t)=>{if(x<0||x>=hw||y<0||y>=h)return;g.fillStyle=fl&&t?PAL[1]:PAL[t];g.fillRect(x,y,1,1);g.fillRect(hw*2-1-x,y,1,1)};
  for(const a of A){if(a[0]==='o'){const[,cx,cy,r,t]=a;for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++)if((x+.5-cx)**2+(y+.5-cy)**2<=r*r)px(x,y,t)}
    else for(let y=a[1];y<a[1]+a[3];y++)for(let x=a[0];x<a[0]+a[2];x++)px(x,y,a[4])}});
const SP={
 me:fromRows(['.....33','.....32','...3333','..32222','..33333','...3111','...3113','...3111','..33222','.323222','3223222','3333333','3..3222','....333']),
 f1:fromRows(['..23','..23','...2']),f2:fromRows(['..23','...3']),
 tsu:fromRows(['..33','.322','3213','3223','.333','3..3']),
 une:fromRows(['3...3','33.32','32332','.3221','..332','...33']),
 tot:fromRows(['3..2','33.3','3233','3223','.323','.321','.332','..32','..33','...3']),
 ner:fromRows(['...333','.33222','322233','322331','322331','.32233','..3222','...333','....32','....33']),
 ogi:fromRows(['33.....','3233...','322233.','3222223','.322213','..32221','...3222','..33333','..3..32','......3']),
 kat:fromRows(['..333333','.3222222','32233333','32322222','32321111','32321331'],1),
 war:fromRows(['...333','..3222','.32211','322123','321132'],1),
 kak:fromRows(['..3','.32','321','.33']),
 hak:fromRows(['....333333','..33222222','.322222222','3222333333','3223111111','3223133333','3223111111','3222333333','.322223222','..33322223','.....33333']),
 gur:fromRows(['....33','....32','3...32','333322','.32221','..2213'],1),
 fyu:fromRows(['....3','3..33','.3322','.3221','33213'],1),
 b1:fromShapes(22,28,[[4,2,18,19,3],[5,3,17,17,2],[7,5,15,10,1],[0,7,6,14,3],[1,8,4,11,2],[1,20,3,6,3],[2,20,1,5,1],[9,7,5,4,3],[10,8,3,2,1],[17,7,5,6,3],[18,8,4,4,1],[20,9,2,2,3],[7,17,9,2,3],[19,20,3,8,3],[20,20,2,7,2],[10,0,4,3,3]]),
 b2:fromShapes(24,26,[[9,0,4,26,3],[0,11,22,4,3],[3,3,3,3,3],[16,3,3,3,3],[3,20,3,3,3],[16,20,3,3,3],['o',11,13,10,3],['o',11,13,8.5,2],['o',11,13,5.5,1],['o',11,13,3,3],['o',11,13,1.5,1],[20,9,4,8,3],[21,10,3,6,2],[22,12,2,2,1]]),
 b3:fromShapes(24,48,[['o',24,24,23.5,3],['o',24,24,21.5,2],['o',24,24,17.5,3],['o',24,24,16,0],['o',24,24,9.5,3],['o',24,24,8,2],['o',24,24,5.5,1],['o',24,24,2.5,3],[4,22,12,4,3],[5,23,11,2,1],[22,6,2,9,3],[22,33,2,9,3],[8,8,4,4,1],[8,36,4,4,1]]),
 abu:fromShapes(16,38,[[8,33,5,5,3],[9,33,3,4,1],[1,15,7,4,3],[2,16,6,2,1],[0,11,3,6,3],[1,12,1,4,1],['o',16,23,11.5,3],['o',16,23,10.3,1],[8,30,8,4,3],[6,27,3,3,3],['o',16,8.5,7.5,3],['o',16,8.5,6.3,1],[10,1,1,3,3],[13,0,1,2,3],[11,7,4,1,3],[12,8,2,2,3],[13,12,3,1,3],[15,13,1,2,2],[10,10,1,1,2],[9,18,2,1,3],[15,27,1,2,3],[7,22,3,1,2],[9,25,4,1,2],[3,6,1,2,2],[5,2,1,2,2],[4,22,1,3,2]]),
 pw:fromRows(['.3333','32222','32113','32131','32113','32222','.3333']),bm:fromRows(['33...','323..','32333','32222','32333','323..','33...']),
 hp:fromRows(['.33..','3223.','32223','32222','.3222','..322','...32','....3']),
 bu:fromRows(['.3','31'],1)
};
const IM={},FL={},prep=()=>{if(IM.me)return;for(const k in SP){IM[k]=SP[k](0);FL[k]=SP[k](1)}};
// ---------- 図鑑。u=出始める秒 r=当たりの大きさ s=点 ----------
const E={
 tsu:{n:'ツブテ',hp:1,s:10,v:46,r:4,u:0,w:10,t:'群れで降ってくる一番の下っぱ。1発で壊れるが、数で押してくる。'},
 une:{n:'ウネリ',hp:1,s:20,v:40,r:5,u:8,w:7,t:'列になって左右にうねりながら進む。先頭の動きを読めば、まとめて落とせる。'},
 tot:{n:'トツゲキ',hp:2,s:30,v:34,r:4,u:18,w:5,t:'上で一瞬止まってから、こちら目がけて突っ込む。止まったら横へ逃げること。'},
 ner:{n:'ネライ',hp:4,s:50,v:32,r:6,u:28,w:5,t:'目玉のような砲台。光った直後に、今いる場所を狙って撃つ。'},
 ogi:{n:'オウギ',hp:6,s:80,v:26,r:7,u:42,w:4,t:'扇のように弾を広げる。真下より、少し離れた方が避けやすい。'},
 war:{n:'ワレモノ',hp:4,s:40,v:30,r:6,u:54,w:4,t:'割れると中からカケラが2つ飛び出す。割る場所をよく考えよう。'},
 kak:{n:'カケラ',hp:1,s:15,v:62,r:3,u:1e9,w:0,t:'ワレモノの中身。小さくて速い。'},
 kat:{n:'カタブツ',hp:16,s:120,v:16,r:8,u:68,w:3,t:'とにかく硬い。撃ってこないが、道をふさいでくる。'},
 fyu:{n:'フユウキライ',hp:3,s:60,v:20,r:5,u:82,w:4,t:'ただよう機雷。壊すと周りに弾をまき散らす。近くで割らないこと。'},
 gur:{n:'グルグル',hp:9,s:140,v:24,r:6,u:100,w:3,t:'回りながら、うずまき状に弾を出し続ける。早めに片づけたい。'},
 hak:{n:'ハコビヤ',hp:22,s:250,v:14,r:10,u:120,w:2,t:'腹の中からツブテを次々に出す輸送船。放っておくと画面が埋まる。'},
 b1:{n:'要塞ドカン',hp:120,s:1500,v:0,r:19,boss:1,t:'両腕の砲台で狙い、真ん中の大砲で扇を放つ動く要塞。'},
 b2:{n:'双輪ギアーズ',hp:150,s:2000,v:0,r:21,boss:1,t:'2つの歯車が逆向きに回り、うずまきの弾を重ねてくる。'},
 b3:{n:'終末リング',hp:190,s:3000,v:0,r:22,boss:1,t:'宇宙の果てから来た巨大な輪。弾の輪には、必ずすき間がある。'},
 abu:{n:'アブラギ氏',hp:26,s:5000,v:13,r:14,u:1e9,w:0,t:'ごくまれに宇宙を泳いでいる、汗だくの謎の男。汗を飛ばし、投げキッスをしてくる。何者なのかは誰も知らない。'}
};
const IDS=Object.keys(E);
// ---------- 音（その場で作る電子音） ----------
let A=null,mg=null,bT=0,bN=0,api=null;
const snd=()=>api&&(api.get().snd!==0);
function au(){if(!snd())return null;try{if(!A){A=new(window.AudioContext||window.webkitAudioContext)();mg=A.createGain();mg.gain.value=.5;mg.connect(A.destination)}if(A.state!=='running')A.resume().catch(()=>{})}catch(e){return null}return A}
function tone(f0,f1,d,v,ty='square',at=0){const a=au();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+at;o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.02)}
let nb=null;function noise(d,v,fq=1800){const a=au();if(!a)return;if(!nb){nb=a.createBuffer(1,a.sampleRate*.6,a.sampleRate);const x=nb.getChannelData(0);let h=0;for(let i=0;i<x.length;i++){if(i%6===0)h=Math.random()*2-1;x[i]=h}}
  const s=a.createBufferSource(),g=a.createGain(),l=a.createBiquadFilter(),t=a.currentTime;l.type='lowpass';l.frequency.value=fq;s.buffer=nb;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(l);l.connect(g);g.connect(mg);s.start(t);s.stop(t+d)}
const BASS=[45,0,45,52,0,45,48,0,43,0,43,50,0,43,47,48],LEAD=[0,0,69,0,72,0,0,71,0,67,0,0,64,0,67,0];
function music(n){const a=au();if(!a||!G)return;const st=G.boss?.115:.145;if(bT<a.currentTime)bT=a.currentTime+.05;
  while(bT<a.currentTime+.12){const i=bN%16,h=m=>440*2**((m-69)/12),at=bT-a.currentTime,up=Math.floor(bN/32)%2*(G.boss?3:5);
    if(BASS[i])tone(h(BASS[i]+up),h(BASS[i]+up),st*.9,.1,'triangle',at);if(LEAD[i]&&Math.floor(bN/16)%4)tone(h(LEAD[i]+up),h(LEAD[i]+up),st*1.3,.028,'square',at);bT+=st;bN++}}
// ---------- ゲーム本体 ----------
let G=null,cv,cx,buf,bx,raf=0,last=0,run=false,root=null,drag=null;const keys={};
const rnd=(a,b)=>a+Math.random()*(b-a),lv=()=>G.t/30;
const fresh=()=>({t:0,m:0,pt:0,life:3,bomb:2,pw:1,sh:0,x:W/2,y:H-36,inv:1.5,fire:0,sp:1,bs:60,bn:0,boss:null,ra:20,S:[],B:[],N:[],I:[],F:[],q:[],shake:0,msg:'',mt:0,kill:{},st:Array.from({length:26},()=>[rnd(0,W),rnd(0,H),Math.random()])});
const say=(m,s=1.6)=>{G.msg=m;G.mt=s};
function add(k,x,y,o){const d=E[k],h=Math.round(d.hp*(1+lv()*(d.boss?.16:.09)));const e={k,x:x??rnd(d.r+3,W-d.r-3),y:y??-14,hp:h,max:h,a:0,t:0,c:rnd(.6,1.4),hit:0,ph:rnd(0,6.28),...o};G.N.push(e);
  if(!(k in G.kill)){G.kill[k]=0;const g=api.get();if(!(k in(g.z||{})))G.nw=(G.nw||0)+1}return e}
const spd=()=>50+Math.min(70,lv()*4.5);
const shot=(x,y,a,v=spd())=>{if(G.B.length<260)G.B.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v})};
const aim=e=>Math.atan2(G.y-e.y,G.x-e.x);
const fan=(x,y,a,n,w,v)=>{for(let i=0;i<n;i++)shot(x,y,a+(n>1?(i/(n-1)-.5)*w:0),v)};
const ring=(x,y,n,o=0,v,gap)=>{for(let i=0;i<n;i++){const a=o+i/n*6.283;if(gap!==undefined&&Math.abs(Math.atan2(Math.sin(a-gap),Math.cos(a-gap)))<.42)continue;shot(x,y,a,v)}};
const boom=(x,y,n=8)=>{for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(15,70);G.F.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rnd(.25,.55),z:Math.random()<.4?2:1})}};
function wave(){ // 次に出す敵を、経過時間で増える顔ぶれから選ぶ
  const L=IDS.filter(k=>E[k].w&&G.t>=E[k].u&&!(k==='hak'&&G.N.some(e=>e.k==='hak'))),tot=L.reduce((a,k)=>a+E[k].w,0);let r=Math.random()*tot,k=L[0];for(const i of L){if((r-=E[i].w)<=0){k=i;break}}
  if(k==='tsu'){const n=3+Math.min(4,Math.floor(lv()/2)),x=rnd(14,W-14-(n-1)*12);for(let i=0;i<n;i++)G.q.push([i*.14,k,Math.max(8,x+i*12)])}
  else if(k==='une'){const x=rnd(40,W-40),ph=rnd(0,6);for(let i=0;i<5;i++)G.q.push([i*.24,k,x,{bx:x,ph}])}
  else add(k)}
function act(e,d){const q=E[e.k],L=lv();e.t+=d;e.hit-=d;e.c-=d;const rate=1/(1+Math.min(1.4,L*.06));
  switch(e.k){
   case'une':e.y+=q.v*(1+L*.02)*d;e.x=e.bx+Math.sin(e.t*2.6+e.ph)*30;break;
   case'tot':if(e.y<34)e.y+=q.v*1.6*d;else if(e.t2===undefined){e.t2=.6}else if((e.t2-=d)>0){e.x+=Math.sin(e.t*50)*.4}else{if(e.vx===undefined){const a=aim(e),v=125+Math.min(80,L*5);e.vx=Math.cos(a)*v;e.vy=Math.max(60,Math.sin(a)*v);tone(700,200,.2,.05)}e.x+=e.vx*d;e.y+=e.vy*d}break;
   case'ner':if(e.y<46+e.ph*5)e.y+=q.v*d;else e.y+=5*d;if(e.c<=0&&e.y>8&&e.y<H*.6){e.c=1.9*rate;shot(e.x,e.y+5,aim(e),spd()*1.15)}break;
   case'ogi':e.y+=(e.y<50?q.v:7)*d;if(e.c<=0&&e.y>8&&e.y<H*.6){e.c=2.4*rate;fan(e.x,e.y+5,1.571,3+Math.min(4,Math.floor(L/3)),1.3)}break;
   case'gur':e.y+=(e.y<60?q.v:6)*d;e.a+=d*2.2;if(e.c<=0&&e.y>8){e.c=.24*rate;shot(e.x,e.y,e.a*2,spd()*.85);if(L>8)shot(e.x,e.y,e.a*2+3.14,spd()*.85)}break;
   case'hak':e.y+=(e.y<36?q.v*1.6:3)*d;e.x+=Math.sin(e.t*.7)*12*d;if(e.c<=0&&e.y>10){e.c=1.7*rate;add('tsu',e.x-8,e.y+6);add('tsu',e.x+8,e.y+6)}break;
   case'fyu':e.y+=q.v*(1+L*.03)*d;e.x+=Math.sin(e.t+e.ph)*8*d;break;
   case'kak':e.y+=(e.vy||q.v)*d;e.x+=(e.vx||0)*d;break;
   case'abu':e.y+=q.v*d;e.x=e.bx+Math.sin(e.t*1.1)*34;if(e.c<=0&&e.y>10&&e.y<H*.7){e.c=1.3;if((e.n=(e.n||0)+1)%3)fan(e.x,e.y,rnd(0,6.28),4,4.7,38);else{fan(e.x,e.y-6,aim(e),3,.5,62);tone(300,900,.18,.06)}}break;
   case'b1':case'b2':case'b3':{if(e.y<42){e.y+=26*d;e.c=.8;break}e.x=W/2+Math.sin(e.t*.55)*(e.k==='b3'?20:34);if(e.c>0)break;e.n=(e.n||0)+1;const big=1+Math.floor(L/6);
     if(e.k==='b1'){if(e.n%4<3){e.c=.55*rate;shot(e.x-20,e.y+12,aim({x:e.x-20,y:e.y+12}));shot(e.x+20,e.y+12,aim({x:e.x+20,y:e.y+12}))}else{e.c=1.3*rate;fan(e.x,e.y+14,1.571,5+Math.min(6,big),1.9);noise(.15,.15)}}
     else if(e.k==='b2'){e.c=.17*rate;e.a+=.36;shot(e.x-13,e.y,e.a,spd()*.85);shot(e.x+13,e.y,3.14-e.a,spd()*.85);if(e.n%26===0)e.c=1.1}
     else{e.c=1.15*rate;ring(e.x,e.y,20+Math.min(14,big*2),e.n*.1,spd()*.8,rnd(.7,2.4));if(e.n%3===0)fan(e.x,e.y,aim(e),3,.4,spd()*1.25);tone(180,90,.2,.07)}
     break}
   default:e.y+=q.v*(1+Math.min(1.2,L*.035))*d}
}
function drop(x,y,k){if(k)G.I.push({k,x,y});else{const r=Math.random();if(r<.055)G.I.push({k:'pw',x,y});else if(r<.066)G.I.push({k:'bm',x,y});else if(r<.069)G.I.push({k:'hp',x,y})}}
function die(e){if(e.dead)return;e.dead=true;const q=E[e.k];G.kill[e.k]=(G.kill[e.k]||0)+1;G.pt+=Math.round(q.s*(1+lv()*.1));boom(e.x,e.y,q.boss?46:q.hp>8?18:8);noise(q.boss?.6:.16,q.boss?.4:.13,q.boss?900:2200);
  if(e.k==='war')for(const s of[-1,1])add('kak',e.x+s*4,e.y,{vx:s*26,vy:58});
  if(e.k==='fyu')ring(e.x,e.y,8,0,spd()*.75);
  if(q.boss){G.boss=null;G.B=[];G.shake=.5;G.bs=55;drop(e.x-10,e.y,'pw');drop(e.x+10,e.y,G.bn%2?'hp':'bm');say('撃破！ +'+Math.round(q.s*(1+lv()*.1)))}
  else if(e.k==='abu'){drop(e.x-12,e.y,'hp');drop(e.x,e.y,'bm');drop(e.x+12,e.y,'pw');say('アブラギ氏を退けた！')}
  else drop(e.x,e.y)}
function hurt(){if(G.inv>0)return;G.life--;G.inv=2.4;G.pw=Math.max(1,G.pw-1);G.shake=.35;boom(G.x,G.y,20);noise(.45,.35,900);tone(400,60,.4,.12);G.B=G.B.filter(b=>Math.hypot(b.x-G.x,b.y-G.y)>46);if(G.life<=0)over()}
function bomb(){if(!run||!G||G.bomb<1)return;G.bomb--;G.B=[];G.shake=.4;G.inv=Math.max(G.inv,1);G.fl=.18;noise(.55,.35,1400);tone(120,900,.4,.09);for(const e of G.N.slice()){e.hp-=30;e.hit=.15;if(e.hp<=0)die(e)}say('フルシェイク！',.9);hud()}
function step(d){
  G.t+=d;G.m+=(90+lv()*9)*d;G.inv-=d;G.fire-=d;G.sp-=d;G.ra-=d;G.shake-=d;G.mt-=d;G.fl=(G.fl||0)-d;if(!G.boss)G.bs-=d;
  const kx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),ky=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);G.x=Math.max(7,Math.min(W-7,G.x+kx*120*d));G.y=Math.max(16,Math.min(H-11,G.y+ky*120*d));
  if(G.fire<=0){G.fire=.13;const p=G.pw,S=(x,vx=0)=>G.S.push({x:G.x+x,y:G.y-8,vx});if(p===1)S(0);else if(p===2){S(-3);S(3)}else if(p===3){S(0);S(-4,-14);S(4,14)}else{S(-2);S(2);S(-5,-22);S(5,22)}if((G.sn=(G.sn||0)+1)%2)tone(900,500,.05,.014)}
  for(const w of G.q){w[0]-=d;if(w[0]<=0)add(w[1],w[2],-10,w[3])}G.q=G.q.filter(w=>w[0]>0);
  if(G.sp<=0){G.sp=Math.max(.42,1.75-lv()*.085)*(G.boss?2.6:1)*rnd(.8,1.2);wave()}
  if(G.bs<=0&&!G.boss){const k=['b1','b2','b3'][G.bn++%3];G.boss=add(k,W/2,-26);say('警告：'+E[k].n,2.2);for(let i=0;i<4;i++)tone(330,220,.22,.09,'square',i*.3)}
  if(G.ra<=0){G.ra=20;if(!G.boss&&Math.random()<.04&&!G.N.some(e=>e.k==='abu')){const x=rnd(50,W-50);add('abu',x,-22,{bx:x});say('…何か来た',2)}}
  for(const s of G.S){s.y-=230*d;s.x+=s.vx*d}
  for(const e of G.N){act(e,d);const r=E[e.k].r;if(e.dead)continue;
    for(const s of G.S)if(!s.dead&&e.y>-6&&Math.abs(s.x-e.x)<r+1&&Math.abs(s.y-e.y)<r+3){s.dead=true;e.hp--;e.hit=.05;if(e.hp<=0){die(e);break}}
    if(!e.dead&&Math.hypot(e.x-G.x,e.y-G.y)<r+3.5){const h=G.inv<=0;hurt();if(h&&!E[e.k].boss&&e.k!=='abu'){e.hp-=10;if(e.hp<=0)die(e)}if(!run)return}}
  for(const b of G.B){b.x+=b.vx*d;b.y+=b.vy*d;if(G.inv<=0&&Math.hypot(b.x-G.x,b.y-G.y)<3.6){b.dead=true;hurt();if(!run)return}}
  for(const i of G.I){i.y+=32*d;if(Math.hypot(i.x-G.x,i.y-G.y)<13){i.dead=true;tone(520,1040,.12,.07);tone(780,1560,.14,.05,'square',.08);
    if(i.k==='pw'){if(G.pw<4){G.pw++;say('パワーアップ',.9)}else{G.pt+=300;say('+300',.8)}}else if(i.k==='bm'){G.bomb=Math.min(5,G.bomb+1);say('シェイク +1',.9)}else{G.life=Math.min(5,G.life+1);say('残り +1',.9)}}}
  for(const f of G.F){f.x+=f.vx*d;f.y+=f.vy*d;f.l-=d}
  for(const s of G.st){s[1]+=(14+s[2]*46)*d;if(s[1]>H){s[1]=0;s[0]=rnd(0,W)}}
  G.S=G.S.filter(s=>!s.dead&&s.y>-6);G.N=G.N.filter(e=>!e.dead&&e.y<H+26&&e.x>-30&&e.x<W+30);G.B=G.B.filter(b=>!b.dead&&b.x>-6&&b.x<W+6&&b.y>-6&&b.y<H+6);G.I=G.I.filter(i=>!i.dead&&i.y<H+8);G.F=G.F.filter(f=>f.l>0);
}
const put=(c,k,x,y,fl)=>{const i=(fl?FL:IM)[k];c.drawImage(i,Math.round(x-i.width/2),Math.round(y-i.height/2))};
function draw(){
  const c=bx;c.fillStyle=G.fl>0?PAL[1]:PAL[0];c.fillRect(0,0,W,H);
  for(const s of G.st){c.fillStyle=s[2]>.7?PAL[2]:PAL[1];c.fillRect(s[0]|0,s[1]|0,1,s[2]>.7?2:1)}
  for(const f of G.F){c.fillStyle=f.l>.2?PAL[3]:PAL[2];c.fillRect(f.x|0,f.y|0,f.z,f.z)}
  for(const i of G.I)put(c,i.k,i.x,i.y+Math.sin(G.t*6)*1);
  c.fillStyle=PAL[3];for(const s of G.S)c.fillRect(s.x|0,s.y|0,1,5);
  for(const e of G.N){const warn=(e.k==='ner'||e.k==='ogi')&&e.c<.25&&Math.floor(G.t*20)%2,fl=e.hit>0||warn;
    if(e.k==='gur'){c.save();c.translate(Math.round(e.x),Math.round(e.y));c.rotate(Math.floor(e.a*2)*.7854);c.drawImage(fl?FL.gur:IM.gur,-6,-6);c.restore()}else put(c,e.k,e.x,e.y,fl)}
  if(G.life>0&&!(G.inv>0&&Math.floor(G.t*14)%2)){put(c,'me',G.x,G.y);put(c,Math.floor(G.t*16)%2?'f1':'f2',G.x,G.y+9)}
  for(const b of G.B)put(c,'bu',b.x,b.y);
  if(G.boss){c.fillStyle=PAL[3];c.fillRect(10,4,W-20,4);c.fillStyle=PAL[0];c.fillRect(11,5,W-22,2);c.fillStyle=PAL[2];c.fillRect(11,5,(W-22)*Math.max(0,G.boss.hp/G.boss.max),2)}
  // 古い液晶らしく、前の画面を少し残す
  const o=G.shake>0?Math.round(rnd(-2,2)):0;cx.globalAlpha=.62;cx.drawImage(buf,o,0);cx.globalAlpha=1}
const q=s=>root.querySelector(s),fm=n=>Math.round(n).toLocaleString();
function hud(){q('.gd').textContent=fm(G.m)+'m';q('.gp').textContent=fm(G.pt);q('.gl').textContent='×'+Math.max(0,G.life);const b=q('.gb');b.textContent='シェイク ×'+G.bomb;const m=q('.gm'),v=G.mt>0?G.msg:'';if(m.textContent!==v)m.textContent=v}
function loop(n){if(!run)return;const d=Math.min(.034,(n-last)/1000||0);last=n;step(d);if(G){draw();hud()}music();if(run)raf=requestAnimationFrame(loop)}
function commit(){ // 記録を1回だけ保存
  if(!G||G.saved||G.t<1)return null;G.saved=1;const g=api.get(),d=Math.round(G.m),p=Math.round(G.pt),r={d,p,nd:d>(g.d||0),np:p>(g.p||0)},z={...(g.z||{})};for(const k in G.kill)z[k]=(z[k]||0)+G.kill[k];
  api.set({...g,d:Math.max(g.d||0,d),p:Math.max(g.p||0,p),n:(g.n||0)+1,z});return r}
function over(){run=false;cancelAnimationFrame(raf);draw();hud();const nw=G.nw||0,r=commit();for(const[i,f]of[440,349,294,220].entries())tone(f,f*.97,.22,.09,'square',i*.2);
  panel(`<h2>ゲームオーバー</h2><p class="big">${fm(r?r.d:G.m)}m</p><p>${fm(r?r.p:G.pt)} 点</p>${r&&(r.nd||r.np)?`<p class="nw">自己ベスト更新（${[r.nd?'距離':'',r.np?'点数':''].filter(Boolean).join('・')}）</p>`:''}${nw?`<p>図鑑に${nw}体が加わりました</p>`:''}<button data-a="play" class="pr">もう一回</button><button data-a="rank">ランキング</button><button data-a="menu">メニューに戻る</button>`)}
function panel(h){q('.gv').innerHTML=h;q('.gv').hidden=false;q('.gv').scrollTop=0;q('.gc').hidden=true}
function menu(){run=false;G=null;const g=api.get();q('.gh').style.visibility='hidden';cx.fillStyle=PAL[0];cx.fillRect(0,0,W,H);
  panel(`<h2 class="ttl">シェイカー<br>ブースター</h2><canvas class="lg" width="28" height="36"></canvas><p>最高 ${fm(g.d||0)}m ／ ${fm(g.p||0)}点</p><button data-a="play" class="pr">はじめる</button><button data-a="rank">ランキング</button><button data-a="dex">図鑑（${IDS.filter(k=>k in(g.z||{})).length}/${IDS.length}）</button><button data-a="how">遊び方</button><button data-a="snd">音：${snd()?'オン':'オフ'}</button><button data-a="close">とじる</button>`);
  const l=q('.lg').getContext('2d');l.imageSmoothingEnabled=false;l.drawImage(IM.me,7,6);l.drawImage(IM.f1,10,20)}
let rk='d';
function rank(){const R=api.rows().filter(r=>r[rk]>0).sort((a,b)=>b[rk]-a[rk]),u=rk==='d'?'m':'点';
  panel(`<h2>ランキング</h2><div class="tb"><button data-a="rkd" class="${rk==='d'?'pr':''}">飛行距離</button><button data-a="rkp" class="${rk==='p'?'pr':''}">ポイント</button></div>${R.length?'<ol class="rl"></ol>':'<p>まだ記録がありません</p>'}<button data-a="menu">もどる</button>`);
  let n=0,pv=null;for(const[i,r]of R.entries()){if(r[rk]!==pv){n=i+1;pv=r[rk]}const li=document.createElement('li');if(r.me)li.className='me';for(const t of[`${n}位`,r.n,fm(r[rk])+u]){const s=document.createElement('span');s.textContent=t;li.append(s)}q('.rl').append(li)}}
function dex(){const z=api.get().z||{};panel(`<h2>図鑑</h2><p>${IDS.filter(k=>k in z).length} / ${IDS.length} 体</p><div class="dx"></div><button data-a="menu">もどる</button>`);
  for(const k of IDS){const e=E[k],on=k in z,b=document.createElement('div');b.className='dc';const i=IM[k],c=mk(48,48,g=>{g.imageSmoothingEnabled=false;const m=i.width<17?2:1,w=i.width*m,h=i.height*m;g.drawImage(i,(48-w)/2|0,(48-h)/2|0,w,h);if(!on){g.globalCompositeOperation='source-in';g.fillStyle=PAL[2];g.fillRect(0,0,48,48)}});
    const t=document.createElement('div');t.innerHTML=on?`<b>${e.n}</b>${e.boss?'<i>ボス</i>':k==='abu'?'<i>激レア</i>':''}<p>${e.t}</p><small>耐久 ${e.hp}／${fm(e.s)}点／撃破 ${fm(z[k])}</small>`:`<b>？？？</b><p>${e.boss?'まだ見ぬ大物。':k==='abu'?'本当にいるのか、誰にも分からない。':'まだ出会っていません。'}</p>`;b.append(c,t);q('.dx').append(b)}}
const how=()=>panel(`<h2>遊び方</h2><ul><li>画面に指を置いてなぞると動きます。弾は自動で出ます。</li><li>弾や敵に当たると残りが1つ減り、0で終わりです。当たるのは機体の真ん中だけです。</li><li>「シェイク」を押すと、弾を全部消して敵に大ダメージを与えます。</li><li>四角いプロテインの粉でパワーアップ、ダンベルでシェイク+1、ハートで残り+1。</li><li>約1分ごとにボスが出ます。終わりはなく、だんだん難しくなります。</li><li>ゲームの点数は、戦闘力には入りません。</li></ul><button data-a="menu">もどる</button>`);
function play(){G=fresh();q('.gv').hidden=true;q('.gc').hidden=false;q('.gh').style.visibility='';cx.fillStyle=PAL[0];cx.fillRect(0,0,W,H);run=true;drag=null;bN=0;bT=0;au();hud();say('指でなぞって操作',2);last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function pause(){if(!run)return;run=false;cancelAnimationFrame(raf);panel(`<h2>一時停止</h2><button data-a="go" class="pr">つづける</button><button data-a="snd2">音：${snd()?'オン':'オフ'}</button><button data-a="end">やめて記録する</button>`)}
function go(){q('.gv').hidden=true;q('.gc').hidden=false;run=true;drag=null;au();last=performance.now();raf=requestAnimationFrame(loop)}
function setS(v){api.set({...api.get(),snd:v?1:0});if(v){au();tone(660,990,.12,.08)}else if(A)A.suspend().catch(()=>{})}
function close(){run=false;cancelAnimationFrame(raf);if(A)A.suspend().catch(()=>{});root.hidden=true;document.documentElement.style.overflow='';if(api.closed)api.closed()}
function fit(){const a=root.clientWidth-20,h=root.clientHeight-132-(parseFloat(getComputedStyle(root).paddingTop)||0)-(parseFloat(getComputedStyle(root).paddingBottom)||0),z=Math.max(1,Math.min(a/W,h/H,3.4));q('.gs').style.width=W*z+'px';q('.gs').style.height=H*z+'px';q('.gs').style.setProperty('--px',z+'px')}
function build(){prep();root=document.createElement('div');root.id='gm';root.setAttribute('role','dialog');root.setAttribute('aria-label','暇つぶし');
  root.innerHTML=`<style>
#gm{position:fixed;inset:0;z-index:60;background:#2b2f2a;color:#dfe5c9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;font-family:ui-monospace,Menlo,"Hiragino Sans","Noto Sans JP",monospace}
#gm[hidden],#gm [hidden]{display:none!important}
#gm .gh{display:flex;gap:14px;align-items:baseline;justify-content:space-between;width:100%;max-width:520px;padding:0 16px;box-sizing:border-box;font-size:14px;min-height:28px}#gm .gh b{font-size:17px;font-variant-numeric:tabular-nums}
#gm .gs{position:relative;border:4px solid #171a16;border-radius:6px;overflow:hidden;box-sizing:content-box;background:${PAL[0]}}
#gm .gs>canvas{width:100%;height:100%;display:block;image-rendering:pixelated;touch-action:none}
#gm .gs:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,#0000 0 calc(var(--px) - 1px),#c6d0a238 calc(var(--px) - 1px) var(--px)),repeating-linear-gradient(90deg,#0000 0 calc(var(--px) - 1px),#c6d0a238 calc(var(--px) - 1px) var(--px))}
#gm .gm{position:absolute;left:0;right:0;top:32%;text-align:center;color:${PAL[3]};font-weight:700;font-size:16px;pointer-events:none}
#gm .gv{position:absolute;inset:0;z-index:1;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;background:${PAL[0]}ee;color:${PAL[3]};display:flex;flex-direction:column;align-items:center;gap:7px;padding:12px 16px;box-sizing:border-box;text-align:center;font-size:14px;line-height:1.6}
#gm .gv:before,#gm .gv:after{content:"";margin:auto}
#gm .gv p{margin:0}#gm .gv h2{margin:0;font-size:20px;color:inherit}#gm .gv .ttl{font-size:24px;line-height:1.2;letter-spacing:.06em}#gm .gv .big{font-size:32px;font-weight:700;line-height:1.2}#gm .gv .nw{font-weight:700}
#gm button{min-height:44px;border:2px solid ${PAL[3]};border-radius:4px;background:${PAL[0]};color:${PAL[3]};font:700 15px/1.2 inherit;font-family:inherit;padding:0 16px;box-shadow:none;width:auto}
#gm .gv>button{width:100%;max-width:240px;flex:none}#gm button.pr{background:${PAL[3]};color:${PAL[0]}}
#gm .gc{display:flex;gap:12px;width:100%;max-width:520px;padding:0 12px;box-sizing:border-box}#gm .gc button{flex:1;min-height:56px}#gm .gf{min-height:56px;display:flex;align-items:center;width:100%;justify-content:center}
#gm .lg{width:56px;height:72px;image-rendering:pixelated}#gm .tb{display:flex;gap:8px}
#gm .rl{list-style:none;margin:0;padding:0;width:100%}#gm .rl li{display:flex;gap:10px;padding:9px 6px;border-bottom:1px solid ${PAL[2]};text-align:left}#gm .rl li.me{background:${PAL[1]}}#gm .rl span:nth-child(2){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gm .rl span:first-child{width:3em}#gm .rl span:last-child{font-weight:700}
#gm .dx{width:100%}#gm .dc{display:flex;gap:12px;text-align:left;padding:10px 0;border-bottom:1px solid ${PAL[2]}}#gm .dc canvas{width:72px;height:72px;flex:none;image-rendering:pixelated}#gm .dc p{font-size:13px;line-height:1.5}#gm .dc small{font-size:12px}#gm .dc i{font-style:normal;font-size:11px;border:1px solid;border-radius:3px;padding:0 4px;margin-left:6px}
#gm ul{margin:0;padding-left:18px;text-align:left}#gm ul li{margin:0 0 6px}
</style><div class="gh"><span>距離 <b class="gd">0m</b></span><span>点 <b class="gp">0</b></span><span>残り <b class="gl"></b></span></div><div class="gs"><canvas width="${W}" height="${H}" aria-label="ゲーム画面"></canvas><div class="gm" aria-live="off"></div><div class="gv"></div></div><div class="gf"><div class="gc" hidden><button class="gb">シェイク</button><button class="gz">一時停止</button></div></div>`;
  document.body.append(root);cv=q('.gs>canvas');cx=cv.getContext('2d');buf=mk(W,H,g=>{bx=g});cx.imageSmoothingEnabled=bx.imageSmoothingEnabled=false;
  q('.gv').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='play')play();else if(a==='rank')rank();else if(a==='rkd'||a==='rkp'){rk=a[2];rank()}else if(a==='dex')dex();else if(a==='how')how();else if(a==='menu')menu();else if(a==='snd'){setS(!snd());menu()}else if(a==='snd2'){setS(!snd());b.textContent='音：'+(snd()?'オン':'オフ')}else if(a==='go')go();else if(a==='end')over();else if(a==='close')close()});
  q('.gb').addEventListener('click',bomb);q('.gz').addEventListener('click',pause);
  // 画面のどこをなぞっても動く
  root.addEventListener('pointerdown',e=>{if(!run||e.target.closest('button'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY}});
  addEventListener('pointermove',e=>{if(!run||!drag||drag.id!==e.pointerId)return;const z=cv.clientWidth/W;G.x=Math.max(7,Math.min(W-7,G.x+(e.clientX-drag.x)/z*1.15));G.y=Math.max(16,Math.min(H-11,G.y+(e.clientY-drag.y)/z*1.15));drag.x=e.clientX;drag.y=e.clientY});
  for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{if(drag&&drag.id===e.pointerId)drag=null});
  root.addEventListener('touchmove',e=>{if(!e.target.closest('.gv')&&e.cancelable)e.preventDefault()},{passive:false});root.addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('keydown',e=>{if(root.hidden)return;if(e.key.startsWith('Arrow')&&run){keys[e.key]=1;e.preventDefault()}else if(e.key===' '&&run){e.preventDefault();bomb()}else if(e.key==='Escape')run?pause():0});addEventListener('keyup',e=>{keys[e.key]=0});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();if(A)A.suspend().catch(()=>{})}});addEventListener('resize',fit)}
window.GAME={open(a){api=a;if(!root)build();root.hidden=false;document.documentElement.style.overflow='hidden';fit();menu()},setS(a,v){api=a;setS(v)},_:{E,IDS,get G(){return G},play,step,draw,add,fix(){cancelAnimationFrame(raf)}}};
})();
