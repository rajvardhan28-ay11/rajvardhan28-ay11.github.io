// Browser visualization for project.html?id=hmi. No live telemetry or device connection.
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
