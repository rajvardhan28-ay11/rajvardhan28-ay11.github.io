const $=s=>document.querySelector(s), page=document.body.dataset.page, main=$('main')
const tabs={index:'Home',projects:'Projects',skills:'Skills',experience:'Experience',about:'About',contact:'Contact'}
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
 embedded:'I write firmware for an electric Formula Student car, from the first CAN message to the moment the car is ready to drive.',
 vlsi:'I take Verilog designs through synthesis and physical design, then use machine learning to find timing paths worth a closer look.',
 robotics:'I lead perception at Team Ojas Racing. My own robots follow lines and respond to hand gestures. My latest work explores what eye movements can tell a machine.'
}
function chapter(f,hero=false){
 const id=f.id
 return `<section class="chapter ${id} ${hero?'full':''}" id="${id}">
 <div class="wrap"><div class="chapter-copy">${tag(f.subtitle)}
 <${hero?'h1':'h2'}>${f.name.replace(' ','<br>')}<i>.</i></${hero?'h1':'h2'}>
 <p>${descriptions[id]}</p><div class="actions">${hero?link('#work','See projects','btn'):btn(id+'.html','Explore '+f.label)}${hero?link('skills.html?field='+id,'Skills','underline'):''}</div></div>
 <div class="visual">${scene(id)}</div></div></section>`
}
function strip(){
 return `<div class="strip">${fields.map(f=>link(f.id+'.html','<b class="flag"></b>'+f.name)).join('')}</div>`
}
function home(){
 const [first,...last]=profile.name.split(' ')
 main.innerHTML=`<section class="hero">
 <div class="poster"><img src="paddock.webp" alt="Screen print illustration of a Formula Student car against mountains and a red sun" fetchpriority="high"></div>
 <div class="wrap"><div class="identity">${tag('ECE · VIT Vellore')}
 ${title(first+'<br>'+last.join(' '))}
 <p>Electrical Principal Engineer &amp; Perception Lead<br>at <strong>Team Ojas Racing</strong></p>
 <div class="actions">${btn('projects.html','View projects','hot')}${social()}</div>
 </div><a class="scrollcue" href="#embedded"><span>↓</span> Scroll to explore</a></div>
 </section>${strip()}${fields.map(f=>chapter(f)).join('')}
 <section class="wrap pad">${tag('From the garage and the lab')}<div class="between"><h2>Selected work<i>.</i></h2>${btn('projects.html','All projects')}</div>
 ${cards(projects.slice(0,3))}</section>`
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
 main.innerHTML=(about?heading('About me · VIT Vellore','Rajvardhan<br>Singh',profile.intro,'robotics',btn('experience.html','Experience')):heading('From the track to the lab','Experience','','embedded'))+
 `<div class="wrap longread"><aside>${tag(about?'What drives me':'Track record')}<h2>${about?'Inside the<br>garage':'My journey'}<i>.</i></h2>${scene(about?'embedded':'signal')}</aside>
 <div class="notes">${(about?[
 ['Team Ojas Racing','One message, three interfaces','Formula Student EV','When a reading changes on our dashboard, I can follow it back through the Nextion display, a UART connection, the ESP32, SPI and the STM32 reading the CAN bus. As Electrical Principal Engineer and Perception Lead, I work across that entire chain.','project.html?id=hmi'],
 ['Perception','Reading movement','Robotics','A raised finger, an infrared reflection and a tiny voltage change around the eye are three very different signals. I’ve used them to steer a car, follow a line and estimate gaze. I also work with ROS 2, URDF, Gazebo, SLAM and navigation.','robotics.html'],
 ['Digital design','From pixels to hardware','VLSI','For my CNN accelerator, I broke digit recognition down into the operations a circuit needs to perform on each clock. In a separate timing project, I used OpenSTA results to study which paths miss their deadlines.','vlsi.html'],
 experience[2]
 ]:experience).map(([org,role,date,copy,url],i)=>`<section><small>${num(i+1)} / ${date}</small><h3>${org}</h3><strong>${role}</strong><p>${copy}</p>${url?link(url,(url.startsWith('http')?'Course':'Explore')+'','underline'):''}</section>`).join('')}</div></div>`
}
function contact(){
 main.innerHTML=heading('Contact · Vellore, India','Let’s talk','For internships, project collaborations or a conversation about race electronics.','signal',btn('mailto:'+profile.email,'Write an email','hot'))+
 `<div class="wrap listings">${[socials[2],socials[1],socials[0],[profile.github2,'More on GitHub']].map(([url,n])=>link(url,`<small>${n}</small><b>${url.replace('mailto:','').replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'')}</b><span class="external"></span>`,'anim')).join('')}</div>`
}
function resume(){
 main.innerHTML=heading('Documents · PDF','Résumés','Choose the version that matches your field.','embedded')+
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
if(field)catalogue()
else ({index:home,about:story,experience:story,projects:catalogue,project:detail,skills:skillsPage,resume,contact})[page]()
startMotion()
