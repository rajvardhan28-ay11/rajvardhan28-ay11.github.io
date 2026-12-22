function skillsPage(){
 main.innerHTML=`<div class="wrap skills-lab">
  <div class="lab-heading"><div>${tag('Engineering toolkit')}<h1>How I build<i>.</i></h1><p>Choose a domain to explore the tools, workflows and systems I use.</p></div>
  <input type="search" id="skillSearch" placeholder="Search a skill">
  </div>
  <div class="lab-filters">${fields.map((f,i)=>`<button class="${i===0?'selected':''}" style="--field:${f.color}" data-field="${f.id}"><span>0${i+1}</span>${f.name}</button>`).join('')}</div>
  <div class="lab-layout"><div id="skillGroups" class="skill-groups"></div><aside id="skillDetail" class="skill-detail"></aside></div>
 </div>`
 const search=$('#skillSearch'),detail=$('#skillDetail')
 function render(id,term=''){
  const f=fields.find(v=>v.id===id)
  const query=term.toLowerCase()
  const pipeline=f.id==='embedded'?['Sensors','CAN / SPI','STM32','Vehicle output']:f.id==='vlsi'?['RTL','Simulation','Synthesis','STA / GDSII']:['Sensors','Perception','Planning','Control']
  const groups=f.groups.map(([topic,p,...skills])=>{
   const filtered=skills.filter(s=>!query||s.toLowerCase().includes(query)||topic.toLowerCase().includes(query))
   if(!filtered.length)return ''
   const project=projects.find(v=>v.id===p)
   return `<article class="skill-group" style="--field:${f.color}" data-project="${p}">
    <button class="skill-topic"><span>${topic}</span><b>+</b></button>
    <div class="skill-tags">${filtered.map(s=>`<button data-skill="${s}">${s}</button>`).join('')}</div>
    ${project?`<a class="skill-project" href="project.html?id=${project.id}">Built in · ${project.title} <span>↗</span></a>`:''}
   </article>`
  }).join('')
  $('#skillGroups').innerHTML=groups||`<div class="no-skills">No matching skill. Try <button data-example="Verilog">Verilog</button>, <button data-example="CAN">CAN</button> or <button data-example="OpenCV">OpenCV</button>.</div>`
  detail.innerHTML=`<small>${f.label} / Focus</small><h2>${f.name}</h2><p>${f.summary}</p><img src="${f.image}" alt="${f.name} illustration"><div class="lab-pipeline">${pipeline.map((v,i)=>`<span>${v}</span>${i<pipeline.length-1?'<i>→</i>':''}`).join('')}</div><a class="btn outline" href="${f.id}.html">View domain projects</a>`
  document.querySelectorAll('[data-example]').forEach(b=>b.onclick=()=>{search.value=b.dataset.example;render(id,search.value)})
  document.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>{
   document.querySelectorAll('[data-skill]').forEach(v=>v.classList.remove('active'))
   b.classList.add('active')
   detail.querySelector('h2').textContent=b.dataset.skill
   detail.querySelector('p').textContent=`Applied within ${f.name}, with project context and hands-on implementation experience.`
  })
 }
 document.querySelectorAll('[data-field]').forEach((button,i)=>{
  button.onclick=()=>{
   document.querySelectorAll('[data-field]').forEach(v=>v.classList.remove('selected'))
   button.classList.add('selected')
   render(button.dataset.field,search.value)
  }
 })
 search.oninput=()=>render(document.querySelector('[data-field].selected').dataset.field,search.value)
 const start=fields.findIndex(f=>f.id===new URLSearchParams(location.search).get('field'))
 if(start>=0)document.querySelectorAll('[data-field]')[start].click()
 else render(fields[0].id)
}
