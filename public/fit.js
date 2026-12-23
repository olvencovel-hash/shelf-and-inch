{
const $=i=>document.getElementById(i), ids=['cw','ch','cd','ow','oh','od'];
const num=s=>{s=String(s).trim().replace(/["”]|in(ches)?$/g,'').trim();
  let m=s.match(/^(?:(\d+)[ -]+)?(\d+)\/(\d+)$/); if(m) return +m[3]?(+(m[1]||0))+m[2]/m[3]:NaN;
  return /^\d*\.?\d+$|^\d+\.$/.test(s)?parseFloat(s):NaN};
// starting margins in inches, total across each direction
const M={still:{w:.25,h:.25,d:.25},slide:{w:.5,h:.5,d:.25},spin:{w:.5,h:.5,d:.5}};
const f=n=>{const q=Math.round(Math.abs(n)*8),w=Math.floor(q/8),r=q%8,F=['','1/8','1/4','3/8','1/2','5/8','3/4','7/8'][r];return (w||!r?w:'')+(w&&r?' ':'')+F+'"'};
function check(){
  const k=$('kind').value, spin=k==='spin';
  $('odw').hidden=spin; $('owl').textContent=spin?'Diameter':'Width';
  const v={}; let bad=0;
  for(const i of ids){ v[i]=num($(i).value); if(spin&&i==='od')v.od=v.ow; const e=!(v[i]>0); $(i).setAttribute('aria-invalid',e); bad+=e }
  if(bad){$('verdict').textContent='Enter every size';$('why').textContent='Use inches, such as 14.5 or 14 1/2.';$('out').dataset.s='';return}
  const m=M[k], r=[['width','w'],['height','h'],['depth','d']].map(([n,x])=>({n,gap:v['c'+x]-v['o'+x],need:m[x]}));
  const no=r.filter(x=>x.gap<0), tight=r.filter(x=>x.gap>=0&&x.gap<x.need-1e-9);
  const s=no.length?'no':tight.length?'tight':'yes';
  $('out').dataset.s=s; $('verdict').textContent={no:"It won't fit",tight:'Too tight to trust',yes:'It should fit'}[s];
  $('why').textContent=no.length?no.map(x=>`Too big in ${x.n} by ${f(x.gap)}.`).join(' ')
   :tight.length?tight.map(x=>`Only ${f(x.gap)} spare in ${x.n}. We'd want ${f(x.need)}.`).join(' ')
   :`Spare room: ${r.map(x=>`${f(x.gap)} in ${x.n}`).join(', ')}.`;
  const S=Math.min(300/Math.max(v.cw,v.ow),210/Math.max(v.ch,v.oh)), base=262,cx=200;
  const set=(e,o)=>{for(const a in o)$(e).setAttribute(a,o[a])};
  set('open',{x:cx-v.cw*S/2,y:base-v.ch*S,width:v.cw*S,height:v.ch*S});
  set('org',{x:cx-v.ow*S/2,y:base-v.oh*S,width:v.ow*S,height:v.oh*S});
  set('lip',{x:cx-v.ow*S/2,y:base-v.oh*S,width:v.ow*S,height:Math.min(14,v.oh*S/3)});
}
for(const i of [...ids,'kind'])$(i).addEventListener('input',check);
check();
}
