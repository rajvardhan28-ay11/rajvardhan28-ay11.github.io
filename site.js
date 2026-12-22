const $=s=>document.querySelector(s), page=document.body.dataset.page, main=$('main')
const tabs={index:'Home',projects:'Projects',skills:'Skills',experience:'Experience',about:'About',contact:'Contact'}
const field=fields.find(f=>f.id===page)
const active=field||page==='project'?'projects':page
const link=(url,name,cls='')=>`<a href="${url}" class="${cls}">${name}</a>`
const title=s=>`<h1>${s}<i>.</i></h1>`
const tag=s=>`<div class="tag">${s}</div>`
const social=()=>`<div class="social">${[[profile.github,'GitHub'],[profile.linkedin,'LinkedIn'],['mailto:'+profile.email,'Email']].map(([url,name],i)=>`<a aria-label="${name}" title="${name}" href="${url}">${icons[i+2]}</a>`).join('')}</div>`
$('header').innerHTML=`<div class="wrap bar"><a class="logo" aria-label="Home" href="index.html">${icons[0]}</a><nav id="primary-nav" aria-label="Main navigation">${Object.entries(tabs).map(([key,val])=>link(key+'.html',val,key===active?'current':'')).join('')}</nav>${link('resume.html',icons[1]+' Resume','btn outline')}<button class="menu" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu"><span>Menu</span><span class="menu-icon" aria-hidden="true">☰</span></button></div>`
$('.menu').onclick=()=>{
 const open=$('nav').classList.toggle('visible')
 $('.menu').setAttribute('aria-expanded',String(open))
 $('.menu').setAttribute('aria-label',open?'Close menu':'Open menu')
 $('.menu-icon').textContent=open?'×':'☰'
}
$('nav').querySelectorAll('a').forEach(item=>item.onclick=()=>{
 $('nav').classList.remove('visible')
 $('.menu').setAttribute('aria-expanded','false')
 $('.menu').setAttribute('aria-label','Open menu')
 $('.menu-icon').textContent='☰'
})
$('footer').innerHTML=`<div class="wrap bar">© ${profile.name} ${social()}</div>`
const portal=f=>`<a class="portal" href="${f.id}.html"><img src="${f.image}" alt=""><div><b>${f.name}</b><small>${f.subtitle}</small></div><span>+</span></a>`
function stage(f){
 return `<div class="hero-rig" data-mode="${f.id}">
  <div class="rig-head"><span>LIVE SYSTEM VIEW</span><span class="rig-live"><i></i> SIGNAL FLOW ACTIVE</span></div>
  <svg class="rig-svg" viewBox="0 0 640 460" role="img" aria-label="Interactive engineering system visualization">
   <defs><radialGradient id="coreGlow"><stop stop-color="#b6ff62" stop-opacity=".36"/><stop offset="1" stop-color="#b6ff62" stop-opacity="0"/></radialGradient><filter id="softGlow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
   <circle class="rig-orbit orbit-a" cx="320" cy="220" r="152"/><circle class="rig-orbit orbit-b" cx="320" cy="220" r="205"/>
   <path class="rig-wire wire-a" d="M92 121H208L258 174H382L434 121H548M92 318H202L258 266H382L438 318H548M320 30V126M320 314V410"/>
   <path class="rig-wire wire-b" d="M82 220H230M410 220H558M174 80L253 156M466 360L387 284M466 80L387 156M174 360L253 284"/>
   <g class="rig-center" filter="url(#softGlow)"><circle cx="320" cy="220" r="84" fill="url(#coreGlow)"/><circle cx="320" cy="220" r="52" class="core-ring"/><text x="320" y="214" text-anchor="middle" class="core-label">R.S.</text><text x="320" y="239" text-anchor="middle" class="core-sub">ENGINEERING</text></g>
   <g class="rig-node node-one"><circle cx="92" cy="121" r="23"/><text x="92" y="126">MCU</text></g>
   <g class="rig-node node-two"><circle cx="548" cy="121" r="23"/><text x="548" y="126">CAN</text></g>
   <g class="rig-node node-three"><circle cx="92" cy="318" r="23"/><text x="92" y="323">RTL</text></g>
   <g class="rig-node node-four"><circle cx="548" cy="318" r="23"/><text x="548" y="323">STA</text></g>
   <g class="rig-node node-five"><circle cx="320" cy="30" r="20"/><text x="320" y="35">SENSE</text></g>
   <g class="rig-node node-six"><circle cx="320" cy="410" r="20"/><text x="320" y="415">ACTUATE</text></g>
   <circle class="pulse-dot" r="5"><animateMotion dur="4s" repeatCount="indefinite" path="M92 121H208L258 174H382L434 121H548"/></circle>
   <circle class="pulse-dot pulse-two" r="4"><animateMotion dur="5s" repeatCount="indefinite" path="M548 318H438L382 266H258L202 318H92"/></circle>
  </svg>
  <div class="rig-readout"><span class="readout-mark">01</span><div><small data-rig-title>EMBEDDED SYSTEMS</small><p data-rig-copy>Signals in. Decisions out. Reliable at the edge.</p></div><b data-rig-stat>STM32 / FDCAN</b></div>
  <div class="rig-switch" role="group" aria-label="Choose visualization">
   ${fields.map((g,i)=>`<button data-id="${g.id}" aria-pressed="${f===g}"><span>0${i+1}</span>${g.label}</button>`).join('')}
  </div>
 </div>`
}
function home(){
 const [first,...last]=profile.name.split(' ')
 const featured=projects.filter(p=>['ojas','timing','mpp','gesture'].includes(p.id))
 const fieldDescriptions={
  embedded:'STM32 firmware, BMS, vehicle ECUs and CAN.',
  vlsi:'Verilog, digital design, physical implementation and STA.',
  robotics:'Perception, computer vision, control and sensor-led systems.'
 }
 main.innerHTML=`<div class="landing-shell">
  <div class="wrap landing">
   <section class="hero hero-new"><div class="intro">
    ${tag('VIT VELLORE · ELECTRONICS & COMMUNICATION')}
    <h1 class="hero-name"><span>${first}</span><span>${last.join(' ')}<i>.</i></span></h1>
    <p class="hero-kicker">Engineering that moves.</p>
    <p class="hero-summary">I lead electrical systems and perception at <strong>Team Ojas Racing</strong>—and build across embedded systems, VLSI and robotics.</p>
    <div class="hero-roles"><span>Electrical Principal Engineer</span><span>Perception Lead</span><span>VIT Vellore · ECE</span></div>
    <div class="actions">${link('projects.html','Explore selected work','btn')}${link('about.html','Meet the engineer','text-link')}</div>
   </div>${stage(fields[0])}</section>
   <div class="impact impact-new" aria-label="Engineering focus"><div><b>01</b><strong>Embedded systems</strong><span>STM32 · CAN · BMS</span></div><div><b>02</b><strong>Digital design</strong><span>RTL · FPGA · STA</span></div><div><b>03</b><strong>Robotics</strong><span>Perception · control</span></div></div>
  </div>
  <section class="workbench wrap">
   <div class="section-head"><div>${tag('SELECTED CASE FILES')}<h2>Built, measured, <em>verified.</em></h2></div><div class="carousel-controls"><button data-scroll="-1" aria-label="Previous projects">←</button><button data-scroll="1" aria-label="Next projects">→</button></div></div>
   <div class="work-track">${featured.map(card).join('')}</div>
   <div class="workbench-foot"><span>ENGINEERING LOG / 04 FEATURED SYSTEMS</span>${link('projects.html','Open all project files ↗','text-link')}</div>
  </section>
  <section class="explore-section wrap">
   <div class="section-head"><div>${tag('START HERE')}<h2>Find your <em>way around.</em></h2></div></div>
   <div class="explore-grid">${fields.map((f,i)=>{
    const count=projects.filter(p=>p.field===f.id).length
    return `<a class="explore-card" href="${f.id}.html"><span class="explore-number">0${i+1} / ${String(count).padStart(2,'0')} PROJECTS</span><h3>${f.name}</h3><p>${fieldDescriptions[f.id]}</p><span class="explore-link">Explore ${f.name} <b>↗</b></span></a>`
   }).join('')}</div>
   <div class="explore-shortcuts"><span>ALSO EXPLORE</span>${link('about.html','About me')}${link('skills.html','Skills & tools')}${link('experience.html','Experience')}${link('contact.html','Contact')}</div>
  </section>
  <section class="about-strip wrap"><div><small>ENGINEERING IS A TEAM SPORT</small><h2>Electrical leadership.<br><em>Perception with purpose.</em></h2></div><p>As Electrical Principal Engineer and Perception Lead at Team Ojas Racing, I work across vehicle architecture, CAN communication, ECU firmware, sensors and the decisions that make a system work as one.</p>${link('about.html','Read my story ↗','text-link')}</section>
 </div>`
 const stageEl=$('.hero-rig')
 function change(f){
   const copy={
    embedded:['EMBEDDED SYSTEMS','Signals in. Decisions out. Reliable at the edge.','STM32 / FDCAN'],
    vlsi:['VLSI & DIGITAL DESIGN','From synthesizable logic to timing insight.','RTL / OPENROAD'],
    robotics:['ROBOTICS & PERCEPTION','Sensing the world. Turning it into motion.','ROS 2 / VISION']
   }[f.id]
   stageEl.dataset.mode=f.id
   stageEl.querySelector('[data-rig-title]').textContent=copy[0]
   stageEl.querySelector('[data-rig-copy]').textContent=copy[1]
   stageEl.querySelector('[data-rig-stat]').textContent=copy[2]
   stageEl.querySelectorAll('.rig-switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===f.id))
 }
 stageEl.querySelectorAll('.rig-switch button').forEach((b,i)=>b.onclick=()=>change(fields[i]))
 $('.hero-rig').onpointermove=e=>{const r=stageEl.getBoundingClientRect();stageEl.style.setProperty('--tilt-x',`${((e.clientY-r.top)/r.height-.5)*-3}deg`);stageEl.style.setProperty('--tilt-y',`${((e.clientX-r.left)/r.width-.5)*3}deg`)}
 $('.hero-rig').onpointerleave=()=>{stageEl.style.setProperty('--tilt-x','0deg');stageEl.style.setProperty('--tilt-y','0deg')}
 document.querySelectorAll('[data-scroll]').forEach(button=>button.onclick=()=>{
  $('.work-track').scrollBy({left:Number(button.dataset.scroll)*Math.min($('.work-track').clientWidth*.8,560),behavior:'smooth'})
 })
 revealOnScroll()
}
const projectImage=p=>p.media?.[0]?`<img src="${p.media[0].src}" alt="${p.media[0].alt}" loading="lazy">`:art(p.figure)
const card=p=>`<a class="card" data-project-card href="project.html?id=${p.id}"><div class="art">${projectImage(p)}<span class="card-index">CASE / ${String(projects.indexOf(p)+1).padStart(2,'0')}</span><span class="card-open">↗</span></div><div class="copy"><small>${p.tech}</small><h3>${p.title}</h3><p>${p.summary}</p>${p.metric?`<div class="metrics">${p.metric.map(v=>`<span>${v}</span>`).join('')}</div>`:''}</div></a>`
const cards=items=>`<div class="cards">${items.map(card).join('')}</div>`
const filters=()=>`<div class="filters">${link('projects.html','All projects',field?'':'selected')}${fields.map(f=>link(f.id+'.html',f.name,field===f?'selected':'')).join('')}</div>`
const mediaGallery=p=>`<div class="media-gallery">
 <div class="gallery-main"><img data-gallery-image src="${p.media[0].src}" alt="${p.media[0].alt}" loading="eager"><button type="button" class="gallery-zoom" aria-label="Enlarge project image">↗</button></div>
 <p class="gallery-caption" data-gallery-caption aria-live="polite">${p.media[0].caption}</p>
 <div class="gallery-thumbs" role="group" aria-label="Project images">${p.media.map((image,i)=>`<button type="button" data-gallery-index="${i}" aria-pressed="${i===0}" aria-label="Show image ${i+1}: ${image.caption}"><img src="${image.src}" alt="" loading="lazy"></button>`).join('')}</div>
 <dialog class="image-viewer"><form method="dialog"><button class="viewer-close" aria-label="Close image">×</button></form><img data-viewer-image src="${p.media[0].src}" alt="${p.media[0].alt}"><p data-viewer-caption>${p.media[0].caption}</p></dialog>
 </div>`
function revealOnScroll(){
 const elements=document.querySelectorAll('.card,.about-strip,.principles article,.leadership-card,.impact-new>div')
 if(!('IntersectionObserver'in window)){elements.forEach(el=>el.classList.add('in-view'));return}
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}
 }),{threshold:.12})
 elements.forEach(el=>observer.observe(el))
}
function gallery(){
 const visibleProjects=projects.filter(p=>!field||p.field===field.id)
 main.innerHTML=`<div class="wrap content">${field?`<section class="domain"><div>${tag('Engineering portfolio')}${title(field.name)}<p>${field.summary}</p>${link('skills.html?field='+field.id,'Explore skills & tools','btn outline')}</div><img src="${field.image}" alt="${field.name} concept"></section>`:`<section class="gallery-heading">${tag('THE PROJECT LIBRARY')}${title('Projects')}<p>Browse by area or search by project name, platform or technology.</p></section>`}
 <div class="project-browser"><label class="project-search"><span>SEARCH PROJECTS</span><input id="project-search" type="search" placeholder="Try STM32, OpenROAD, CAN…" autocomplete="off"></label>
  <div class="project-browser-info"><span id="project-count" aria-live="polite">${visibleProjects.length} projects</span><button type="button" id="clear-project-search">Clear search</button></div>
 </div>${filters()}<div class="cards project-cards">${visibleProjects.map(card).join('')}</div><p class="no-projects" hidden>No projects found. Try a different keyword or choose another area.</p></div>`
 const input=$('#project-search'),count=$('#project-count'),clear=$('#clear-project-search'),empty=$('.no-projects')
 function filterProjects(){
  const query=input.value.trim().toLowerCase()
  let shown=0
  document.querySelectorAll('[data-project-card]').forEach(project=>{
   const matches=project.textContent.toLowerCase().includes(query)
   project.hidden=!matches
   if(matches)shown++
  })
  count.textContent=`${shown} project${shown===1?'':'s'}`
  empty.hidden=shown>0
 }
 input.oninput=filterProjects
 clear.onclick=()=>{input.value='';filterProjects();input.focus()}
 revealOnScroll()
}
function detail(){
 const p=projects.find(x=>x.id===new URLSearchParams(location.search).get('id'))
 if(!p)return gallery()
 const f=fields.find(f=>f.id===p.field),next=projects[(projects.indexOf(p)+1)%projects.length]
 document.title=p.title+' | '+profile.name
 main.innerHTML=`<div class="wrap content project-detail"><div class="crumb">${link('projects.html','Projects')} / ${link(f.id+'.html',f.name)}</div>
 <div class="project project-hero"><div>${tag(p.tech)}${title(p.title)}<p>${p.summary}</p>
 ${p.metric?`<div class="project-metrics">${p.metric.map((v,i)=>`<div><span>0${i+1}</span><strong>${v}</strong></div>`).join('')}</div>`:''}
 <div class="filters">${p.repo?link('https://github.com/'+p.repo,'View on GitHub','btn'):link('skills.html?field='+f.id,'Explore related skills','btn outline')}${p.second?link('https://github.com/'+p.second,'Second repository','btn outline'):''}</div></div>
 <div class="illustration">${p.media?.length?`${mediaGallery(p)}${p.figure==='lights'?'<div id="demo"></div>':''}`:`<div class="art">${art(p.figure)}</div><div id="demo"></div>`}</div></div>
 <div class="detail-tabs" role="tablist" aria-label="Project sections">
  ${['Overview','Technical details','Outcome'].map((name,i)=>`<button role="tab" aria-selected="${i===0}" data-detail-tab="${i}">${name}</button>`).join('')}
 </div>
 <div class="detail-panel" data-detail-panel="0"><div class="notes">${p.notes.map(([name,txt],i)=>`<section><span>0${i+1}</span><h3>${name}</h3><p>${txt}</p></section>`).join('')}</div></div>
 <div class="detail-panel" data-detail-panel="1" hidden><div class="tech-grid">
  <article><small>Field</small><h3>${f.name}</h3></article>
  <article><small>Core stack</small><h3>${p.tech}</h3></article>
  <article><small>Engineering view</small><h3>${p.summary}</h3></article>
 </div></div>
 <div class="detail-panel" data-detail-panel="2" hidden><div class="outcome-card"><span class="status-dot"></span><div><small>Project outcome</small><h3>${p.summary}</h3><p>${p.metric?`Key highlights: ${p.metric.join(' · ')}.`:'Explore the technical decisions and implementation details on the Overview tab.'}</p></div></div></div>
 <div class="next">${link('project.html?id='+next.id,'Next project · '+next.title,'btn outline')}</div></div>`
 if(!p.media?.length||p.figure==='lights')demo(p.figure)
 else {
  const images=p.media,preview=$('[data-gallery-image]'),caption=$('[data-gallery-caption]'),viewer=$('.image-viewer')
  function selectImage(index){
   const image=images[index]
   preview.src=image.src;preview.alt=image.alt;caption.textContent=image.caption
   viewer.querySelector('[data-viewer-image]').src=image.src
   viewer.querySelector('[data-viewer-image]').alt=image.alt
   viewer.querySelector('[data-viewer-caption]').textContent=image.caption
   document.querySelectorAll('[data-gallery-index]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
  }
  document.querySelectorAll('[data-gallery-index]').forEach(button=>button.onclick=()=>selectImage(Number(button.dataset.galleryIndex)))
  $('.gallery-zoom').onclick=()=>viewer.showModal()
  viewer.onclick=event=>{if(event.target===viewer)viewer.close()}
 }
 document.querySelectorAll('[data-detail-tab]').forEach(button=>{
  button.onclick=()=>{
   document.querySelectorAll('[data-detail-tab]').forEach(b=>b.setAttribute('aria-selected','false'))
   button.setAttribute('aria-selected','true')
   document.querySelectorAll('[data-detail-panel]').forEach(panel=>panel.hidden=panel.dataset.detailPanel!==button.dataset.detailTab)
  }
 })
}
function experiencePage(){
 main.innerHTML=`<div class="wrap content"><div class="domain"><div>${tag('About me')}${title('Experience')}<p>${profile.education}</p></div><img src="car.webp" alt="Formula Student EV concept"></div>
 <div class="notes">${experience.map(([org,role,date,txt,url])=>`<section><div><small>${date}</small><h3>${org}</h3></div><div><h3>${role}</h3><p>${txt}</p>${url?link(url,org==='Team Ojas Racing'?'Explore the race car':'View course','more'):''}</div></section>`).join('')}</div></div>`
}
function aboutPage(){
 main.innerHTML=`<div class="wrap content about-page">
 <section class="about-hero" id="story">
  <div class="about-copy">${tag('A LITTLE ABOUT ME')}${title('About me')}
   <p class="about-lede">I’m ${profile.name}, an Electronics and Communication Engineering student at VIT Vellore, drawn to the point where hardware, software and real-world systems meet.</p>
   <p>I’m Electrical Principal Engineer and Perception Lead at Team Ojas Racing. My work spans the electric race car’s electrical systems, CAN communication, embedded firmware and perception—often connecting parts of the system that need to work together reliably.</p>
   <p>Beyond racing, I build STM32 and BMS firmware, explore Verilog and VLSI, and experiment with robotics and machine-learning projects. I enjoy taking a problem from an idea to something I can implement, observe and improve on real hardware.</p>
   <div class="about-facts"><span>VIT VELLORE · ECE</span><span>EMBEDDED · VLSI · ROBOTICS</span><span>HANDS-ON SYSTEMS BUILDER</span></div>
  </div>
  <div class="about-portrait"><img src="board.webp" alt="Embedded systems board illustration"><div class="portrait-label"><span>Current mission</span><strong>Electric racing + perception</strong></div></div>
 </section>
 <nav class="about-jump" aria-label="About page sections">
  <a href="#ojas-story">Team Ojas <span>01</span></a><a href="#my-work">What I work on <span>02</span></a><a href="#milestones">Milestones <span>03</span></a>
 </nav>
 <section class="about-journey" id="ojas-story">
  <div class="about-section-heading">${tag('MY ENGINEERING PATH')}<h2>Learning by building<br><em>real systems.</em></h2></div>
  <div class="journey-list">
   <article><span class="journey-number">01</span><div><small>TEAM OJAS RACING · FORMULA STUDENT EV</small><h3>Electrical Principal Engineer &amp; Perception Lead</h3><p>I help shape the electrical architecture and connect the car’s systems: defining CAN IDs, bringing ECUs together, writing STM32 firmware for the rear ECU and BMS, and supporting electrical bring-up. On the perception side, I lead the team’s work to turn sensor data into useful information for the vehicle.</p><div class="journey-links">${link('project.html?id=ojas','Explore Team Ojas ↗')}${link('project.html?id=ecu','Rear ECU firmware ↗')}${link('project.html?id=hmi','CAN / HMI system ↗')}</div></div></article>
   <article><span class="journey-number">02</span><div><small>ELECTRIFUEL · EMBEDDED SYSTEMS INTERNSHIP</small><h3>Honda Mobile Power Pack integration</h3><p>During my internship at Electrifuel, I worked on the Honda Mobile Power Pack system—establishing CAN communication, decoding pack data, and contributing to the STM32 BMS firmware and its SOC/SOH display. It gave me practical experience connecting battery hardware, firmware and the data an operator needs to see.</p><div class="journey-links">${link('project.html?id=mpp','Explore the Honda MPP project ↗')}${link('project.html?id=bms','BMS firmware ↗')}</div></div></article>
   <article><span class="journey-number">03</span><div><small>DIGITAL DESIGN · VLSI</small><h3>From RTL to timing analysis</h3><p>I’m also interested in how digital logic becomes a physical design. I build Verilog projects and explore synthesis, place-and-route and static timing analysis, including a machine-learning experiment that screens timing paths against OpenSTA results.</p><div class="journey-links">${link('vlsi.html','Browse VLSI projects ↗')}${link('project.html?id=timing','Read the ML-assisted STA case study ↗')}</div></div></article>
  </div>
 </section>
 <section class="about-focus" id="my-work">
  <div class="about-section-heading">${tag('THREE CONNECTED INTERESTS')}<h2>Different disciplines.<br><em>One systems mindset.</em></h2></div>
  <div class="about-focus-grid">
   <a href="embedded.html"><span>01 · EMBEDDED</span><h3>Make hardware work.</h3><p>Microcontrollers, BMS, CAN networks and firmware for real vehicle systems.</p><b>Explore embedded ↗</b></a>
   <a href="vlsi.html"><span>02 · VLSI</span><h3>Understand what’s inside.</h3><p>Verilog, digital design, physical implementation and timing analysis.</p><b>Explore VLSI ↗</b></a>
   <a href="robotics.html"><span>03 · ROBOTICS</span><h3>Turn signals into action.</h3><p>Perception, computer vision, controls and sensor-driven projects.</p><b>Explore robotics ↗</b></a>
  </div>
 </section>
 <section class="milestones" id="milestones">
  <div class="about-section-heading">${tag('A FEW MILESTONES')}<h2>Curiosity beyond<br><em>the workbench.</em></h2></div>
  <div class="milestone-list"><div><strong>2nd place</strong><span>Drone It Yourself · Yantra 2024</span></div><div><strong>Competitor</strong><span>TechnoXian World Cup · 2025</span></div><div><strong>Attendee</strong><span>Synopsys Users Group · 2025</span></div></div>
 </section>
 <section class="about-end">
  <div><span class="status-dot"></span><small>WHAT’S NEXT</small><h2>Always building<br>toward the next system.</h2></div>
  <div class="about-end-links">${link('projects.html','See all projects','btn')}${link('experience.html','My experience','text-link')}${link('contact.html','Get in touch','text-link')}</div>
 </section>
 </div>`
 revealOnScroll()
}
function connect(res){
 const rows=res?profile.documents:[['Email','mailto:'+profile.email],['LinkedIn',profile.linkedin],['GitHub · rajvardhansingh25',profile.github],['GitHub · rajvardhan28-ay11',profile.github2]]
 main.innerHTML=`<div class="wrap content connect"><div>${tag(profile.name)}${title(res?'Résumé & CV':'Get in touch')}<p>${res?'Choose a document to view or download as a PDF.':profile.email}</p></div><div>${rows.map(([n,u])=>`<div class="doc">${link(u,n)}${res?`<a download href="${u}">Download PDF</a>`:link(u,'Open')}</div>`).join('')}</div></div>`
}
if(page==='index')home()
else if(page==='skills')skillsPage()
else if(page==='project')detail()
else if(page==='experience')experiencePage()
else if(page==='about')aboutPage()
else if(page==='contact'||page==='resume')connect(page==='resume')
else gallery()
