{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=document.documentElement.classList.contains('still');
document.documentElement.classList.add('js');

// header gains a ground once the page moves
const top_=$('header.top'),onS=()=>top_.classList.toggle('on',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();

// reveal: anything already on screen, or missed by a fast jump, shows at once
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('in');rv.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(e=>rv.observe(e));

// background clips load near the screen and play only while visible
const seen=new Set();
const vids=$$('video[data-src]');
const run=v=>{if(still||!seen.has(v))v.pause();else if(!(v.dataset.once&&v.ended))v.play().catch(()=>{})};
const near=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!v.src&&!still)v.src=v.dataset.src}),{rootMargin:'600px'});
const vis=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?seen.add(e.target):seen.delete(e.target);run(e.target)}),{threshold:.2});
vids.forEach(v=>{near.observe(v);vis.observe(v);v.addEventListener('canplay',()=>run(v))});
// the choice is remembered; reloading rebuilds every scene in the chosen mode
$$('.motion').forEach(b=>{b.textContent=still?'Play motion':'Pause motion';b.onclick=()=>{try{localStorage.motion=still?'on':'off'}catch{}location.reload()}});

// the film: the player loads only when asked. YouTube refuses embeds on file://, so there the link opens YouTube.
const scr=$('.screen');
if(scr){const link=$('.play',scr),go=e=>{if(location.protocol==='file:')return;e.preventDefault();if(!scr.classList.contains('live')){const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/QDHVI4TXlo0?autoplay=1&rel=0';f.title='The Almosts, a film about CANARY';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';scr.append(f);scr.classList.add('live')}scr.scrollIntoView({block:'center',behavior:still?'auto':'smooth'})};
 link.addEventListener('click',go);const h=$('#playhero');if(h)h.addEventListener('click',go)}

// the gap, live: one car leaves the crossing point, the other arrives g seconds later
const gap=$('#gap');
if(gap){const A=$('#pa'),B=$('#pb'),ca=$('#ca'),cb=$('#cb'),La=A.getTotalLength(),Lb=B.getTotalLength(),V=150,cross=(p,L)=>{let b=0,m=1e9;for(let i=0;i<=L;i++){const q=p.getPointAtLength(i),d=Math.hypot(q.x-290,q.y-207);if(d<m){m=d;b=i}}return b},XA=cross(A,La),XB=cross(B,Lb),ta=$('#ta'),tb=$('#tb');let g=.5,t0=performance.now(),on=false;
 const put=(el,p,L,s)=>{s=Math.max(0,Math.min(L,s));const a=p.getPointAtLength(s),b=p.getPointAtLength(Math.min(L,s+1)),c=p.getPointAtLength(Math.max(0,s-1));el.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y-c.y,b.x-c.x)*180/Math.PI})`)};
 const draw=t=>{const sa=XA+(t-2.1)*V+26,sb=XB+(t-2.1-g)*V-26;put(ca,A,La,sa);put(cb,B,Lb,sb);ta.style.strokeDasharray=`${Math.max(0,sa)} 9999`;tb.style.strokeDasharray=`${Math.max(0,sb)} 9999`};
 const txt=()=>{g=+gap.value;$('#gs').textContent=g.toFixed(1)+' s';$('#gp').textContent=Math.round(Math.min(1,g/3)*100);gap.setAttribute('aria-valuetext',`${g.toFixed(1)} seconds, ${Math.round(g/3*100)} points`)};
 const loop=n=>{if(!on)return;let t=(n-t0)/1000;if(t>5.6+g*.6){t0=n;t=0}draw(t);requestAnimationFrame(loop)};
 gap.addEventListener('input',()=>{txt();if(still)draw(2.1)});txt();draw(2.1);
 if(!still)new IntersectionObserver(e=>{const w=e[0].isIntersecting;if(w&&!on){on=true;t0=performance.now();requestAnimationFrame(loop)}else if(!w)on=false}).observe(gap)}

// charts, drawn from the real results in data.js
const D=window.CANARY,dn=['Fri 4','Sat 5','Sun 6','Mon 7','Tue 8','Wed 9','Thu 10','Fri 11'],hr=h=>(h%12||12)+(h<12?' am':' pm');
const tip=(box,x,y,v,l)=>{const t=$('.tip',box);t.replaceChildren(Object.assign(document.createElement('b'),{textContent:v}),l);t.style.opacity=1;const w=t.offsetWidth,W=box.clientWidth;t.style.transform=`translate(${Math.max(0,Math.min(W-w,x-w/2))}px,${y-t.offsetHeight-14}px)`};
const sc=$('#dots');
if(sc&&D){const box=sc.parentElement,c=sc.getContext('2d');let P=[],hot=null;
 const draw=()=>{const W=sc.clientWidth,H=sc.clientHeight,d=Math.min(2,devicePixelRatio||1);sc.width=W*d;sc.height=H*d;c.setTransform(d,0,0,d,0,0);const L=34,R=6,T=10,B=30,x=h=>L+h/168.4*(W-L-R),y=g=>T+(1-g/3)*(H-T-B);
  c.font='13px Inter,sans-serif';c.textBaseline='middle';c.lineWidth=1;
  for(const s of[0,1,2,3]){c.strokeStyle=s?'#1b2433':'#36435a';c.beginPath();c.moveTo(L,y(s)+.5);c.lineTo(W-R,y(s)+.5);c.stroke();c.fillStyle='#a3afc0';c.textAlign='left';c.fillText(s+' s',0,y(s))}
  c.textAlign='center';dn.forEach((n,i)=>{const a=i?i*24-12:0,b=Math.min(168.4,i*24+12);if(b-a>13||W>700)c.fillText(W<560?n.split(' ')[1]:n,x((a+b)/2),H-9)});
  const r=W<600?1.8:2.7;P=D.crossings.map(p=>[x(p[0]),y(p[1]),p]);
  for(const k of[0,1]){c.fillStyle=k?'#e09a10':'#3987e5';c.globalAlpha=k?1:.62;for(const q of P)if(q[2][2]===k){c.beginPath();c.arc(q[0],q[1],k?r+.7:r,0,7);c.fill()}}c.globalAlpha=1;
  if(hot){c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(hot[0],hot[1],7,0,7);c.stroke()}};
 const ro=new ResizeObserver(()=>{hot=null;draw()});ro.observe(sc);document.fonts?.ready.then(draw);
 const mv=e=>{const b=sc.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top;let m=900,n=null;for(const q of P){const s=(q[0]-X)**2+(q[1]-Y)**2;if(s<m){m=s;n=q}}if(n!==hot){hot=n;draw()}if(!n){$('.tip',box).style.opacity=0;return}const h=n[2][0]+12;tip(box,sc.offsetLeft+n[0],sc.offsetTop+n[1],n[2][1].toFixed(2)+' s gap',`${dn[Math.floor(h/24)].replace(' ',', Dec ')}, ${hr(Math.floor(h%24))} · turned ${n[2][2]?'in front of oncoming traffic':'just behind a passing car'}`)};
 sc.addEventListener('pointermove',mv);sc.addEventListener('pointerdown',mv);sc.addEventListener('pointerleave',()=>{hot=null;$('.tip',box).style.opacity=0;draw()})}
if(D&&$('#vol')){const box=$('#hours'),mk=(id,vals,lab,cls,fmt)=>{const el=$(id),mx=Math.max(...vals.map(v=>v[0]))*1.04,pk=vals.reduce((a,v,i)=>v[0]>vals[a][0]?i:a,0);
  vals.forEach((v,i)=>{const b=document.createElement('button'),k=document.createElement('i'),p=v[0]/mx*100;b.type='button';b.className=cls+(i===pk?' hi':'');k.style.height=p+'%';b.style.setProperty('--h',p+'%');if(i===pk)b.dataset.v=fmt(v[0])+' at '+hr(i);b.setAttribute('aria-label',`${hr(i)}: ${fmt(v[0])} ${lab}`);b.append(k);
   const s=()=>{const r=b.getBoundingClientRect(),q=box.getBoundingClientRect();tip(box,r.left-q.left+r.width/2,r.bottom-q.top-r.height*p/100,fmt(v[0]),`${lab}, ${hr(i)}`)},h=()=>$('.tip',box).style.opacity=0;b.addEventListener('pointerenter',s);b.addEventListener('focus',s);b.addEventListener('pointerleave',h);b.addEventListener('blur',h);el.append(b)})};
 mk('#vol',D.weekday.map(v=>[v]),'vehicles an hour','',v=>Math.round(v).toLocaleString('en-US'));mk('#shr',D.share,'of left turns','o',v=>v.toFixed(1)+'%');
 const tb=$('#htab');D.share.forEach((s,i)=>{const r=tb.insertRow();[hr(i),Math.round(D.weekday[i]).toLocaleString('en-US'),s[1].toLocaleString('en-US'),s[0].toFixed(1)+'%'].forEach(t=>r.insertCell().textContent=t)})}

// camera teardown: scrolling moves through 100 rendered frames
const sb=$('.scrub');
if(sb){const cv=$('canvas',sb),c=cv.getContext('2d'),N=100,im=[],beats=$$('.beats p',sb);let cur=-1,want=still?56:8,queued=false;
 const src=i=>`assets/cam/${String(i+1).padStart(3,'0')}.webp`;
 const show=()=>{queued=false;let i=want;for(let d=0;d<N;d++){if(im[want-d]?.ok){i=want-d;break}if(im[want+d]?.ok){i=want+d;break}}if(im[i]?.ok&&i!==cur){cur=i;c.drawImage(im[i],0,0,cv.width,cv.height)}};
 const ask=()=>{if(!queued){queued=true;requestAnimationFrame(show)}};
 const load=(i,f)=>{if(im[i])return f?.();const m=im[i]=new Image;m.onload=()=>{m.ok=true;ask();f?.()};m.onerror=()=>f?.();m.src=src(i)};
 const upd=()=>{if(still)return;const r=sb.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));
  // hold on the closed camera, open it, hold it open, close it
  const K=[[0,10],[.2,36],[.44,55],[.68,68],[.86,84],[1,99]];let f=99;for(let i=1;i<K.length;i++)if(p<=K[i][0]){const[a,b]=K[i-1],[x,y]=K[i];f=b+(y-b)*(p-a)/(x-a);break}
  want=Math.round(f);sb.classList.toggle('ex',want>=53&&want<=68);const b=p<.3?0:p<.74?1:2;beats.forEach((e,i)=>e.classList.toggle('on',i===b));ask()};
 new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(still)return load(56);const q=[];for(const s of[10,5,2,1])for(let i=0;i<N;i+=s)if(!q.includes(i))q.push(i);const nx=()=>{const i=q.shift();if(i!=null)load(i,nx)};for(let k=0;k<6;k++)nx()},{rootMargin:'1200px'}).observe(sb);
 addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();if(still){sb.classList.add('ex');beats[1].classList.add('on')}}

// moon: traffic runs along the rendered route
const mc=$('#moonroute');
if(mc&&!still){const c=mc.getContext('2d'),R=[[[-3.1946,13.9564],[-1.3419,7.7498],[-0.6052,5.2853],[-0.2155,3.9855],[0.0227,3.1925],[0.1814,2.6657],[0.2935,2.292],[0.376,2.0151],[0.4385,1.8042],[0.4869,1.6372],[0.525,1.5039],[0.5553,1.3945],[0.5795,1.3043],[0.599,1.2286],[0.6147,1.1655],[0.6272,1.1125],[0.6371,1.068],[0.6449,1.0304],[0.6508,0.9984],[0.6551,0.9714],[0.658,0.9479],[0.6597,0.9281],[0.6603,0.9109],[0.6601,0.8959],[0.6589,0.8829],[0.6571,0.8716],[0.6546,0.8617],[0.6514,0.8529],[0.6478,0.8449],[0.6437,0.8378],[0.6391,0.8312],[0.6342,0.8251],[0.6289,0.8193],[0.6234,0.8138],[0.6175,0.8084],[0.6115,0.803],[0.6052,0.7978],[0.5988,0.7925],[0.5922,0.787],[0.5855,0.7815],[0.5787,0.7758],[0.5718,0.7698],[0.5649,0.7636],[0.5579,0.7571],[0.551,0.7505],[0.544,0.744],[0.5371,0.7379],[0.5302,0.7322],[0.5234,0.7273],[0.5167,0.7233],[0.51,0.7201],[0.5035,0.718],[0.497,0.7168],[0.4907,0.7167],[0.4846,0.7175],[0.4786,0.7191],[0.4727,0.7212],[0.467,0.7237],[0.4615,0.7262],[0.4562,0.7283],[0.4511,0.7297],[0.4462,0.73],[0.4415,0.7293],[0.437,0.728],[0.4328,0.7263],[0.4288,0.7245],[0.425,0.7227],[0.4215,0.721],[0.4182,0.7197],[0.4152,0.7188],[0.4124,0.7181],[0.4098,0.7179],[0.4075,0.7179],[0.4055,0.718],[0.4037,0.7182],[0.4021,0.718],[0.4008,0.7169],[0.3998,0.7151],[0.3927,0.7128]],[[-4.3345,8.6965],[-2.792,6.2446],[-1.8954,4.8271],[-1.3122,3.9074],[-0.9059,3.268],[-0.6091,2.8024],[-0.3848,2.4504],[-0.2108,2.1762],[-0.0729,1.9596],[0.038,1.7844],[0.1285,1.64],[0.2032,1.5203],[0.2653,1.42],[0.3173,1.3351],[0.3611,1.2627],[0.3981,1.2008],[0.4295,1.1488],[0.4562,1.1039],[0.4789,1.0653],[0.4981,1.0322],[0.5143,1.0033],[0.528,0.9784],[0.5395,0.9565],[0.5489,0.9375],[0.5566,0.921],[0.5628,0.9066],[0.5676,0.8938],[0.5712,0.8825],[0.5737,0.8725],[0.5752,0.8635],[0.5758,0.8553],[0.5757,0.848],[0.5748,0.8411],[0.5732,0.8348],[0.5711,0.8288],[0.5684,0.823],[0.5653,0.8175],[0.5618,0.812],[0.5579,0.8065],[0.5536,0.801],[0.5491,0.7954],[0.5443,0.7896],[0.5393,0.7837],[0.5341,0.7774],[0.5288,0.771],[0.5233,0.7643],[0.5177,0.7571],[0.512,0.75],[0.5063,0.7432],[0.5006,0.7369],[0.4948,0.7313],[0.4891,0.7266],[0.4834,0.7229],[0.4778,0.7202],[0.4722,0.7185],[0.4667,0.718],[0.4612,0.7184],[0.4559,0.7196],[0.4508,0.7214],[0.4457,0.7236],[0.4408,0.7259],[0.4361,0.7279],[0.4315,0.7292],[0.4271,0.7296],[0.4229,0.729],[0.4189,0.7279],[0.4152,0.7264],[0.4116,0.7248],[0.4083,0.7232],[0.4051,0.7219],[0.4022,0.7208],[0.3996,0.7201],[0.3972,0.7196],[0.395,0.7194],[0.393,0.7193],[0.3913,0.7192],[0.3898,0.7191],[0.3886,0.7185],[0.3876,0.7171],[0.3869,0.7151],[0.3927,0.7131]]],W=mc.width=1400,H=mc.height=596;let on=false;
 const at=(p,t)=>{const i=Math.max(0,Math.min(p.length-1.001,t*(p.length-1))),k=Math.floor(i),f=i-k;return[(p[k][0]+(p[k+1][0]-p[k][0])*f)*W,(p[k][1]+(p[k+1][1]-p[k][1])*f)*H]};
 const loop=n=>{if(!on)return;c.clearRect(0,0,W,H);c.lineCap='round';R.forEach((p,j)=>{for(let k=0;k<5;k++){let u=(n/(j?15000:12000)+k/5+j*.07)%1;const t=j?u:1-u;for(let s=0;s<9;s++){const a=t+(j?-1:1)*s*.0035,b=a+(j?-1:1)*.0035;if(a<.02||a>.98||b<.02||b>.98)continue;const[x,y]=at(p,a),[X,Y]=at(p,b),z=Math.max(.9,(y/H-.7)*16);c.strokeStyle=j?'#fff3c4':'#eaf6ff';c.globalAlpha=(1-s/9)*.9;c.lineWidth=z*(1-s/14);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}}});requestAnimationFrame(loop)};
 new IntersectionObserver(e=>{const w=e[0].isIntersecting;if(w&&!on){on=true;requestAnimationFrame(loop)}else if(!w)on=false}).observe(mc)}

// contact: the form writes the email, and the visitor's own mail app sends it
const fm=$('#mailform');
if(fm)fm.addEventListener('submit',e=>{e.preventDefault();const v=k=>fm.elements[k].value.trim(),b=`${v('message')}\n\n${v('name')}${v('org')?'\n'+v('org'):''}`;location.href=`mailto:bradley.r.song@gmail.com?subject=${encodeURIComponent(v('topic'))}&body=${encodeURIComponent(b)}`;$('#sent').hidden=false});
const cp=$('#copy');
if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText('bradley.r.song@gmail.com');cp.textContent='Copied'}catch{cp.textContent='Press and hold the address to copy'}setTimeout(()=>cp.textContent='Copy address',2200)};
}
