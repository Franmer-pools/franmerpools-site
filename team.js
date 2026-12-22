(()=>{const s=document.getElementById('team');if(!s)return;
const tabs=[...s.querySelectorAll('[role=tab]')],panels=[...s.querySelectorAll('[data-panel]')],tip=s.querySelector('.team-tip');let open=-1;
function pick(i){tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k==i);t.tabIndex=k==i?0:-1});panels.forEach((p,k)=>{p.hidden=k!=i;if(k==i)p.querySelector('.team-vp').scrollLeft=0})}
tabs.forEach((t,i)=>t.addEventListener('click',()=>{pick(i);hide()}));
function hide(){tip.hidden=true;open=-1;s.querySelectorAll('.team-info').forEach(b=>b.setAttribute('aria-expanded','false'))}
s.querySelectorAll('.team-info').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const i=+b.dataset.info;if(open==i){hide();return}const p=panels[i];tip.innerHTML='<strong></strong><span></span>';tip.firstChild.textContent=tabs[i].textContent.trim();tip.lastChild.textContent=p.querySelector('.team-sum p').textContent;tip.hidden=false;open=i;b.setAttribute('aria-expanded','true')}));
document.addEventListener('click',e=>{if(open>-1&&!tip.contains(e.target))hide()});
s.querySelectorAll('.team-vp').forEach(v=>{let x0=0,l0=0,down=false,moved=false;
v.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse')return;down=true;moved=false;x0=e.clientX;l0=v.scrollLeft});
window.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-x0;if(Math.abs(dx)>4){moved=true;v.classList.add('drag')}v.scrollLeft=l0-dx});
window.addEventListener('pointerup',()=>{down=false;v.classList.remove('drag')})});
})();
