(() => {
  'use strict';
  const data = window.SITE_DATA;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  $('#year').textContent = new Date().getFullYear();

  const menu = $('.menu-toggle'), nav = $('#site-nav');
  const closeMenu = () => { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); };
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded',String(open)); menu.setAttribute('aria-label',open?'Close navigation':'Open navigation'); nav.classList.toggle('is-open',open); });
  $$('#site-nav a').forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});

  const tabs = $$('.explore-tab');
  function setTopic(key, focus=false){
    const item=data.interests[key]; if(!item)return;
    tabs.forEach(t=>{const active=t.dataset.topic===key;t.classList.toggle('is-active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
    const active=tabs.find(t=>t.dataset.topic===key); $('#explore-panel').setAttribute('aria-labelledby',active.id);
    $('#topic-kicker').textContent=`FIELD / ${String(tabs.indexOf(active)+1).padStart(2,'0')}`;
    $('#topic-title').textContent=item.title;$('#topic-description').textContent=item.description;
    $('#topic-tags').replaceChildren(...item.topics.map(topic=>{const el=document.createElement('span');el.textContent=topic;return el;}));
    $('#topic-related').replaceChildren(document.createTextNode(item.related+' '));const arrow=document.createElement('span');arrow.textContent='↗';$('#topic-related').append(arrow);
    if(focus)active.focus();
  }
  tabs.forEach((t,i)=>{t.tabIndex=i===0?0:-1;t.addEventListener('click',()=>setTopic(t.dataset.topic));t.addEventListener('keydown',e=>{let next=i;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();setTopic(tabs[next].dataset.topic,true);});});

  const grid=$('#project-grid'), dialog=$('#project-dialog');
  data.projects.forEach(p=>{
    const card=document.createElement('article');card.className='project-card';card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',`Read about ${p.name}`);
    card.innerHTML=`<div class="project-visual"><div class="visual-code"></div><div class="visual-word"></div><div class="visual-num"></div></div><div class="project-info"><div><div class="project-index">${p.number} / PROJECT</div><h3></h3><p></p></div><span class="project-status"></span><span class="project-open">↗</span></div>`;
    $('.visual-code',card).textContent=p.code;$('.visual-word',card).textContent=p.visual;$('.visual-num',card).textContent=p.numberVisual;$('.project-info h3',card).textContent=p.name;$('.project-info p',card).textContent=p.description;$('.project-status',card).textContent=p.status;
    const open=()=>showProject(p);card.addEventListener('click',open);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});grid.append(card);
  });
  function showProject(p){
    $('#dialog-index').textContent=`${p.number} / ${p.id.toUpperCase()}`;$('#dialog-title').textContent=p.name;$('#dialog-status').textContent=p.status;$('#dialog-description').textContent=p.description;
    const meta=$('#dialog-meta');meta.replaceChildren();[['MOTIVATION',p.motivation],['CORE IDEA',p.idea],['IMPLEMENTATION',p.implementation],['TECHNOLOGIES',p.technologies]].forEach(([k,v])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;meta.append(dt,dd);});
    const link=$('#dialog-link');link.href=p.repo;link.textContent='Open repository ↗';dialog.showModal();
  }
  $('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});

  data.capabilities.forEach(c=>{const row=document.createElement('div');row.className='capability-row';const h=document.createElement('h3'),p=document.createElement('p'),level=document.createElement('span');h.textContent=c.name;p.textContent=c.items;level.className='level';level.textContent=c.level;row.append(h,p,level);$('#capability-list').append(row);});
  data.questions.forEach((q,i)=>{const item=document.createElement('div');item.className='question';const button=document.createElement('button');button.type='button';button.setAttribute('aria-expanded','false');button.innerHTML=`<span>${String(i+1).padStart(2,'0')}</span><strong></strong><span class="q-icon">＋</span>`;$('strong',button).textContent=q.q;const desc=document.createElement('p');desc.textContent=`${q.kind} — ${q.detail}`;button.addEventListener('click',()=>{const open=item.classList.toggle('is-open');button.setAttribute('aria-expanded',String(open));});item.append(button,desc);$('#question-list').append(item);});
  data.notes.forEach(n=>{const row=document.createElement('article');row.className='note-row';row.innerHTML='<time class="note-date"></time><div><h3></h3><p></p></div><span class="note-category"></span>';$('time',row).textContent=n.date;$('h3',row).textContent=n.title;$('p',row).textContent=n.intro;$('span',row).textContent=`${n.category} · ${n.readingTime}`;$('#notes-list').append(row);});
  if(data.notes.length)$('#notes-empty').hidden=true;
  data.focus.forEach(f=>{const row=document.createElement('div');row.className='timeline-item';const time=document.createElement('time'),content=document.createElement('div'),strong=document.createElement('strong'),p=document.createElement('p');time.textContent=f.date;strong.textContent=f.title;p.textContent=f.detail;content.append(strong,p);row.append(time,content);$('#timeline').append(row);});

  const form=$('#contact-form'),status=$('#form-status');
  form.addEventListener('submit',e=>{e.preventDefault();let valid=true;$$('.form-row',form).forEach(row=>{const input=$('input,textarea',row);const ok=input.checkValidity();row.classList.toggle('invalid',!ok);if(!ok)valid=false;});
    if(!valid){status.textContent='Check the highlighted fields. Name, valid email, subject, and a message of at least 10 characters are required.';const first=$('.form-row.invalid input, .form-row.invalid textarea',form);first?.focus();return;}
    const values=new FormData(form);const subject=encodeURIComponent(values.get('subject'));const body=encodeURIComponent(`Name: ${values.get('name')}\nEmail: ${values.get('email')}\n\n${values.get('message')}`);
    status.textContent='Your email application should open with this message prepared. This website does not send or store it.';
    window.location.href=`mailto:?subject=${subject}&body=${body}`;
  });
  $$('[data-email-link]').forEach(a=>{a.href='mailto:';a.addEventListener('click',e=>{e.preventDefault();status.textContent='No public email address has been configured yet. Use the form to prepare an email in your mail application.';$('#contact-form').scrollIntoView({behavior:'smooth',block:'center'});});});

  const revealNodes=$$('.section-block .section-heading, .intro-layout, .explore-interface, .project-card, .capability-row, .research-layout, .note-row, .timeline-item, .about-layout, .contact-layout');
  revealNodes.forEach(el=>el.classList.add('reveal'));
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px -30px 0px'});revealNodes.forEach(el=>observer.observe(el));}else revealNodes.forEach(el=>el.classList.add('is-visible'));

  const canvas=$('#network'),ctx=canvas?.getContext('2d');
  if(canvas&&ctx){let w=0,h=0,dpr=1,points=[],raf=0,active=true,mouse={x:0,y:0},time=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const resize=()=>{const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;dpr=Math.min(devicePixelRatio||1,innerWidth<650?1.15:1.6);canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const count=innerWidth<650?48:88;points=Array.from({length:count},()=>({ox:Math.random()*w,oy:Math.random()*h,phase:Math.random()*Math.PI*2,r:Math.random()*1.5+.65,speed:.15+Math.random()*.35}));};
    const draw=()=>{if(!active)return;ctx.clearRect(0,0,w,h);time+=reduced?0:.006;const cx=w*.52,cy=h*.5;const px=mouse.x*w,py=mouse.y*h;const pos=points.map(p=>({x:cx+(p.ox-cx)*.76+Math.sin(time+p.phase)*12+(px-w/2)*.025,y:cy+(p.oy-cy)*.76+Math.cos(time*.9+p.phase)*12+(py-h/2)*.025,r:p.r}));
      const threshold=innerWidth<650?72:105;
      for(let i=0;i<pos.length;i++){for(let j=i+1;j<pos.length;j++){const a=pos[i],b=pos[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<threshold){ctx.strokeStyle=`rgba(174,190,157,${(1-d/threshold)*.24})`;ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}}
      pos.forEach((p,i)=>{ctx.fillStyle=i%9===0?'rgba(198,255,61,.9)':'rgba(205,215,211,.72)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();});
      if(!reduced)raf=requestAnimationFrame(draw);
    };
    const start=()=>{if(active&&!raf)draw();},stop=()=>{cancelAnimationFrame(raf);raf=0};
    resize();start();const resizeObserver=new ResizeObserver(()=>{resize();if(!reduced){stop();start()}else draw()});resizeObserver.observe(canvas);
    canvas.parentElement.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width;mouse.y=(e.clientY-r.top)/r.height;$('#coord-x').textContent=(mouse.x-.5).toFixed(2);$('#coord-y').textContent=(mouse.y-.5).toFixed(2);});
    $('#node-count').textContent=points.length;const visibility=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)start();else stop()});visibility.observe(canvas);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else if(active)start()});
  }
})();