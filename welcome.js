/* トレゴの初期画面（まだ登録していない人だけに出る）。絵はすべてこのプログラムで描く。 */
window.Welcome=(()=>{const ph=document.getElementById('wel'),cv=document.getElementById('welcv'),x0=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let x=x0,W=0,H=0,D=1,t0=0,on=0,rq=0,md=0;
const ez=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3),TAU=Math.PI*2,rad=Math.PI/180;let WC={};
function rib(t,f,n,sp,c,a,ph0){for(let k=0;k<n;k++){const q=k/(n-1),o=(q-.5)*sp;x.beginPath();for(let i=0;i<=48;i++){const u=i/48,b=f(u),w=Math.sin(u*5.2+t*.42+q*2.1+ph0)*.5+Math.sin(u*2.6-t*.27+q*3.3+ph0)*.5,g=.35+.65*Math.sin(Math.PI*(.12+.8*u));const X=b[0]*W+w*W*.035,Y=b[1]*H+(o*g+w*H*.052);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.strokeStyle=c;x.globalAlpha=a*(.25+.75*Math.sin(Math.PI*q));x.lineWidth=k%7===3?1.7:.8;x.stroke()}x.globalAlpha=1}
const bz=(a,b,c,d)=>u=>{const v=1-u;return[0,1].map(i=>v*v*v*a[i]+3*v*v*u*b[i]+3*v*u*u*c[i]+u*u*u*d[i])};
const A=bz([-.08,.33],[.34,.29],[.72,.52],[1.1,.93]),B=bz([-.08,.94],[.36,.93],[.72,.62],[1.08,.2]);
/* ---- 走る人（関節の角度を1周期ぶん決めて、なめらかにつなぐ） ---- */
const KF=[[0,26,14,8],[.12,16,38,4],[.24,-4,34,14],[.36,-27,16,48],[.48,-16,62,40],[.6,16,108,22],[.73,47,98,6],[.86,48,46,2]];
function kf(p,j){p=((p%1)+1)%1;const n=KF.length;let i=n-1;for(let k=0;k<n;k++)if(p>=KF[k][0])i=k;const g=k=>{const q=((k%n)+n)%n;return[KF[q][0]+Math.floor(k/n),KF[q][j]]};const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),u=(p-b[0])/(c[0]-b[0]),h=c[0]-b[0],m1=(c[1]-a[1])/(c[0]-a[0])*h,m2=(d[1]-b[1])/(d[0]-b[0])*h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b[1]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c[1]+(u3-u2)*m2}
/* 先細りの太さを持つ線（円と円を外側の接線でつなぐ） */
function cap(c,a,b,ra,rb){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1e-6,t=Math.atan2(dy,dx),q=Math.acos(Math.max(-1,Math.min(1,(ra-rb)/d)));c.moveTo(a[0]+Math.cos(t+q)*ra,a[1]+Math.sin(t+q)*ra);c.arc(a[0],a[1],ra,t+q,t-q+TAU);c.lineTo(b[0]+Math.cos(t-q)*rb,b[1]+Math.sin(t-q)*rb);c.arc(b[0],b[1],rb,t-q,t+q);c.closePath()}
function bone(c,...p){for(let i=0;i<p.length-1;i++){c.beginPath();cap(c,p[i],p[i+1],p[i][2],p[i+1][2]);c.fill()}}
const MAN={ch:.083,wa:.064,hp:.07,th:.064,kn:.041,ca:.043,an:.022,sh:.041,el:.029,wr:.021,hd:.06,nk:.031,f:0},WOM={ch:.064,wa:.049,hp:.071,th:.061,kn:.037,ca:.038,an:.02,sh:.031,el:.022,wr:.017,hd:.057,nk:.023,f:1};
/* 足もと(X,Y)、背の高さh、位相p。far=奥の手足の色 */
function runner(c,X,Y,h,p,B,col,far){const s=v=>v*h,dir=(o,a,l)=>[o[0]+Math.sin(a*rad)*l,o[1]+Math.cos(a*rad)*l];c.save();c.lineJoin='round';
const L=q=>{const th=kf(q,1),kn=kf(q,2),pf=kf(q,3);const hp=[0,0],k=dir(hp,th,s(.245)),an=dir(k,th-kn,s(.245));return{th,kn,pf,hp,k,an}};const a=L(p),b=L(p+.5);const low=q=>{const f=(q.th-q.kn+90-q.pf)*1;const t=dir(q.an,f,s(.1));return Math.max(q.an[1]+s(.034),t[1]+s(.014))};
const bob=Math.max(low(a),low(b)),air=Math.max(0,Math.sin((p*2+.06)*TAU))*.018,HY=Y-Math.max(bob,s(.485))-s(air);c.translate(X,HY);
const leg=(q,cl)=>{c.fillStyle=cl;const shin=q.th-q.kn,cf=dir(q.k,shin,s(.075));const back=[cf[0]-Math.cos(shin*rad)*s(.010),cf[1]+Math.sin(shin*rad)*s(.010)];bone(c,[...q.hp,s(B.hp*.96)],[...dir(q.hp,q.th,s(.10)),s(B.th)],[...q.k,s(B.kn)],[...back,s(B.ca)],[...q.an,s(B.an)]);
/* 靴 */const f=shin+90-q.pf,hl=dir(q.an,f+180,s(.026)),dn=dir([0,0],f-90,1),of=(o,v)=>[o[0]+dn[0]*v,o[1]+dn[1]*v],bl=dir(q.an,f,s(.062)),to=dir(q.an,f,s(.108));bone(c,[...of(hl,s(.013)),s(.021)],[...of(bl,s(.018)),s(.019)],[...of(to,s(.024)),s(.0125)]);bone(c,[...q.an,s(B.an*1.05)],[...of(bl,s(.012)),s(.017)])};
const ln=B.f?6:8,sw=Math.sin((p+.02)*TAU),ck=[Math.sin(ln*rad)*s(.235),-Math.cos(ln*rad)*s(.235)],wa=[Math.sin(ln*rad)*s(.105),-Math.cos(ln*rad)*s(.105)],so=[Math.sin(ln*rad)*s(.272),-Math.cos(ln*rad)*s(.272)];
const arm=(q,cl)=>{c.fillStyle=cl;const u=-6-q*46,e=dir(so,u,s(.158)),fl=96+q*-14,w=dir(e,u+fl,s(.138));bone(c,[...so,s(B.sh)],[...dir(so,u,s(.06)),s(B.sh*.98)],[...e,s(B.el)],[...dir(e,u+fl,s(.045)),s(B.el*1.04)],[...w,s(B.wr)]);const ha=dir(w,u+fl,s(.022));bone(c,[...w,s(B.wr*1.1)],[...ha,s(B.wr*1.3)])};
/* 前足が出る側と逆の腕が前に出る */
arm(-Math.sin((p+.17)*TAU),far);leg(b,far);
c.fillStyle=col;bone(c,[0,0,s(B.hp)],[...wa,s(B.wa)],[...ck,s(B.ch)],[so[0],so[1]+s(.004),s(B.ch*.7)]);
if(B.f){bone(c,[-s(.022),s(.004),s(.058)],[-s(.012),-s(.03),s(.05)]);c.beginPath();c.arc(ck[0]+s(.030),ck[1]+s(.030),s(.043),0,TAU);c.fill()}
const nk=[so[0]+s(.012),so[1]-s(.03)],hd=[so[0]+s(.040),so[1]-s(.112)];bone(c,[...so,s(B.nk*1.5)],[...nk,s(B.nk)],[hd[0]-s(.008),hd[1]+s(.02),s(B.nk*.98)]);
/* 頭：頭がい＋あご＋鼻 */c.beginPath();c.ellipse(hd[0],hd[1],s(B.hd*.94),s(B.hd),0,0,TAU);c.fill();bone(c,[hd[0]+s(.012),hd[1]+s(.018),s(.040)],[hd[0]+s(.030),hd[1]+s(.050),s(B.f?.014:.018)]);c.beginPath();c.moveTo(hd[0]+s(.050),hd[1]-s(.008));c.lineTo(hd[0]+s(.071),hd[1]+s(.017));c.lineTo(hd[0]+s(.045),hd[1]+s(.027));c.fill();
if(B.f){const w=Math.sin(p*2*TAU-.9),w2=Math.sin(p*2*TAU-2);const k0=[hd[0]-s(.050),hd[1]-s(.026)];bone(c,[...k0,s(.024)],[k0[0]-s(.046),k0[1]-s(.006+.012*w),s(.027)],[k0[0]-s(.098),k0[1]+s(.026-.026*w),s(.020)],[k0[0]-s(.142),k0[1]+s(.064-.040*w2),s(.004)]);c.beginPath();c.ellipse(hd[0]-s(.012),hd[1]-s(.012),s(.058),s(.056),-.3,0,TAU);c.fill()}else{c.beginPath();c.moveTo(hd[0]-s(.056),hd[1]+s(.012));c.quadraticCurveTo(hd[0]-s(.078),hd[1]-s(.056),hd[0]-s(.014),hd[1]-s(.076));c.quadraticCurveTo(hd[0]+s(.044),hd[1]-s(.082),hd[0]+s(.062),hd[1]-s(.036));c.lineTo(hd[0]+s(.02),hd[1]-s(.02));c.closePath();c.fill()}
leg(a,col);if(far!==col){c.strokeStyle=far;c.lineWidth=s(.006)}arm(Math.sin((p+.17)*TAU),far===col?col:B.ar||col);c.restore();return HY}
/* 半透明でも手足の重なりが濃くならないよう、別の紙に描いてから薄くする */
let OC;function group(al,fn,bl){OC=OC||document.createElement('canvas');if(OC.width!==cv.width||OC.height!==cv.height){OC.width=cv.width;OC.height=cv.height}const c=OC.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,OC.width,OC.height);c.setTransform(D,0,0,D,0,0);fn(c);x.save();if(bl)x.filter=`blur(${bl}px)`;x.globalAlpha*=al;x.drawImage(OC,0,0,W,H);x.restore()}
function logoBox(){const a=document.querySelector('#wel .wm').getBoundingClientRect(),b=ph.getBoundingClientRect();return{l:a.left-b.left,t:a.top-b.top,w:a.width,h:a.height,b:a.bottom-b.top}}
const PHI=1.618;
/* 曲線の矢印。fn(u)=道すじ wd(u)=太さ hd=矢じりの長さ c0→c1=根もとから先への色 */
function sw(q,fn,wd,hd,c0,c1,al){const N=80,n=Math.max(3,Math.round(N*q)),pt=[];for(let i=0;i<=n;i++)pt.push(fn(i/N));const e=pt[n],an=Math.atan2(e[1]-pt[n-2][1],e[0]-pt[n-2][0]),A=[],B2=[];pt.forEach((p,i)=>{const a=pt[Math.max(0,i-1)],b=pt[Math.min(n,i+1)],t=Math.atan2(b[1]-a[1],b[0]-a[0]),w=wd(i/N)/2;A.push([p[0]-Math.sin(t)*w,p[1]+Math.cos(t)*w]);B2.unshift([p[0]+Math.sin(t)*w,p[1]-Math.cos(t)*w])});group(al,c=>{const s=fn(0),z=fn(1),g=c.createLinearGradient(s[0],s[1],z[0],z[1]);g.addColorStop(0,c0);g.addColorStop(1,c1);c.fillStyle=g;c.beginPath();[...A,...B2].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill();if(!hd)return;const k=hd*Math.min(1,.3+q*.7),w=k/PHI;c.translate(...e);c.rotate(an);c.globalCompositeOperation='source-over';c.fillStyle=c.strokeStyle=c1;c.lineJoin='round';c.lineWidth=k*.14;c.beginPath();c.moveTo(k*.86,0);c.lineTo(-k*.10,-w*.92);c.lineTo(k*.04,0);c.lineTo(-k*.10,w*.92);c.closePath();c.fill();c.stroke()})}
/* だ円の4分の1：横:縦＝黄金比 */
const arc=(x0,y0,w,h,end=80)=>u=>{const a=u*end*rad;return[x0+w*Math.sin(a),y0-h*(1-Math.cos(a))]};
const goArrow=q=>{const o=logoBox(),w=o.w*.60,h=w/PHI*1.55;sw(q,arc(o.l+o.w*.50,o.b+o.h*.34,w,h,72),u=>o.h*(.06+.50*u),o.h*.95,'rgba(255,150,140,.12)','#f7968e',.9)};
/* 文字とボタンの間に収める */
function area(){const b=ph.getBoundingClientRect(),a=document.querySelector('#wel .top').getBoundingClientRect().bottom-160-b.top+12,c=document.querySelector('#wel .bt').getBoundingClientRect().top-b.top-10;return{a,c,h:Math.max(140,c-a)}}
/* ---- 背景：斜めから見た大きなメーター。数字なし、ごく薄く。奥はぼかす ---- */
let AR;const ST=.27;
const DG=()=>{const h=AR.h,r=Math.min(W*.90,h*1.14);return{X:W*.5-r*.40,Y:AR.a+r*.80,r,rot:-17*rad,sq:.64}},dt=(c,g,z=0)=>{c.translate(g.X,g.Y-z);c.rotate(g.rot);c.transform(1,0,-.10,g.sq,0,0)};
const A0=-1.95,A1=2.55;
function dial(){if(WC.dial)return WC.dial;const mk=()=>{const o=document.createElement('canvas');o.width=W*D;o.height=H*D;const c=o.getContext('2d');c.scale(D,D);return[o,c]},g=DG(),r=g.r,[o,c]=mk();c.save();dt(c,g);
let q=c.createRadialGradient(0,0,r*.1,0,0,r);q.addColorStop(0,'#b7a1ec');q.addColorStop(.7,'#a88fe6');q.addColorStop(1,'#9578dc');c.fillStyle=q;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();
c.save();c.clip();c.rotate(.35);c.strokeStyle='#ffffff';c.globalAlpha=.10;c.lineWidth=r*.006;for(let y=-r;y<r;y+=r*.022){c.beginPath();c.moveTo(-r,y);c.lineTo(r,y);c.stroke()}c.restore();
/* 目盛り：根もとが太いくさび形 */
const N=110;for(let i=0;i<=N;i++){const a=A0+(A1-A0)*i/N,m=i%10===0,h=i%5===0,l=m?.17:h?.105:.07,w=m?.020:h?.012:.0078;c.save();c.rotate(a);c.fillStyle=i>=90?'#ffd3cd':'#ffffff';c.beginPath();c.moveTo(-r*w,-r*.945);c.lineTo(r*w,-r*.945);c.lineTo(r*w*.62,-r*(.945-l));c.lineTo(-r*w*.62,-r*(.945-l));c.closePath();c.fill();c.restore()}
c.restore();
/* ふち：金属の輪 */
for(const[k,w,a,b]of[[1.012,.03,'#d9cdf6','#8f74d6'],[1.055,.055,'#ffffff','#a78fe2'],[1.10,.034,'#cbbcf1','#7c5fcb']]){c.save();dt(c,g);const G=c.createLinearGradient(-r,-r,r,r);G.addColorStop(0,b);G.addColorStop(.22,a);G.addColorStop(.4,b);G.addColorStop(.62,a);G.addColorStop(.8,b);G.addColorStop(1,a);c.strokeStyle=G;c.lineWidth=r*w;c.beginPath();c.arc(0,0,r*k,0,TAU);c.stroke();c.restore()}
/* 奥（上）だけぼかす：小さく縮めて戻す */
const[b,d]=mk(),sm=document.createElement('canvas'),f=11;sm.width=Math.ceil(W/f*2);sm.height=Math.ceil(H/f*2);const e=sm.getContext('2d');e.imageSmoothingQuality='high';const md=document.createElement('canvas');md.width=sm.width*3;md.height=sm.height*3;md.getContext('2d').drawImage(o,0,0,md.width,md.height);e.drawImage(md,0,0,sm.width,sm.height);d.imageSmoothingEnabled=true;d.imageSmoothingQuality='high';d.drawImage(sm,0,0,W,H);
const y0=g.Y-r*g.sq*.62,y1=g.Y+r*g.sq*.05,msk=(c,a,z)=>{const G=c.createLinearGradient(0,y0,0,y1);G.addColorStop(0,a);G.addColorStop(1,z);c.globalCompositeOperation='destination-in';c.fillStyle=G;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over'};msk(c,'rgba(0,0,0,0)','#000');msk(d,'#000','rgba(0,0,0,0)');c.globalCompositeOperation='lighter';c.drawImage(b,0,0,W,H);c.globalCompositeOperation='source-over';return WC.dial=o}
/* 上（ロゴと文字）と下（ボタン）は完全に消す */
function fade(c){const G=c.createLinearGradient(0,0,0,H),p=y=>Math.max(0,Math.min(1,y/H));G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(p(AR.a-4),'rgba(0,0,0,0)');G.addColorStop(p(AR.a+AR.h*.24),'#000');G.addColorStop(p(AR.c+6),'#000');G.addColorStop(p(AR.c+140),'rgba(0,0,0,0)');c.save();c.globalCompositeOperation='destination-in';c.fillStyle=G;c.fillRect(0,0,W,H);c.restore()}
function hub(){if(WC.hub)return WC.hub;const o=document.createElement('canvas');o.width=W*D;o.height=H*D;const c=o.getContext('2d'),g=DG(),r=g.r;c.scale(D,D);for(let z=0;z<=r*.055;z+=.5){c.save();dt(c,g,z);const k=z<r*.024;c.fillStyle=k?'#f08a82':'#8366d3';c.beginPath();c.arc(0,0,r*(k?.078:.066),0,TAU);c.fill();c.restore()}c.save();dt(c,g,r*.056);const G=c.createLinearGradient(-r*.06,-r*.06,r*.06,r*.06);G.addColorStop(0,'#cfbff6');G.addColorStop(1,'#8b6fd8');c.fillStyle=G;c.beginPath();c.arc(0,0,r*.062,0,TAU);c.fill();c.restore();fade(c);return WC.hub=o}
let AK='';const back=(t,e)=>{AR=area();const k=[AR.a,AR.c,W,H].map(Math.round).join();if(k!==AK){AK=k;WC={}}if(!WC.df){fade(dial().getContext('2d'));WC.df=1}const g=DG(),r=g.r,al=ST*ez(e/1.2);x.save();x.globalAlpha*=al;x.drawImage(dial(),0,0,W,H);
/* 針：はじめに一気に上がり、あとは小さくゆれる */
const u=ez((e-.3)/1.9),a=A0+(A1-A0)*(.06+.655*u)+(Math.sin(t*2.1)*.6+Math.sin(t*5.3)*.4)*.014*u,nd=(w0,w1,l)=>{x.beginPath();x.moveTo(-r*w0,0);x.lineTo(r*w0,0);x.lineTo(r*w1,-r*l);x.lineTo(-r*w1,-r*l);x.closePath()};
x.save();dt(x,g,-r*.03);x.rotate(a);x.fillStyle='rgba(60,30,130,.16)';nd(.026,.010,.80);x.fill();x.restore();x.save();dt(x,g,r*.02);x.rotate(a);const G=x.createLinearGradient(0,0,0,-r*.84);G.addColorStop(0,'#f07a71');G.addColorStop(1,'#f2857d');x.fillStyle=G;nd(.020,.0055,.84);x.fill();x.restore();x.drawImage(hub(),0,0,W,H);x.restore()};
const run=(t,e)=>{const h=Math.min(AR.h*.97,W*.84),Y=AR.c-2,g=Math.min(W*.19,h*.23);x.save();x.globalAlpha*=ez(e/1.2);group(.50,c=>runner(c,W*.5-g,Y-h*.02,h*.93,t*1.1+.5,WOM,'#8a55dc','#8a55dc'));group(.60,c=>runner(c,W*.5+g*.9,Y,h,t*1.1,MAN,'#4a2c98','#4a2c98'));x.restore()};

function rs(){const r=ph.getBoundingClientRect();if(!r.width)return;D=Math.min(2.5,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);WC={}}
function fr(now){if(!on)return;const t=still?8.2:now/1000,e=still?9:(now-t0)/1000;x.clearRect(0,0,W,H);if(!md)back(t,e);rib(t,B,34,H*.20,'#7d55d8',.42,0);rib(t,A,34,H*.17,'#ffffff',.95,1.7);rib(t*.8,A,12,H*.1,'#8f6ce6',.34,2.4);if(!md){run(t,e);goArrow(ez((e-.3)/1.6))}if(!still&&!hold)rq=requestAnimationFrame(fr)}
let hold=0;const go=()=>{cancelAnimationFrame(rq);if(on)rq=requestAnimationFrame(fr)};
addEventListener('resize',()=>{if(on){rs();go()}});document.addEventListener('visibilitychange',()=>{document.hidden?cancelAnimationFrame(rq):go()});
return{pause(v){if(hold===+!!v)return;hold=+!!v;hold?cancelAnimationFrame(rq):go()},mode(m){if(md!==m){md=m;t0=performance.now();if(still)go()}},start(){if(on)return;on=1;rs();t0=performance.now();go()},stop(){on=0;cancelAnimationFrame(rq);WC={};cv.width=cv.height=0}}})();
