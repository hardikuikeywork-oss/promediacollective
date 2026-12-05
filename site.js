document.documentElement.classList.add('js');
const mb=document.querySelector('.menu-btn'),ln=document.querySelector('.links');
if(mb)mb.addEventListener('click',()=>{const o=ln.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
const tabs=document.querySelectorAll('.tab'),panels=document.querySelectorAll('.panel');
panels.forEach((p,i)=>p.hidden=i>0);
tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(x=>x.setAttribute('aria-selected',x===b));panels.forEach(p=>p.hidden=p.id!==b.dataset.t)}));
document.querySelectorAll('[data-count]').forEach(el=>{const end=+el.dataset.count,suf=el.dataset.suffix||'';let t0=null;const step=t=>{t0=t0||t;const p=Math.min((t-t0)/1200,1);el.textContent=Math.round(end*p).toLocaleString('en-IN')+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
