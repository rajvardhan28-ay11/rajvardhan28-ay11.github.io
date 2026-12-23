function skillsPage(){
 main.innerHTML=`<div class="wrap skills">
 <div class="between"><div>${tag('Tools & techniques')}${title('Skill map')}</div>
 <input type="search" aria-label="Search skills" placeholder="Search all skills"></div>
 <div class="filters">${fields.map(f=>`<button data-field="${f.id}">${f.label}</button>`).join('')}</div>
 <div class="skill-layout"><div id="graph"></div><aside id="focus"></aside></div><div id="list"></div>
 </div>`
 const search=$('input'), buttons=[...document.querySelectorAll('[data-field]')]
 let current=fields.find(f=>f.id===query.get('field'))||fields[0]
 function focus(f,g,name){
  const p=projects.find(p=>p.id===g?.[1])
  $('#focus').innerHTML=`${tag(g?g[0]:f.subtitle)}<h3>${name||f.name}</h3><p>${g?g.slice(2).join(' · '):f.summary}</p>
  ${p?btn('project.html?id='+p.id,p.title):btn(f.id+'.html','Explore '+f.label)}`
 }
 function draw(f){
  current=f
  buttons.forEach(b=>b.classList.toggle('selected',b.dataset.field===f.id))
  focus(f)
  const nodes=[],groups=f.groups
  const total=groups.reduce((n,g)=>n+g.length-1,0),step=2*Math.PI/total
  let n=0
  const point=(r,t)=>[455+Math.cos(t)*r,436+Math.sin(t)*r]
  let result=groups.map(g=>{
   const skills=g.slice(2),angle=(n+(skills.length-1)/2)*step
   const [x,y]=point(169,angle), label=g[0]
   let leaves=skills.map(s=>{
    const theta=n++*step,left=Math.cos(theta)<0,[a,b]=point(280,theta)
    nodes.push([g,s])
    return `<g class="leaf" data-node="${nodes.length-1}" role="button" tabindex="0" aria-label="${s}">
     <path d="M${x} ${y} C${point(232,angle)} ${point(215,theta)} ${a} ${b}" fill="none" stroke="currentColor"/>
     <circle cx="${a}" cy="${b}" r="7" fill="currentColor"/>
     <text transform="translate(${a} ${b}) rotate(${theta*180/Math.PI+(left?180:0)})" x="${left?-15:15}" y="6" text-anchor="${left?'end':'start'}">${s}</text></g>`
   }).join('')
   n++
   return `<g class="branch"><path d="M455 436L${x} ${y}" stroke="currentColor" stroke-width="2"/>${leaves}<g class="hub" data-group="${groups.indexOf(g)}" role="button" tabindex="0" aria-label="${label}"><rect x="${x-77}" y="${y-16}" width="154" height="32" rx="16" fill="currentColor"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="white" font-size="15">${label}</text></g></g>`
  }).join('')
  $('#graph').innerHTML=`<svg viewBox="${innerWidth<701?'145 130 620 612':'0 0 910 872'}" style="color:${f.color}">${result}<circle cx="455" cy="436" r="55" fill="#171817"/><g class="spin">${repeat(20,i=>`<ellipse cx="455" cy="436" rx="45" ry="21" transform="rotate(${9*i} 455 436)" stroke="#fff" stroke-width=".75" fill="none"/>`)}</g></svg>`
  document.querySelectorAll('.leaf').forEach(el=>{
   el.onclick=()=>{
    document.querySelectorAll('.leaf').forEach(l=>l.classList.toggle('chosen',l===el))
    focus(f,...nodes[el.dataset.node])
    if(innerWidth<800)$('#focus').scrollIntoView({block:'nearest'})
   }
   el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}}
  })
  document.querySelectorAll('.hub').forEach(el=>{
   el.onclick=()=>{
    const g=groups[+el.dataset.group]
    focus(f,g,g[0])
    const box=document.createElement('div')
    box.className='cluster'
    for(const skill of g.slice(2)){
     const button=document.createElement('button')
     button.textContent=skill
     button.onclick=()=>{ $('#focus h3').textContent=skill }
     box.append(button)
    }
    $('#focus p').replaceWith(box)
    if(innerWidth<800)$('#focus').scrollIntoView({block:'nearest'})
   }
   el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}}
  })
  list()
 }
 function list(){
  const q=search.value.toLowerCase().trim()
  $('.skill-layout').hidden=!!q
  $('#list').innerHTML=(q?fields:[current]).map(f=>f.groups.map(g=>{
   const skills=g.slice(2).filter(s=>[s,g[0],f.name].join(' ').toLowerCase().includes(q))
   if(!skills.length)return ''
   const u=projects.some(p=>p.id===g[1])?'project.html?id='+g[1]:f.id+'.html'
   return `<div><small>${f.label} / ${g[0]}</small>${skills.map(s=>link(u,s)).join('')}</div>`
  }).join('')).join('')||'<p>No skill matches your search.</p>'
 }
 buttons.forEach((b,i)=>b.onclick=()=>{search.value='';draw(fields[i])})
 matchMedia('(max-width:700px)').addEventListener('change',()=>draw(current))
 search.oninput=list
 draw(current)
}
