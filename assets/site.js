(()=>{const $=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
if('IntersectionObserver' in window){const o=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{rootMargin:'0px 0px -6% 0px'});$('.reveal').forEach(x=>o.observe(x))}else $('.reveal').forEach(x=>x.classList.add('in'));
const lb=document.getElementById('lb'),c=lb.querySelector('.lbc'),cap=lb.querySelector('p');
$('.shot').forEach(b=>b.addEventListener('click',()=>{const i=new Image();i.src=b.dataset.full;i.alt=b.dataset.cap;c.replaceChildren(i);c.classList.toggle('t',b.classList.contains('tall'));c.scrollTop=0;cap.textContent=b.dataset.cap;lb.showModal()}));
lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('.x'))lb.close()});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,on=b=>{const v=b.querySelector('video');v.play().then(()=>b.classList.add('on')).catch(()=>{})},off=b=>{b.querySelector('video').pause();b.classList.remove('on')};
if(calm)$('.fl video').forEach(v=>{v.removeAttribute('autoplay');v.pause()});
if('IntersectionObserver' in window&&!calm){const o=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting?on(x.target):(x.target.querySelector('video').muted=true,off(x.target))),{threshold:.6});$('.vb').forEach(b=>o.observe(b))}
$('.vb').forEach(b=>b.addEventListener('click',()=>{const v=b.querySelector('video');if(v.paused){v.muted=false;on(b)}else if(v.muted){$('.vb video').forEach(o=>o.muted=true);v.muted=false;v.currentTime=0}else{off(b)}}));
const f=document.getElementById('hire'),m=f.querySelector('.fm'),btn=f.querySelector('button');
f.addEventListener('submit',async e=>{e.preventDefault();if(!f.reportValidity())return;const d=Object.fromEntries(new FormData(f));if(d._honey)return;
btn.disabled=true;btn.textContent='Sending';m.textContent='';
try{const r=await fetch('https://formsubmit.co/ajax/rubinfawad@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,_subject:`Portfolio message from ${d.name} (${d.portfolio})`,_template:'table',_captcha:'false',_replyto:d.email})});const j=await r.json();if(!r.ok||String(j.success)!=='true')throw 0;f.reset();m.textContent='Thank you. Your message was sent, and Rubin will reply by email.'}
catch{const t=encodeURIComponent(`Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company||'-'}\n\n${d.message}`);m.innerHTML=`The form could not send. <a href="mailto:rubinfawad@gmail.com?subject=Portfolio%20message&body=${t}">Send it by email</a> or <a href="https://wa.me/639208201563?text=${t}" target="_blank" rel="noopener">by WhatsApp</a>. Your text is already filled in.`}
btn.disabled=false;btn.textContent='Send message'});
})();
