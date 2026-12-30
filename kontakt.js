{const $=i=>document.getElementById(i);
// Kalender: Montag, Dienstag, Donnerstag, Freitag wie bei Cal.com eingestellt
const heute=new Date(),M='Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split(' '),z=n=>String(n).padStart(2,'0');
const frei=d=>d>heute&&[1,2,4,5].includes(d.getDay())&&!['24.12','25.12','26.12','31.12','1.1'].includes(d.getDate()+'.'+(d.getMonth()+1));
const tage=(j,m)=>Array.from({length:new Date(j,m+1,0).getDate()},(_,i)=>new Date(j,m,i+1));
let v=0;const monat=n=>new Date(heute.getFullYear(),heute.getMonth()+n,1);
const kal=()=>{const e=monat(v),j=e.getFullYear(),m=e.getMonth();$('mon').textContent=M[m]+' '+j;$('vor').disabled=v<1;$('nach').disabled=v>5;
$('tage').innerHTML=['Mo','Di','Mi','Do','Fr','Sa','So'].map(t=>`<span class="wt">${t}</span>`).join('')+'<span></span>'.repeat((e.getDay()+6)%7)+tage(j,m).map(d=>frei(d)?`<a href="https://cal.com/jhamberger/30min?month=${j}-${z(m+1)}&date=${j}-${z(m+1)}-${z(d.getDate())}" target="_blank" rel="noopener" aria-label="${d.getDate()}. ${M[m]} ${j}, Kalender öffnen">${d.getDate()}</a>`:`<span class="zu">${d.getDate()}</span>`).join('')};
if(tage(heute.getFullYear(),heute.getMonth()).filter(frei).length<4)v=1;
$('vor').addEventListener('click',()=>{v--;kal()});$('nach').addEventListener('click',()=>{v++;kal()});kal();
$('form').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,d=new FormData(f),k=f.querySelector('.btn'),m=$('meld');if(d.get('_honey'))return;
k.disabled=true;m.textContent='Wird gesendet …';
try{const a=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:'4590f157-fdea-4634-a6fe-6a18ee47be60',subject:'Webanfrage von '+d.get('name'),from_name:'Website Dr. Jürgen Hamberger',replyto:d.get('email'),Name:d.get('name'),'E-Mail':d.get('email'),Nachricht:d.get('message')})}),o=await a.json().catch(()=>({}));
if(!a.ok||o.success!==true)throw 0;f.reset();m.textContent='Vielen Dank, Ihre Nachricht ist angekommen. Ich melde mich persönlich bei Ihnen.'}
catch{m.textContent='Das hat leider nicht geklappt. Schreiben Sie mir bitte direkt an kontakt@hamberger-forschungundstrategie.de.'}finally{k.disabled=false}});
}