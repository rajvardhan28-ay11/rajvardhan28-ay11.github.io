const $=s=>document.querySelector(s), page=document.body.dataset.page, main=$('main')
const tabs={index:'Home',projects:'Projects',skills:'Skills',experience:'Experience',achievements:'Achievements',about:'About',contact:'Contact'}
const field=fields.find(f=>f.id===page),query=new URLSearchParams(location.search)
const active=field||page==='project'?'projects':page
const link=(u,n,cls='')=>`<a href="${u}" class="${cls}">${n}</a>`
const tag=s=>`<div class="tag">${s}</div>`
const num=n=>String(n).padStart(2,'0')
const scene=id=>`<canvas data-scene="${id}" aria-hidden="true"></canvas>`
const btn=(u,n,cls='')=>link(u,n,'btn '+cls)
const title=t=>`<h1>${t}<i>.</i></h1>`
const socials=[[profile.github,'GitHub'],[profile.linkedin,'LinkedIn'],['mailto:'+profile.email,'Email']]
const social=()=>`<div class="social">${socials.map(([u,n],i)=>`<a aria-label="${n}" title="${n}" href="${u}">${icons[i+2]}</a>`).join('')}</div>`
$('header').innerHTML=`<a href="index.html" class="logo" aria-label="Rajvardhan Singh home">${icons[0]}</a>
<nav id="nav">${Object.entries(tabs).map(([id,n])=>link(id+'.html',n,active===id?'active':'')).join('')}</nav>
<div class="tools"><button id="pause" aria-label="Pause motion"></button>${btn('resume.html','Résumé')}<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Toggle menu">Menu</button></div>`
$('#menu').onclick=()=>{
 const open=$('#nav').classList.toggle('open')
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').textContent=open?'Close':'Menu'
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open'))$('#menu').click()})
$('footer').innerHTML=`<section class="wrap">
<div>${tag('Vellore, India · ECE')}${link(page==='contact'?'mailto:'+profile.email:'contact.html','Get in touch','biglink')}</div>
<div class="footnav">${fields.map(f=>link(f.id+'.html',f.name)).join('')}${link('resume.html','Résumés')}</div>
<div>${social()}<small>© ${new Date().getFullYear()} ${profile.name}</small></div></section>`
const descriptions={
 embedded:'I build STM32 firmware for battery monitoring, CAN networks and vehicle displays. At Electrifuel, I decoded telemetry from up to four Honda Mobile Power Packs.',
 vlsi:'I take Verilog designs through synthesis and physical design, then use machine learning to find timing paths worth a closer look.',
 robotics:'I use infrared sensors for line following and computer vision for gesture control. My gaze estimation project takes a different approach, reading electrical signals around the eyes.'
}
function chapter(f,hero=false){
 const id=f.id
 const board=id==='embedded'&&!hero
 const description=id==='embedded'&&hero?'As Electrical Principal Engineer at Team Ojas Racing, I write ECU firmware and bring up the CAN network on our electric Formula Student car. I also worked on battery management at Electrifuel.':descriptions[id]
 return `<section class="chapter ${id} ${hero?'full':''}" id="${id}">
 <div class="wrap"><div class="chapter-copy">${tag(f.subtitle)}
 <${hero?'h1':'h2'}>${f.name.replace(' ','<br>')}<i>.</i></${hero?'h1':'h2'}>
 <p>${description}</p><div class="actions">${hero?link('#work','See projects','btn'):btn(id+'.html','Explore '+f.label)}${hero?link('skills.html?field='+id,'Skills','underline'):''}</div></div>
 <div class="visual">${board?scopePanel():scene(id)}</div></div></section>`
}
// Clickable parts of the illustrated workbench. Coordinates use the artwork's native aspect ratio.
function workbench(){
 const parts=[
 ['robotics','Robotics', [518,207], [190,111], 'M518 207H371L275 111H190'],
 ['vlsi','VLSI', [430,493], [133,380], 'M430 493H289L176 380H133'],
 ['embedded','Embedded', [532,643], [872,717], 'M532 643H692L766 717H872']
 ]
 return `<div class="workbench">
 <img src="lab.webp" alt="A robotic gripper positions a silicon chip above a circuit board" fetchpriority="high">
 ${parts.map(([id,name,[x,y],[u,v],d])=>`<a href="${id}.html" class="probe ${id}" aria-label="Explore ${name}">
 <svg viewBox="0 0 1000 800" aria-hidden="true"><path d="${d}" stroke="#f6f3ea" stroke-width="6"/><path d="${d}" stroke="currentColor" stroke-width="2.3"/>
 <path d="${d}" class="packet" pathLength="100" stroke-width="5" stroke-dasharray="6 94"/>
 <circle cx="${x}" cy="${y}" r="18" class="ping"/><circle cx="${x}" cy="${y}" fill="#f6f3ea" r="11" stroke="#191916" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="var(--red)"/></svg>
 <span style="left:${u/10}%;top:${v/8}%">${name}</span><b style="left:${x/10}%;top:${y/8}%"></b></a>`).join('')}
 </div>`
}
const fieldGlyph={
 embedded:'M3 17H9V7H16V17H23V7H30V17H35',
 vlsi:'M10 5H28V23H10Z M15 10H23V18H15Z M14 1V5M19 1V5M24 1V5M14 23V27M19 23V27M24 23V27M6 9H10M6 14H10M6 19H10M28 9H32M28 14H32M28 19H32',
 robotics:'M3 25H19M8 25V21H14V25M9 21L5 10M14 21L10 10M5 10A4 4 0 1 1 10 10M12 5L24 4L25 9L12 10M25 6L30 12M30 12L25 17L28 20M30 12L35 16L33 20'
}
function strip(){
 return `<div class="strip">${fields.map(f=>link(f.id+'.html',`<svg viewBox="0 0 38 28" aria-hidden="true"><path d="${fieldGlyph[f.id]}"/></svg>${f.name}`)).join('')}</div>`
}
function home(){
 const [first,...last]=profile.name.split(' ')
 const featured=['mpp','timing','gesture'].map(id=>projects.find(p=>p.id===id)).filter(Boolean)
 main.innerHTML=`<section class="hero">
 <div class="wrap"><div class="identity">${tag('ECE · VIT Vellore')}
 ${title(first+'<br>'+last.join(' '))}
 <p>${profile.intro}</p>
 <div class="actions">${btn('projects.html','View projects','hot')}${social()}</div>
 </div>${workbench()}<a class="scrollcue" href="#embedded"><span>↓</span> Scroll to explore</a></div>
 </section>${strip()}${fields.map(f=>chapter(f)).join('')}
 ${honours(false)}
 <section class="wrap pad">${tag('From the lab')}<div class="between"><h2>Selected work<i>.</i></h2>${btn('projects.html','All projects')}</div>
 ${cards(featured)}</section>`
}

const artFor=p=>p.media?.length?`<img src="${p.media[0].src}" alt="${p.media[0].alt}" loading="lazy">`:art(p.figure)
function cards(list){
 return `<div class="cards">${list.map(p=>`<a class="card anim" href="project.html?id=${p.id}" data-search="${[p.field,p.title,p.tech,p.summary].join(' ').toLowerCase()}">
 <div class="plate">${artFor(p)}</div><small>${p.tech}</small><h3>${p.title}</h3><p>${p.summary}</p></a>`).join('')}</div>`
}
function heading(label,name,copy='',id='signal',extra=''){
 return `<div class="wrap pagehead ${id}"><div>${tag(label)}${title(name)}${copy?'<p>'+copy+'</p>':''}${extra}</div><div class="visual">${scene(id)}</div></div>`
}
const filters=()=>`<div class="filters">${link('projects.html','All work',field?'':'selected')}${fields.map(f=>link(f.id+'.html',f.label,field===f?'selected':'')).join('')}</div>`
function catalogue(){
 const list=projects.filter(p=>!field||p.field===field.id)
 main.innerHTML=(field?chapter(field,true):heading('Engineering archive','Projects','', 'signal'))+`<section id="work" class="wrap pad">
 <div class="between">${filters()}<input type="search" aria-label="Search projects" placeholder="Search projects"></div>
 <div class="count" aria-live="polite"></div>${cards(list)}
 </section>`
 const search=$('input')
 search.oninput=()=>{
  let n=0
  document.querySelectorAll('.card').forEach(el=>{el.hidden=!el.dataset.search.includes(search.value.trim().toLowerCase());if(!el.hidden)n++})
  $('.count').textContent=n?num(n)+' project'+(n===1?'':'s'):'No projects found. Try another keyword.'
 }
 search.oninput()
}
function story(){
 const about=page==='about'
 main.innerHTML=(about?heading('About me · VIT Vellore','Rajvardhan<br>Singh',profile.intro,'robotics',btn('experience.html','Experience')):heading('Engineering & education','Experience','','signal',btn('#achievements','Achievements')))+
 `<div class="wrap longread"><aside>${tag(about?'What drives me':'Track record')}<h2>${about?'In the lab':'My journey'}<i>.</i></h2>${scene(about?'signal':'robotics')}</aside>
 <div class="notes">${(about?[
 ['Team Ojas Racing','One message, three interfaces','Formula Student EV','When a reading changes on our dashboard, I can follow it back through the Nextion display, a UART connection, the ESP32, SPI and the STM32 reading the CAN bus. As Electrical Principal Engineer and Perception Lead, I work across that entire chain.','project.html?id=hmi'],
 ['Perception','Reading movement','Robotics','A raised finger, an infrared reflection and a tiny voltage change around the eye are three very different signals. I’ve used them to steer a car, follow a line and estimate gaze. I also work with ROS 2, URDF, Gazebo, SLAM and navigation.','robotics.html'],
 ['Digital design','From pixels to hardware','VLSI','For my CNN accelerator, I broke digit recognition down into the operations a circuit needs to perform on each clock. In a separate timing project, I used OpenSTA results to study which paths miss their deadlines.','vlsi.html'],
 experience[2]
 ]:experience).map(([org,role,date,copy,url],i)=>`<section><small>${num(i+1)} / ${date}</small><h3>${org}</h3><strong>${role}</strong><p>${copy}</p>${url?link(url,(url==='achievements.html'?'Achievements':url.startsWith('http')?'Course':'Explore')+'','underline'):''}</section>`).join('')}</div></div>`+(about?'':honours(false))
}
function contact(){
 main.innerHTML=heading('Contact · Vellore, India','Let’s talk','Get in touch about internships, project collaborations or anything from firmware to chip design and robotics.','signal',btn('mailto:'+profile.email,'Write an email','hot'))+
 `<div class="wrap listings">${[socials[2],socials[1],socials[0],[profile.github2,'More on GitHub']].map(([url,n])=>link(url,`<small>${n}</small><b>${url.replace('mailto:','').replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'')}</b><span class="external"></span>`,'anim')).join('')}</div>`
}
function resume(){
 main.innerHTML=heading('Documents · PDF','Résumés','Choose the version that matches your field.','signal')+
 `<div class="wrap listings">${profile.documents.map(([name,url],i)=>`<div class="anim"><small>${num(i+1)} / PDF</small>${link(url,name+'','doc')}<a download href="${url}" class="btn">Download</a></div>`).join('')}</div>`
}
function detail(){
 const p=projects.find(v=>v.id===query.get('id'))
 if(!p){main.innerHTML=heading('404','Project not found','','signal',btn('projects.html','View all projects'));return}
 document.title=p.title+' | '+profile.name
 const group=fields.find(f=>f.id===p.field)
 const more=projects.filter(a=>a.field===p.field&&a!==p).slice(0,3)
 main.innerHTML=`<div class="wrap case">
 ${link(group.id+'.html',''+group.name,'underline')}
 <div class="case-top"><div>${tag(p.tech)}${title(p.title)}<p>${p.summary}</p>
 <div class="actions">${[p.repo,p.second].map((r,i)=>r?btn('https://github.com/'+r,i?'H723 source':'GitHub','hot'):'').join('')}</div></div>
 <div class="feature ${p.field}">${p.id==='ojas'?scene('embedded'):p.id==='timing'?scene('vlsi'):['emg','eog','eeg'].includes(p.id)?scene('signal'):`<div class="plate" id="demo">${art(p.figure)}</div>`}<div id="controls"></div></div></div>
 ${p.metric?`<div class="metrics">${p.metric.map(m=>'<b>'+m+'</b>').join('')}</div>`:''}
 <div class="longread"><aside>${tag('Project notes')}<h2>How it<br>works<i>.</i></h2>${p.media?'':scene('signal')}</aside><div class="notes">
 ${p.notes.map(([n,t],i)=>`<section><small>${num(i+1)} / ${group.label}</small><h3>${n}</h3><p>${t}</p></section>`).join('')}</div></div>
 ${p.media?'<div class="gallery"></div>':''}
 <div class="pad"><h2>More work<i>.</i></h2>${cards(more)}</div></div>`
 if(p.media)gallery(p.media)
 demoProject(p.id)
}
function gallery(media){
 $('.gallery').innerHTML=`${tag('Project images')}<div class="viewer"><button aria-label="Previous image">Prev</button><button id="enlarge" aria-label="Enlarge image"><img></button><button aria-label="Next image">Next</button></div>
 <p aria-live="polite" id="caption"></p><div class="thumbs">${media.map(m=>`<button><img src="${m.src}" alt="${m.alt}" loading="lazy"></button>`).join('')}</div><dialog><button aria-label="Close image">×</button><img></dialog>`
 let idx=0
 function show(i){
  idx=(i+media.length)%media.length
  const m=media[idx]
  for(let el of document.querySelectorAll('#enlarge img,dialog img')){el.src=m.src;el.alt=m.alt}
  $('#caption').textContent=(idx+1)+' / '+media.length+' — '+m.caption
  document.querySelectorAll('.thumbs button').forEach((b,j)=>{b.classList.toggle('selected',idx===j);b.onclick=()=>show(j)})
 }
 $('.viewer button:first-child').onclick=()=>show(idx-1)
 $('.viewer button:last-child').onclick=()=>show(idx+1)
 $('#enlarge').onclick=()=>$('dialog').showModal()
 $('dialog').onclick=()=>$('dialog').close()
 if(media.length===1)document.querySelectorAll('.viewer button:not(#enlarge), .thumbs').forEach(b=>b.hidden=true)
 show(0)
}
// Interactive SPI example. Mode 0 samples on rising clock edges, most significant bit first.
function scopePanel(){
 return `<div class="scope">
 <div class="scope-title"><strong>SPI</strong><small>Mode 0 · MSB first</small><output aria-live="polite" id="byte"></output></div>
 <svg viewBox="0 0 720 322" aria-label="Simulated SPI timing diagram" role="img"></svg>
 <div class="bitrow">${repeat(8,i=>`<button type="button" aria-label="Toggle bit ${7-i}"></button>`)}</div>
 <small>Tap a bit to change the signal</small></div>`
}
function setupScope(){
 const buttons=[...document.querySelectorAll('.bitrow button')]
 if(!buttons.length)return
 let data=0xA5
 function update(){
  $('#byte').textContent='0x'+data.toString(16).padStart(2,'0').toUpperCase()
  let clock='M92 179H132',mosi='M92 274H114'
  buttons.forEach((b,i)=>{
   let high=!!(data&(1<<(7-i)))
   b.textContent=+high;b.setAttribute('aria-pressed',high)
   clock+='V124h35v55h35'
   mosi+='V'+(high?219:274)+'h70'
  })
  $('.scope svg').innerHTML=`<defs><pattern id="grid" width="35" height="22" x="27" patternUnits="userSpaceOnUse"><path d="M35 0H0V22" stroke="#344346" fill="none" stroke-width="1.5"/></pattern></defs>
  <path d="M92 14H702V308H92Z" fill="url(#grid)"/>
  ${['CS','SCK','MOSI'].map((label,i)=>txt(47,75+i*95,label,22)).join('')}
  ${repeat(8,i=>path('M'+(132+i*70)+' 114v175','#c1e8ec45',2))}
  ${path('M92 36H103V85H685V36H702','#ffc855',5)}
  ${path(clock+'H702','#8de6de',5)}
  ${path(mosi+'V274H702','#ff7755',5)}
  ${repeat(8,i=>dot(132+i*70,(data&(128>>i))?219:274,5,'white'))}
  <path class="scan" d="M92 14V309" stroke="#fff" stroke-width="2" opacity=".7"/>`
 }
 buttons.forEach((b,i)=>b.onclick=()=>{data^=128>>i;update()})
 update()
}
// Geometric, engraved medal on a circuit pattern. The participation mark carries no rank.
function badge(rank){
 const colors=rank===1?['#f6b137','#ffec97','#a95210']:rank===2?['#bdced9','#f8fdfc','#607c91']:['#5cc3b4','#c9fff5','#126760']
 const [base,light,dark]=colors
 const rays=repeat(60,i=>`<path transform="rotate(${i*6})" d="M0 -130V-${i%5?136:141}" stroke="${dark}" stroke-width="${i%5?2:4}"/>`)
 const edge=repeat(40,i=>`<path transform="rotate(${9*i})" d="M-6 -151L0 -160 6 -151Z" fill="${base}" stroke="${base}" stroke-width="5"/>`)
 const wording=rank===1?'WINNER':rank===2?'RUNNER-UP':'COMPETITOR'
 return `<svg viewBox="0 0 500 410" aria-hidden="true" class="medal">
 <defs><linearGradient id="metal" x2="1" y2=".7"><stop stop-color="${dark}"/><stop offset=".22" stop-color="${base}"/><stop offset=".42" stop-color="${light}"/><stop offset=".62" stop-color="${base}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
 <g transform="translate(250 180)">
 ${[-1,1].map(j=>`<g transform="scale(${j} 1)"><path d="M14 110L59 225 95 187 141 197 91 76Z" fill="#e8452d" stroke="#181918" stroke-width="5"/><path d="M43 121L78 204M85 99L125 193" stroke="#ffe4c9" stroke-width="6"/></g>`).join('')}
 <circle r="154" fill="${base}"/>${edge}<circle r="150" fill="url(#metal)" stroke="${light}" stroke-width="3"/>
 ${rays}<circle r="124" fill="none" stroke="${dark}" stroke-width="3"/>
 <circle r="117" stroke="${light}" fill="none" stroke-width="2"/>
 <g fill="#191916" text-anchor="middle">
 ${[-39,0,39].map(x=>`<path transform="translate(${x} ${x?-70:-80})" d="M0 -13L4 -4 14 -4 6 3 9 13 0 7 -9 13 -6 3 -14 -4 -4 -4Z"/>`).join('')}
 ${rank?`<text y="48" font-family="Barlow,sans-serif" font-size="148" font-weight="700">${rank}</text>`:`<g transform="translate(-61,-46) scale(3.2)" stroke="#171817" fill="none" stroke-width="1.8"><path d="${fieldGlyph.robotics}"/></g>`}
 <text y="84" font-size="20" font-family="Barlow,sans-serif" letter-spacing="2" font-weight="700">${wording}</text>
 </g></g><path class="shine" fill="#fff" d="M365 30l5 29 27 6-27 6-5 29-6-29-27-6 27-6Z"/></svg>`
}
function honours(full){
 return `<section class="honours ${full?'single':''}" id="achievements">
 <div class="wrap pad">
 <div class="between"><div>${tag('Robotics competitions')}${full?title('Achievements'):'<h2>Achievements<i>.</i></h2>'}</div>
 <div class="filters" aria-label="Filter competition results">${['All','Podiums','Participation'].map((n,i)=>`<button data-filter="${i}">${n}</button>`).join('')}</div></div>
 <div class="results"><div class="ranklist">${achievements.map((a,i)=>`<button class="result" data-award="${i}" aria-controls="prize">
 <span class="place p${a.rank}">${['Competitor','1st place','2nd place'][a.rank]}</span>
 <span><strong>${a.event}</strong><small>${a.meet} · ${a.venue}</small></span><em aria-hidden="true">+</em></button>`).join('')}</div>
 <div id="prize" aria-live="polite"></div></div>
 </div></section>`
}
function setupHonours(){
 const rows=[...document.querySelectorAll('.result')]
 if(!rows.length)return
 const filters=[...document.querySelectorAll('[data-filter]')]
 function select(row){
  const a=achievements[+row.dataset.award]
  rows.forEach(b=>{b.setAttribute('aria-pressed',b===row);b.querySelector('em').textContent=b===row?'−':'+'})
  $('#prize').innerHTML=`${badge(a.rank)}<h3>${a.event}</h3><p>${a.story}</p>${a.project?link('project.html?id='+a.project,'Explore the robot','underline'):''}`
 }
 rows.forEach(row=>row.onclick=()=>{
  select(row)
  if(innerWidth<=760)$('#prize').scrollIntoView({block:'nearest'})
 })
 filters.forEach((b,i)=>b.onclick=()=>{
  filters.forEach(v=>{v.classList.toggle('selected',v===b);v.setAttribute('aria-pressed',v===b)})
  rows.forEach((row,j)=>row.hidden=i===1?!achievements[j].rank:i===2?!!achievements[j].rank:false)
  select(rows.find(r=>!r.hidden))
 })
 filters[0].click()
}
if(field)catalogue()
else ({index:home,achievements:()=>{main.innerHTML=honours(true)},about:story,experience:story,projects:catalogue,project:detail,skills:skillsPage,resume,contact})[page]()
setupScope()
setupHonours()
startMotion()
