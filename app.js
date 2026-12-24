const translations=[...document.querySelectorAll('.tr')];
translations.forEach(n=>n.dataset.ar=n.innerHTML);
const html=document.documentElement, langBtn=document.querySelector('#lang'), themeBtn=document.querySelector('#theme'), menu=document.querySelector('#menu'), nav=document.querySelector('#navlinks'), dialog=document.querySelector('#detail');
let english=false, currentDetail=null;
const get=(k)=>{try{return localStorage.getItem(k)}catch{return null}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
function setLang(en){english=en;html.lang=en?'en':'ar';html.dir=en?'ltr':'rtl';translations.forEach(n=>n.innerHTML=en?n.dataset.en:n.dataset.ar);langBtn.textContent=en?'عربي':'EN';langBtn.setAttribute('aria-label',en?'Switch to Arabic':'التبديل إلى الإنجليزية');themeBtn.setAttribute('aria-label',en?'Toggle theme':'تغيير المظهر');menu.setAttribute('aria-label',en?'Toggle navigation':'فتح وإغلاق القائمة');document.querySelector('#close').setAttribute('aria-label',en?'Close':'إغلاق');document.title=en?'Nawaf Almarwaee | Portfolio':'نواف المروعي | Portfolio';save('lang',en?'en':'ar');if(currentDetail)showDetail(currentDetail,false)}
function setTheme(light){document.body.classList.toggle('light',light);themeBtn.textContent=light?'☾':'☀';themeBtn.setAttribute('aria-pressed',String(light));document.querySelector('meta[name=theme-color]').content=light?'#f4f8fc':'#0d192b';save('portfolio-theme-v5',light?'light':'dark')}
langBtn.addEventListener('click',()=>setLang(!english));themeBtn.addEventListener('click',()=>setTheme(!document.body.classList.contains('light')));setLang(get('lang')==='en');setTheme(get('portfolio-theme-v5')!=='dark');
function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
const details={rasd:{name:'RASD',ar:['منصة جيومكانية','مشروع رقمي يهتم بجمع وعرض المعلومات المكانية المرتبطة بالطقس والأمطار.','عرض طبقات البيانات المكانية','استكشاف بيانات الطقس والأمطار','واجهة موحدة تساعد في الوصول إلى المعلومات'],en:['Geospatial platform','A digital project focused on presenting spatial information related to weather and rainfall.','Spatial data layers','Exploring weather and rainfall information','Unified interface for accessing information'],url:'https://nawaf-almarwaee.github.io/RASD/'},aquora:{name:'AQUORA',ar:['فكرة مشروع بيئي','تصور لمشروع يهتم بأحواض مخلفات التعدين ويربط المعرفة الجيولوجية بالاهتمام البيئي.','التعرف على طبيعة أحواض مخلفات التعدين','استكشاف دور البيانات المكانية في فهم المواقع','ربط علوم الأرض بالابتكار البيئي'],en:['Environmental project concept','A project concept concerning mining tailings ponds, connecting geological knowledge with environmental interests.','Understanding mining tailings ponds','Exploring spatial information for site understanding','Connecting earth sciences with environmental innovation']},space:{name:'SPACEMIND',ar:['فكرة محاكاة تعليمية','تصور لتجربة تفاعلية تضع المستخدم في سيناريوهات طوارئ فضائية، وتدربه على التفكير واتخاذ القرار تحت الضغط.','سيناريوهات تعليمية مختلفة','خيارات ونتائج مرتبطة بالقرارات','تشجيع التفكير النقدي والتعلم من التجربة'],en:['Educational simulation concept','An interactive concept that places users in space emergency scenarios to practice decision-making under pressure.','Different educational scenarios','Choices and decision-linked outcomes','Encouraging critical thinking through experience']}};
function showDetail(id,open=true){const d=details[id];if(!d)return;currentDetail=id;const t=d[english?'en':'ar'];const box=document.querySelector('#detail-content');box.replaceChildren();let s=document.createElement('p');s.className='overline';s.textContent=t[0];let h=document.createElement('h2');h.className='dialog-heading';h.id='dialog-title';h.textContent=d.name;let p=document.createElement('p');p.className='dialog-body';p.textContent=t[1];let ul=document.createElement('ul');ul.className='dialog-body';t.slice(2).forEach(x=>{let li=document.createElement('li');li.textContent=x;ul.append(li)});box.append(s,h,p,ul);dialog.setAttribute('aria-labelledby','dialog-title');if(d.url){let a=document.createElement('a');a.href=d.url;a.className='btn primary';a.target='_blank';a.rel='noopener noreferrer';a.textContent=english?'Visit project':'زيارة المشروع';box.append(a)}if(open&&!dialog.open)dialog.showModal()}
document.querySelectorAll('[data-detail]').forEach(b=>b.addEventListener('click',()=>showDetail(b.dataset.detail)));document.querySelector('#close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>currentDetail=null);
function makeCanvas(id,draw){const canvas=document.querySelector('#'+id);if(!canvas)return;const f=()=>{const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;const ratio=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*ratio);canvas.height=Math.round(r.height*ratio);const c=canvas.getContext('2d');c.scale(ratio,ratio);draw(c,r.width,r.height)};new ResizeObserver(f).observe(canvas);f()}
function grid(c,w,h){c.strokeStyle='#7ba8dd20';c.lineWidth=.6;for(let x=0;x<w;x+=28){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=28){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}}
function terrain(c,w,h,mini=false){let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#102d51');g.addColorStop(.48,'#173050');g.addColorStop(1,'#101e36');c.fillStyle=g;c.fillRect(0,0,w,h);grid(c,w,h);for(let j=0;j<25;j++){c.beginPath();const cx=w*.67,cy=h*.42;let r=15+j*14;for(let i=0;i<=360;i+=3){const a=i*Math.PI/180;const wave=1+.14*Math.sin(3*a+j*.09)+.10*Math.cos(5*a-j*.12)+.06*Math.sin(7*a);const x=cx+r*wave*Math.cos(a)*1.35;const y=cy+r*wave*Math.sin(a)*.84;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.strokeStyle=j%5===0?'#8bb7f080':'#8bb7f036';c.lineWidth=j%5===0?1.2:.6;c.stroke()}c.beginPath();c.moveTo(0,h*.76);for(let x=0;x<=w;x+=5)c.lineTo(x,h*.69+Math.sin(x/w*8)*h*.09+Math.cos(x/w*19)*h*.025);c.strokeStyle='#86bfff66';c.lineWidth=2;c.stroke();if(mini){for(let k=0;k<4;k++){c.beginPath();c.ellipse(w*(.45+k*.12),h*(.35+k*.12),30+k*7,18+k*5,.7,0,Math.PI*2);c.fillStyle=['#8bc5ff24','#4d98e533','#95b4f030','#63abff33'][k];c.fill()}}}
makeCanvas('terrain',terrain);makeCanvas('rasd-map',(c,w,h)=>terrain(c,w,h,true));makeCanvas('pond',(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#143729');g.addColorStop(1,'#3f5640');c.fillStyle=g;c.fillRect(0,0,w,h);grid(c,w,h);const cx=w*.62,cy=h*.62;['#967450','#b69a63','#597951','#387b80','#2e939a','#58adad'].forEach((color,i)=>{c.fillStyle=color;c.beginPath();for(let j=0;j<=360;j+=4){let a=j*Math.PI/180;let r=1+.12*Math.sin(3*a+.4)+.07*Math.cos(6*a);let x=cx+(w*.38-i*w*.035)*r*Math.cos(a);let y=cy+(h*.37-i*h*.028)*r*Math.sin(a);j?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.fill()});for(let i=1;i<4;i++){c.strokeStyle='#d4e8ff80';c.beginPath();c.arc(cx,cy,10+i*13,0,2*Math.PI);c.stroke()}c.fillStyle='#e0f0ff';c.beginPath();c.arc(cx,cy,7,0,2*Math.PI);c.fill()});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('[data-category]').forEach(card=>card.hidden=filter!=='all'&&card.dataset.category!==filter)}));
document.querySelectorAll('[data-cert-filter]').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.certFilter;let count=0;document.querySelectorAll('[data-cert-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('[data-cert-category]').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.certCategory!==filter;if(!card.hidden)count++});document.querySelector('#cert-count').textContent=String(count)}));
const translatedImgs=[...document.querySelectorAll('img[data-alt-en]')];
translatedImgs.forEach(i=>i.dataset.altAr=i.alt);
function translateImages(){translatedImgs.forEach(i=>i.alt=english?i.dataset.altEn:i.dataset.altAr)}
langBtn.addEventListener('click',translateImages);translateImages();


// Page-based navigation with deep links and browser history.
(() => {
  const pages=[...document.querySelectorAll('.page-view')];
  const links=[...document.querySelectorAll('#navlinks [data-route]')];
  const getTarget=()=>{const raw=decodeURIComponent(location.hash.slice(1)||'home');return document.getElementById(raw)};
  function showRoute(){
    const target=getTarget();
    const page=target?.closest('.page-view') || pages[0];
    const route=page.dataset.page;
    pages.forEach(p=>p.hidden=p!==page);
    links.forEach(a=>{if(a.dataset.route===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    closeNav();
    requestAnimationFrame(()=>{
      if(target && target.id!==route && target!==document.querySelector('#main'))target.scrollIntoView({block:'start',behavior:'instant'});
      else window.scrollTo({top:0,behavior:'instant'});
    });
  }
  window.addEventListener('hashchange',showRoute);
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)showRoute()}));
  showRoute();
  makeCanvas('home-rasd',(c,w,h)=>terrain(c,w,h,true));
  const viewer=document.querySelector('#photo-viewer'), big=viewer.querySelector('img'), caption=viewer.querySelector('p');
  document.querySelectorAll('.project-event img,.activity-cover img,.photo-grid img,.project-photo').forEach(img=>{
    const button=document.createElement('button');
    button.type='button';button.className='image-open';button.setAttribute('aria-label',img.alt);
    img.before(button);button.append(img);
    button.addEventListener('click',()=>{big.src=img.src;big.alt=img.alt;caption.textContent=img.alt;viewer.showModal()});
  });
  viewer.querySelector('button').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
  langBtn.addEventListener('click',()=>{
    document.querySelectorAll('.image-open').forEach(b=>b.setAttribute('aria-label',b.querySelector('img').alt));
    viewer.setAttribute('aria-label',english?'Photo preview':'عرض الصورة');
    viewer.querySelector('button').setAttribute('aria-label',english?'Close':'إغلاق');
  });
})();
