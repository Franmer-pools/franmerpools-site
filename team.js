(()=>{const s=document.getElementById('team');if(!s)return;
const tabs=[...s.querySelectorAll('[role=tab]')],sums=[...s.querySelectorAll('[data-sum]')],grid=s.querySelector('.team-grid'),cards=[...grid.children],tip=s.querySelector('.team-tip');let open=-1;
function pick(i){tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k==i);t.tabIndex=k==i?0:-1});sums.forEach((p,k)=>{p.hidden=k!=i});cards.forEach(c=>{c.hidden=i>0&&+c.dataset.dept!=i});grid.classList.toggle('is-all',i==0);grid.setAttribute('aria-label','Сотрудники: '+tabs[i].textContent.trim())}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>{pick(i);hide()});
t.addEventListener('keydown',e=>{const d=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;if(!d)return;const n=(i+d+tabs.length)%tabs.length;pick(n);hide();tabs[n].focus()})});
function hide(){tip.hidden=true;open=-1;s.querySelectorAll('.team-info').forEach(b=>b.setAttribute('aria-expanded','false'))}
s.querySelectorAll('.team-info').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const i=+b.dataset.info;if(open==i){hide();return}hide();tip.innerHTML='<strong></strong><span></span>';tip.firstChild.textContent=tabs[i].textContent.trim();tip.lastChild.textContent=sums[i].querySelector('p').textContent;tip.hidden=false;open=i;b.setAttribute('aria-expanded','true')}));
document.addEventListener('click',e=>{if(open>-1&&!tip.contains(e.target))hide()});
})();
