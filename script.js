// mobile menu
const menuBtn=document.getElementById('menuBtn');
const mobileMenu=document.getElementById('mobileMenu');
if(menuBtn){menuBtn.onclick=()=>mobileMenu.classList.toggle('open');
mobileMenu.querySelectorAll('a').forEach(a=>a.onclick=()=>mobileMenu.classList.remove('open'));}

// animated counters
const counters=document.querySelectorAll('[data-count]');
const io=new IntersectionObserver(es=>{
es.forEach(e=>{
if(!e.isIntersecting) return;
const el=e.target; io.unobserve(el);
const target=parseFloat(el.dataset.count);
const dec=parseInt(el.dataset.decimal||0);
const t0=performance.now(), dur=1400;
function tick(t){const p=Math.min(1,(t-t0)/dur);
const v=target*(1-Math.pow(1-p,3));
el.textContent=v.toFixed(dec);
if(p<1) requestAnimationFrame(tick);}
requestAnimationFrame(tick);
});
},{threshold:.5});
counters.forEach(c=>io.observe(c));

// filters
document.querySelectorAll('.filter').forEach(btn=>{
btn.onclick=()=>{
document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
const f=btn.dataset.f;
document.querySelectorAll('#stories .story').forEach(card=>{
card.style.display=(f==='all'||card.dataset.tag===f)?'':'none';
});
};
});

// form -> opens email to sam2mwaura@gmail.com + WhatsApp follow-up
document.getElementById('contactForm').addEventListener('submit',e=>{
e.preventDefault();
const name=document.getElementById('name').value||'there';
const email=document.getElementById('email').value||'';
const help=document.getElementById('help')?document.getElementById('help').value:'';
const msg=e.target.querySelector('textarea')?e.target.querySelector('textarea').value:'';
const subject=encodeURIComponent(`Free Essay Review — ${name} (${help})`);
const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\nNeed: ${help}\n\nMessage:\n${msg}`);
window.location.href=`mailto:sam2mwaura@gmail.com?subject=${subject}&body=${body}`;
document.getElementById('formMsg').innerHTML=`Thanks ${name}! ✓ Opening your email to send to <b>sam2mwaura@gmail.com</b>… Prefer WhatsApp? <a href="https://wa.me/254743137206?text=${encodeURIComponent('Hi! I just sent my free review request. Name: '+name)} " target="_blank" style="color:#fff;text-decoration:underline">Chat here →</a>`;
e.target.querySelector('button').textContent='Request received ✓';
});

function downloadTracker(){
const csv=`Scholarship,Amount,Deadline,Link\nGates Scholarship,Full cost,2026-09-15,gatesfoundation.org\nCoca-Cola Scholars,$20000,2026-10-31,coca-colascholars.org\nDell Scholars,$20000,2026-12-01,dellscholars.org\nJack Kent Cooke,$55000,2026-11-14,jkcf.org\nBold.org Monthly,$1000-25000,Monthly,bold.org\n`;
const blob=new Blob([csv],{type:'text/csv'});
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='scholarship-tracker-2026.csv';a.click();
}
