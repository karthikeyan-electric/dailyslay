const K='habitstone.v1',$=s=>document.querySelector(s),N=new Date();
const B=['Clone','Noob','Novice','Average','Advanced','Sigma','Chad','Absolute Chad','Giga Chad','Absolute Giga Chad'],BT=[0,10,25,40,55,65,75,85,92,98];
const Q=['Stay hard. - David Goggins','Discipline equals freedom. - Jocko Willink',"Who's gonna carry the boats? - David Goggins",'Nobody is coming to save you. Get up and do the work.','Your mind quits at 40%. Your habits do not have to.','Comfort is a slow death. Choose the discomfort.',"Today's you is fighting last month's you. Win.",'You do not need motivation. You need the next rep.','Tired is not done. Check the box.','The only enemy in this arena is the one who wants to stay in bed.','Be uncommon. Do it when you do not feel like it.','Weak habits built this body. Build a stronger one.'];
const DEF={h:[{id:1,n:'Workout'},{id:2,n:'Read 20 pages'},{id:3,n:'Meditate'}],w:[{id:4,n:'Meal prep'},{id:5,n:'Plan next week'}],d:{},k:{},gm:80,gw:80,id:10,cv:{},q:'',
st:{m:{txt:'LEGEND',img:''},w:{txt:'GRIND',img:''}},rm:[{id:1,t:'07:00',m:'',on:1,last:''},{id:2,t:'21:00',m:'Finish what you started today.',on:1,last:''}]};
// d:{"2026-11":{habitId:[days]}} k:{"2026-11-16":[weeklyIds]} cv:{"m2026-11":[carvedTiles],"w2026-11-16":[...]}
let S={...DEF,...JSON.parse(localStorage.getItem(K)||'{}')},Y=N.getFullYear(),M=N.getMonth(),WS=mon(N),jump=1,drag=0,SRC={},ES={m:0,w:0};
const ST={m:{cv:'#sm',tx:'#mt',s:280,n:28,tint:[.9,.98,1.08],seed:7},w:{cv:'#sw',tx:'#wt',s:180,n:18,tint:[1.1,.98,.8],seed:3}},IMG={m:new Image(),w:new Image()};
['m','w'].forEach(k=>{IMG[k].onload=()=>{delete SRC[k];render()};if(S.st[k].img)IMG[k].src=S.st[k].img});
function mon(d){const x=new Date(d);x.setDate(x.getDate()-(x.getDay()+6)%7);x.setHours(0,0,0,0);return x}
const iso=d=>d.toLocaleDateString('en-CA'),save=()=>localStorage.setItem(K,JSON.stringify(S)),esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),
ymk=(y,m)=>y+'-'+(m+1),gotk=(y,m,id)=>(S.d[ymk(y,m)]||{})[id]||[],got=id=>gotk(Y,M,id),pc=(a,b)=>b?Math.round(a/b*100):0,
isCur=()=>Y==N.getFullYear()&&M==N.getMonth(),fd=d=>d.toLocaleDateString(undefined,{month:'short',day:'numeric'}),
sk=k=>k=='m'?'m'+ymk(Y,M):'w'+iso(WS),strikes=k=>Math.max(0,ES[k]-(S.cv[sk(k)]||[]).length),bi=sc=>BT.reduce((a,t,i)=>sc>=t?i:a,0),
quote=()=>{const p=[...Q,...S.q.split('\n').map(x=>x.trim()).filter(Boolean)];return p[Math.random()*p.length|0]};

function calc(y=Y,m=M){
  const D=new Date(y,m+1,0).getDate(),H=S.h.length,day=[],wl=[];let tot=0,perf=0;
  for(let d=1;d<=D;d++){
    const c=S.h.filter(h=>gotk(y,m,h.id).includes(d)).length;tot+=c;if(H&&c==H)perf++;day.push(pc(c,H));
    const dt=new Date(y,m,d);if(dt.getDay()==1){const k=S.k[iso(dt)]||[];wl.push([dt,S.w.filter(w=>k.includes(w.id)).length])}
  }
  const mp=pc(tot,H*D),wa=S.w.length&&wl.length?Math.round(wl.reduce((a,x)=>a+x[1],0)/(wl.length*S.w.length)*100):null,
  wk=(S.k[iso(WS)]||[]).filter(i=>S.w.some(w=>w.id==i)).length;
  return{D,H,tot,perf,day,wl,m:mp,sc:Math.round(wa==null?mp:mp*.75+wa*.25),w:pc(wk,S.w.length),t:y==N.getFullYear()&&m==N.getMonth()?day[N.getDate()-1]:null}
}

function src(k){ // the hidden picture: uploaded image, or the word
  if(SRC[k])return SRC[k];
  const s=ST[k].s,o=document.createElement('canvas');o.width=o.height=s;
  const c=o.getContext('2d'),im=IMG[k],st=S.st[k];c.fillStyle='#fff';c.fillRect(0,0,s,s);
  if(st.img&&im.naturalWidth){const r=Math.max(s/im.width,s/im.height);c.drawImage(im,(s-im.width*r)/2,(s-im.height*r)/2,im.width*r,im.height*r)}
  else{const t=st.txt||'YOU';c.fillStyle='#222';c.textAlign='center';c.textBaseline='middle';c.font=`900 ${Math.min(s/3,s*1.4/t.length)}px Georgia,serif`;c.fillText(t,s/2,s/2)}
  return SRC[k]=c.getImageData(0,0,s,s).data
}
function paint(k){ // rough stone everywhere except tiles the user has chiseled open
  const C=ST[k],s=C.s,n=C.n,T=s/n,x=$(C.cv).getContext('2d'),d=src(k),out=x.createImageData(s,s),arr=S.cv[sk(k)]||[],o=new Set(arr),
  h=i=>{const v=Math.sin(i*127.1+C.seed*311.7)*43758.5;return v-Math.floor(v)};
  for(let y=0;y<s;y++)for(let X=0;X<s;X++){
    const i=y*s+X,j=i*4,ty=y/T|0,tx=X/T|0,L=(d[j]*.3+d[j+1]*.59+d[j+2]*.11)/255,v=o.has(ty*n+tx)?35+L*200:105+h(i)*30+(ty+tx)%2*6;
    out.data[j]=v*C.tint[0];out.data[j+1]=v*C.tint[1];out.data[j+2]=v*C.tint[2];out.data[j+3]=255
  }
  x.putImageData(out,0,0);
  const sl=strikes(k);$(C.tx).textContent=`${Math.round(arr.length/n/n*100)}% carved. ${sl?sl+' chisel strikes to spend. Drag on the stone.':'No strikes left. Finish habits to earn more.'}`
}
function strike(k,e){
  const C=ST[k],r=$(C.cv).getBoundingClientRect(),n=C.n,tx=Math.floor((e.clientX-r.left)/r.width*n),ty=Math.floor((e.clientY-r.top)/r.height*n),
  o=S.cv[sk(k)]=S.cv[sk(k)]||[];let left=strikes(k);
  if(!left&&e.type=='pointerdown')toast('No strikes left. Complete habits to earn more.');
  [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const x=tx+a,y=ty+b,i=y*n+x;if(x>=0&&y>=0&&x<n&&y<n&&left>0&&!o.includes(i)){o.push(i);left--}});
  paint(k)
}

function report(c,p){
  const mn=new Date(Y,M).toLocaleDateString(undefined,{month:'long',year:'numeric'}),b=bi(c.sc),df=c.m-p.m;
  let r=`<h2>${mn}</h2><p>Rank: <b>${B[b]}</b> (score ${c.sc}). Completion <b>${c.m}%</b>, ${c.tot} of ${c.H*c.D} check-ins, ${c.perf} perfect days. Against past you: ${df>0?'ahead by '+df:df<0?'behind by '+-df:'even'} points.</p>`;
  r+='<table><tr><th>Habit</th><th>Days done</th><th>%</th></tr>'+S.h.map(h=>{const n=got(h.id).filter(d=>d<=c.D).length;return`<tr><td>${esc(h.n)}</td><td>${n}/${c.D}</td><td>${pc(n,c.D)}%</td></tr>`}).join('')+'</table>';
  return r+'<h3>Weekly habits</h3><table>'+c.wl.map(([dt,n])=>`<tr><td>Week of ${fd(dt)}</td><td>${n}/${S.w.length} done</td></tr>`).join('')+'</table>'
}

function render(){
  const c=calc(),pd=new Date(Y,M-1),p=calc(pd.getFullYear(),pd.getMonth()),b=bi(c.sc),df=c.m-p.m;
  $('#mo').value=M;$('#yr').value=Y;
  $('#vn').style.width=c.m+'%';$('#vp').style.width=p.m+'%';$('#vnp').textContent=c.m+'%';$('#vpp').textContent=p.m+'%';
  $('#vd').textContent=df>0?`You lead past you by ${df} points. Keep him behind you.`:df<0?`Past you leads by ${-df} points. Go take it back.`:'Dead even with past you. Break the tie today.';
  $('#bn').textContent=B[b];$('#bs').textContent=b<9?`Score ${c.sc}. ${BT[b+1]-c.sc} more points to ${B[b+1]}.`:`Score ${c.sc}. Nothing ranks higher.`;
  $('#lad').innerHTML=B.map((n,i)=>`<span class="${i==b?'on':i<b?'got':''}">${n}</span>`).join('');
  $('#stats').innerHTML=[['Today',c.t==null?'–':c.t+'%'],['Weekly habits',c.w+'%'],['This month',c.m+'%'],['Perfect days',c.perf]].map(([a,v])=>`<div><b>${v}</b><span>${a}</span></div>`).join('');
  const g=$('#grid'),sx=g.scrollLeft;
  let t='<table><tr><th>Habit</th>';
  for(let d=1;d<=c.D;d++)t+=`<th class="${isCur()&&d==N.getDate()?'now':''}">${d}</th>`;
  t+='<th>%</th></tr>';
  S.h.forEach(h=>{
    t+=`<tr><td><span class="nm" contenteditable data-e="h" data-id="${h.id}">${esc(h.n)}</span><button class="x" data-del="h" data-id="${h.id}" aria-label="Delete habit">×</button></td>`;
    for(let d=1;d<=c.D;d++)t+=`<td><input type="checkbox" data-c="${h.id}" data-d="${d}" ${got(h.id).includes(d)?'checked':''}></td>`;
    t+=`<td>${pc(got(h.id).filter(d=>d<=c.D).length,c.D)}</td></tr>`
  });
  g.innerHTML=S.h.length?t+'</table>':'<p class="note">No habits yet. Add your first one below.</p>';
  g.scrollLeft=jump?Math.max(0,(isCur()?N.getDate()-4:0)*34):sx;jump=0;
  const wk=S.k[iso(WS)]||[],we=new Date(WS);we.setDate(we.getDate()+6);
  $('#wl').textContent=fd(WS)+' – '+fd(we);
  $('#wlist').innerHTML=S.w.map(w=>`<li><input type="checkbox" data-wc="${w.id}" ${wk.includes(w.id)?'checked':''}><span class="nm" contenteditable data-e="w" data-id="${w.id}">${esc(w.n)}</span><button class="x" data-del="w" data-id="${w.id}" aria-label="Delete weekly habit">×</button></li>`).join('')||'<li class="note">No weekly habits yet.</li>';
  $('#bars').innerHTML=c.day.map((v,i)=>`<div title="Day ${i+1}: ${v}%"><i style="height:${v}%"></i><small>${(i+1)%5==0||i==0?i+1:''}</small></div>`).join('');
  $('#hb').innerHTML=S.h.map(h=>{const v=pc(got(h.id).filter(d=>d<=c.D).length,c.D);return`<div class="hb"><span>${esc(h.n)}</span><u><b style="width:${v}%"></b></u><em>${v}%</em></div>`}).join('');
  ES.m=Math.round(Math.min(1,c.m/S.gm)*784);ES.w=Math.round(Math.min(1,c.w/S.gw)*324);
  paint('m');paint('w');
  $('#gm').value=S.gm;$('#gw').value=S.gw;$('#tm').value=S.st.m.txt;$('#tw').value=S.st.w.txt;
  $('#rep').innerHTML=report(c,p);
  $('#rems').innerHTML=S.rm.map(r=>`<div class="rem"><input type="time" data-rt="${r.id}" value="${r.t}" aria-label="Time"><input data-rm="${r.id}" placeholder="Random push" value="${esc(r.m)}" aria-label="Message"><input type="checkbox" data-ro="${r.id}" ${r.on?'checked':''} aria-label="On"><button class="x" data-del="r" data-id="${r.id}" aria-label="Delete reminder">×</button></div>`).join('');
  $('#uq').value=S.q;
  $('#ns').textContent=('Notification' in window)?(Notification.permission=='granted'?'Browser notifications are on.':'Browser notifications are off. Reminders will show inside the app.'):'This browser has no notifications. Reminders show inside the app.'
}

function toast(m){const e=$('#toast');e.textContent=m;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,7000)}
function left(){const n=new Date();return S.h.filter(h=>!gotk(n.getFullYear(),n.getMonth(),h.id).includes(n.getDate())).length}
function fire(msg){
  const l=left(),body=(msg||quote())+(l?` ${l} habit${l>1?'s':''} left today.`:' Everything is done today.');
  toast(body);try{if('Notification' in window&&Notification.permission=='granted')new Notification('DAILYSLAY',{body})}catch(e){}
}
setInterval(()=>{
  const t=new Date(),mm=t.getHours()*60+t.getMinutes(),day=iso(t);
  S.rm.forEach(r=>{const [a,b]=r.t.split(':'),rt=a*60+ +b;if(r.on&&mm>=rt&&mm-rt<=5&&r.last!=day){r.last=day;save();fire(r.m)}})
},15000);

function dl(){
  const c=calc(),pd=new Date(Y,M-1),h=`<!doctype html><meta charset="utf-8"><title>DAILYSLAY report ${ymk(Y,M)}</title><style>body{font:16px system-ui;max-width:720px;margin:2rem auto;padding:0 1rem}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ccc;padding:.4rem;text-align:left}</style>`+report(c,calc(pd.getFullYear(),pd.getMonth()))+`<p><img src="${$('#sm').toDataURL()}" width="220" alt="Monthly sculpture"> <img src="${$('#sw').toDataURL()}" width="150" alt="Weekly sculpture"></p>`,
  a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=`habit-report-${ymk(Y,M)}.html`;a.click()
}

document.addEventListener('change',e=>{
  const t=e.target,D=t.dataset,m=S.d[ymk(Y,M)]=S.d[ymk(Y,M)]||{},R=id=>S.rm.find(r=>r.id==id);
  if(t.type=='file'){
    const k=t.id=='im'?'m':'w',f=t.files[0];if(!f)return;const r=new FileReader();
    r.onload=()=>{const i=new Image();i.onload=()=>{
      const z=Math.min(1,500/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*z;c.height=i.height*z;
      const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);
      S.st[k].img=c.toDataURL('image/jpeg',.8);IMG[k].src=S.st[k].img;save()};i.src=r.result};
    r.readAsDataURL(f);return
  }
  if(D.c){const a=m[D.c]||[],d=+D.d;m[D.c]=t.checked?[...new Set([...a,d])]:a.filter(x=>x!=d)}
  else if(D.wc){const k=iso(WS),a=S.k[k]||[],id=+D.wc;S.k[k]=t.checked?[...a,id]:a.filter(x=>x!=id)}
  else if(D.rt){R(D.rt).t=t.value;R(D.rt).last=''}
  else if(D.rm)R(D.rm).m=t.value.trim();
  else if(D.ro)R(D.ro).on=+t.checked;
  else if(t.id=='mo'){M=+t.value;jump=1}
  else if(t.id=='yr'){Y=+t.value;jump=1}
  else if(t.id=='gm')S.gm=Math.min(100,Math.max(10,+t.value||80));
  else if(t.id=='gw')S.gw=Math.min(100,Math.max(10,+t.value||80));
  else if(t.id=='tm'||t.id=='tw'){const k=t.id=='tm'?'m':'w';S.st[k].txt=t.value.trim().slice(0,12)||'YOU';S.st[k].img='';delete SRC[k]}
  else if(t.id=='uq')S.q=t.value;
  save();render();
  if(D.c&&t.checked&&calc().t==100&&isCur())toast('Every habit done today. Past you never stood a chance.')
});
document.addEventListener('click',e=>{
  const t=e.target,D=t.dataset;
  if(D.del){if(!confirm('Delete this?'))return;const L={h:'h',w:'w',r:'rm'}[D.del];S[L]=S[L].filter(x=>x.id!=D.id)}
  else if(t.id=='pw'||t.id=='nw')WS=new Date(WS.getFullYear(),WS.getMonth(),WS.getDate()+(t.id=='pw'?-7:7));
  else if(t.id=='ar')S.rm.push({id:S.id++,t:'12:00',m:'',on:1,last:''});
  else if(t.id=='nq'){$('#qt').textContent=quote();return}
  else if(t.id=='tn'){fire(S.rm[0]&&S.rm[0].m);return}
  else if(t.id=='en'){if('Notification' in window)Notification.requestPermission().then(render);else toast('This browser cannot show notifications.');return}
  else if(t.id=='dl'){dl();return}
  else return;
  save();render()
});
document.addEventListener('focusout',e=>{
  const t=e.target,D=t.dataset;if(!D.e)return;
  const n=t.textContent.trim(),h=S[D.e].find(x=>x.id==D.id);
  if(h&&n)h.n=n;else if(h)t.textContent=h.n;
  save()
});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.e){e.preventDefault();e.target.blur()}});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,i=f.firstElementChild,n=i.value.trim();
  if(n){S[f.dataset.add].push({id:S.id++,n});i.value='';save();render()}
});
['m','w'].forEach(k=>{const cv=$(ST[k].cv);
  cv.addEventListener('pointerdown',e=>{drag=k;cv.setPointerCapture(e.pointerId);strike(k,e)});
  cv.addEventListener('pointermove',e=>{if(drag==k)strike(k,e)});
  ['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>{if(drag){drag=0;save()}}))
});

$('#mo').innerHTML=[...Array(12).keys()].map(i=>`<option value="${i}">${new Date(2000,i).toLocaleDateString(undefined,{month:'long'})}</option>`).join('');
$('#yr').innerHTML=Array.from({length:8},(_,i)=>`<option>${N.getFullYear()-5+i}</option>`).join('');
$('#qt').textContent=quote();
render();
