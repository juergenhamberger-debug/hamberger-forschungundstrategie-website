{
/* Drehbarer Raum aus Repertory Grid. Beispielinhalte, keine Studiendaten.
   m = Maßstäbe [Pol, Gegenpol, Richtung], e = Verglichenes [Name, Ort, Art], Art: 'ihr' | 'wu' | ''; c = Cluster [Name, Mitglieder (Elemente und Konstrukte)] */
const RAUM={
arbeit:{m:[['Mir steht die Welt offen','Ich weiß, wo ich hingehöre',[1,0,0]],['Der Chef kennt mich','Alles geht nach Vorschrift',[0,1,0]],['In Ruhe planen können','Sich beweisen müssen',[0,0,1]],['Ideen zählen','Erfahrung zählt',[1,1,-1]],['Man lacht zusammen','Man bleibt beim Sie',[-1,1,1]],['Abends abschalten können','Für die Sache brennen',[1,-1,1]]],
e:[['Ihr Unternehmen',[-.42,.32,.27],'ihr'],['Wunsch-Arbeitgeber',[.5,.46,.42],'wu'],['Familienbetrieb',[-.3,.6,0],''],['Konzern',[.6,-.3,-.4],''],['Behörde',[-.35,-.5,.45],'']],c:[['Nähe',['Ihr Unternehmen','Familienbetrieb','Der Chef kennt mich','Man lacht zusammen']],['Karriere',['Konzern','Mir steht die Welt offen','Man bleibt beim Sie']],['Ordnung',['Behörde','Erfahrung zählt','Alles geht nach Vorschrift']]]},
marke:{m:[['Kannte schon meine Oma','Will jung wirken',[1,0,0]],['Kaufe ich, ohne nachzudenken','Gönne ich mir',[0,1,0]],['Sagt, wie es ist','Zeigt schöne Bilder',[0,0,1]],['Kommt bei uns auf den Tisch','Ist etwas für Gäste',[1,1,-1]],['Ich weiß, was drin ist','Macht mich neugierig',[-1,1,1]],['Hebe ich mir auf','Ist gleich weg',[1,-1,1]]],
e:[['Ihre Marke',[.5,.3,-.4],'ihr'],['Wunschmarke',[.35,.42,.55],'wu'],['Wettbewerber A',[-.42,-.5,.2],''],['Wettbewerber B',[.48,-.15,-.5],''],['Handelsmarke',[-.4,.6,.25],'']],c:[['Gewohnheit',['Ihre Marke','Wettbewerber B','Kannte schon meine Oma','Kommt bei uns auf den Tisch']],['Vernunft',['Handelsmarke','Ich weiß, was drin ist','Kaufe ich, ohne nachzudenken']],['Genuss',['Wettbewerber A','Gönne ich mir','Ist etwas für Gäste']]]}};
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.raum').forEach(box=>{
  const cv=box.querySelector('canvas'),kn=box.querySelector('.dreh'),cb=box.querySelector('.clu'),ct=box.querySelector('.cltext'),x=cv.getContext('2d'),D=RAUM[box.dataset.r];
  const einh=v=>{const l=Math.hypot(...v);return v.map(a=>a/l)};
  const pole=D.m.flatMap(([a,b,d])=>{d=einh(d);return[{t:a,p:d},{t:b,p:d.map(v=>-v)}]});
  const cl=D.c.map(([n,m])=>{const l=m.map(t=>(pole.find(q=>q.t===t)||{p:D.e.find(e=>e[0]===t)[1]}).p),g=l.map(p=>Math.hypot(...p)>.95?.45:1),u=g.reduce((a,b)=>a+b);return{n,m,l,p:[0,1,2].map(i=>l.reduce((a,p,k)=>a+p[i]*g[k],0)/u)}});
  let zeigC=false,W=0,H=0,R=0,dreh=box.dataset.r==='marke'?-.5:.55,kipp=.3,laeuft=!ruhig,da=false,vor=0,zieh=null,bild=0;
  const wo=p=>{const c=Math.cos(dreh),s=Math.sin(dreh),a=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c,ck=Math.cos(kipp),sk=Math.sin(kipp),y=p[1]*ck-z*sk,t=p[1]*sk+z*ck,f=3.4/(3.4-t);return{x:W/2+a*R*f,y:H/2-y*R*f,z:t,f}};
  const kreis=(a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7)};
  const linien=[];for(let g=-60;g<=60;g+=30){const a=g*Math.PI/180;linien.push(t=>[Math.cos(a)*Math.cos(t),Math.sin(a),Math.cos(a)*Math.sin(t)])}
  for(let g=0;g<180;g+=30){const a=g*Math.PI/180;linien.push(t=>[Math.cos(t)*Math.cos(a),Math.sin(t),Math.cos(t)*Math.sin(a)])}
  function male(){
    if(!W)return;const css=getComputedStyle(document.documentElement),k=css.getPropertyValue('--k').trim(),o=getComputedStyle(box).getPropertyValue('--blase').trim()||css.getPropertyValue('--o').trim(),eng=W<480;
    x.clearRect(0,0,W,H);
    x.globalAlpha=1;x.fillStyle='#fff';kreis(W/2,H/2,R*1.046);x.fill();
    const cw=zeigC?cl.map(c=>({...c,w:wo(c.p)})).sort((a,b)=>a.w.z-b.w.z):[];
    for(const c of cw){x.fillStyle=o;x.globalAlpha=.2+.1*c.w.z;kreis(c.w.x,c.w.y,.34*R*c.w.f);x.fill();
      x.strokeStyle=o;x.lineWidth=2.5;x.globalAlpha=.55+.3*c.w.z;for(const p of c.l){const q=wo(p);x.beginPath();x.moveTo(c.w.x,c.w.y);x.lineTo(q.x,q.y);x.stroke()}}
    x.strokeStyle=k;for(const l of linien){let v=wo(l(0));for(let i=1;i<=60;i++){const n=wo(l(i/60*Math.PI*2));x.globalAlpha=.07+.12*(v.z+n.z+2)/2;x.lineWidth=1;x.beginPath();x.moveTo(v.x,v.y);x.lineTo(n.x,n.y);x.stroke();v=n}}
    x.globalAlpha=.55;x.lineWidth=1.5;kreis(W/2,H/2,R*1.046);x.stroke();
    const l=[...pole.map(q=>({...q,pol:1,w:wo(q.p)})),...D.e.map(([t,p,a])=>({t,a,w:wo(p)}))].sort((a,b)=>a.w.z-b.w.z);
    /* Schrift: wer vorn liegt, bekommt seinen Platz zuerst, Überschneidungen werden nicht beschriftet */
    const belegt=[],frei=r=>{if(belegt.some(b=>r[0]<b[2]&&r[2]>b[0]&&r[1]<b[3]&&r[3]>b[1]))return false;belegt.push(r);return true};
    const punkt=q=>{const{w,a}=q,r=(a==='ihr'?9.5:7)*w.f*(eng?.85:1);
      if(q.pol){x.globalAlpha=Math.max(.15,Math.min(1,.5+w.z));x.fillStyle=k;kreis(w.x,w.y,2.6*w.f);x.fill();return}
      x.globalAlpha=1;kreis(w.x,w.y,r);x.fillStyle=k;x.fill()};
    l.forEach(punkt);
    for(const q of l)if(!q.pol)belegt.push([q.w.x-9,q.w.y-9,q.w.x+9,q.w.y+9]);
    const rang=q=>q.a==='ihr'||q.a==='wu'?3:q.pol?q.w.z:2;
    const pillen=()=>{
    for(const c of [...cw].reverse()){const g=eng?15:18;x.font=`750 ${g}px Archivo,Arial,sans-serif`;const b=x.measureText(c.n).width+18,h=g+10;
      for(const dy of [0,-h,h,-1.8*h,1.8*h]){const y=c.w.y+dy,a=c.w.x-b/2;if(!frei([a,y-h/2,a+b,y+h/2]))continue;x.globalAlpha=1;x.fillStyle=k;x.beginPath();x.roundRect(a,y-h/2,b,h,h/2);x.fill();x.fillStyle='#fff';x.textBaseline='middle';x.fillText(c.n,a+9,y+1);break}}
    };let gemalt=false;
    for(const q of [...l].sort((a,b)=>rang(b)-rang(a))){if(q.pol&&!gemalt){gemalt=true;pillen()}
      const{w}=q,txt=q.pol?'„'+q.t+'“':q.t,gr=eng?13:15;if(q.pol&&w.z<-.12)continue;
      x.font=`${q.pol?550:700} ${gr}px Archivo,Arial,sans-serif`;const b=x.measureText(txt).width;
      const ab=q.pol?8:14,rechts=[w.x+ab,w.x-ab-b],links=[w.x-ab-b,w.x+ab],mitte=w.x-b/2,wahl=[];
      for(const a of (w.x>W/2)===!!q.pol?rechts:links)wahl.push([a,w.y]);wahl.push([mitte,w.y-20],[mitte,w.y+20]);if(!q.pol)wahl.push([rechts[0],w.y-16],[rechts[0],w.y+16],[links[0],w.y-16],[links[0],w.y+16],[mitte,w.y-36],[mitte,w.y+36]);
      for(let [a,y] of wahl){if(a<2||a+b>W-2){if(!q.pol&&!q.a||y===w.y)continue;a=Math.max(2,Math.min(W-b-2,a))}
        if(y<gr||y>H-gr||!frei([a-3,y-gr*.65,a+b+3,y+gr*.65]))continue;
        x.globalAlpha=q.pol?Math.min(1,.0+(w.z+.12)*4):1;x.textBaseline='middle';x.lineJoin='round';x.lineWidth=4;x.strokeStyle='#ffffffcc';x.strokeText(txt,a,y);x.fillStyle=k;x.fillText(txt,a,y);break}}
    x.globalAlpha=1}
  const los=t=>{bild=0;if(!da||!laeuft||zieh||document.hidden)return;dreh+=Math.min(50,t-(vor||t))*.00012;vor=t;male();bild=requestAnimationFrame(los)};
  const an=()=>{vor=0;if(!bild)bild=requestAnimationFrame(los)};
  const beschr=()=>{kn.textContent=laeuft?'Anhalten':'Drehen'};
  cb.onclick=()=>{zeigC=!zeigC;cb.setAttribute('aria-pressed',zeigC);cb.textContent=zeigC?'Cluster ausblenden':'Cluster zeigen';ct.hidden=!zeigC;male()};
  kn.onclick=()=>{laeuft=!laeuft;beschr();an()};beschr();
  cv.onpointerdown=e=>{zieh=[e.clientX,e.clientY,dreh,kipp];cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!zieh)return;dreh=zieh[2]+(e.clientX-zieh[0])/R*.9;kipp=Math.max(-.9,Math.min(.9,zieh[3]+(e.clientY-zieh[1])/R*.9));male()};
  cv.onpointerup=cv.onpointercancel=()=>{zieh=null;an()};
  cv.onkeydown=e=>{const s={ArrowLeft:-.15,ArrowRight:.15}[e.key];if(s){e.preventDefault();dreh+=s;male()}};
  const mass=new ResizeObserver(()=>{W=cv.clientWidth;H=cv.clientHeight;const d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);R=Math.min(H*.4,W*(W<480?.42:.34));male()});mass.observe(cv);
  const seh=new IntersectionObserver(e=>{da=e[0].isIntersecting;an()});seh.observe(cv);
  document.addEventListener('visibilitychange',an);document.addEventListener('click',()=>setTimeout(male));document.fonts&&document.fonts.ready.then(male);
});
}