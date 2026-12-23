// Interactive proportional steering example for project.html?id=line.
// The physical robot uses PID. Here the I and D terms are held at zero.
// Offsets and wheel commands are illustrative, not measured robot data.
function lineDemo(){
 const panel=$('#demo'), controls=$('#controls')
 controls.innerHTML=`<div class="track-control">
 <label for="offset">Line position</label>
 <input id="offset" type="range" min="-100" max="100" step="5" value="-40">
 <button type="button">Centre</button></div><output for="offset"></output>`
 const slider=$('#offset')
 function draw(){
  const error=Number(slider.value)
  const shift=error*1.45
  const correction=Math.round(error*0.35)
  const speeds=[55+correction,55-correction]
  const wheels=speeds.map((speed,i)=>{
   const x=28+206*i
   return txt(x+79,174,(i?'RIGHT':'LEFT')+'  '+speed+'%',16)+
    rect(x,189,158,14,'#243337')+rect(x,189,speed*1.58,14,'#8de6de','#8de6de')
  }).join('')
  const sensors=repeat(9,i=>{
   const x=210+(i-4)*36
   return dot(x,100,10,Math.abs(x-210-shift)<22?'#ff6040':'#526569')
  })
  panel.innerHTML=`<svg viewBox="0 0 420 235" aria-hidden="true">
    ${rect(0,0,420,235,'#12252c','#12252c')}
    ${path('M210 10V143','#779096',1)}
    ${path('M'+(210+shift)+' 0V145',white,40)}
    ${rect(42,80,336,40,'#162126','#96aba9')}${sensors}${wheels}
   </svg>`
  slider.setAttribute('aria-valuetext',error?Math.abs(error)+'% '+(error<0?'left':'right'):'Centred')
  controls.querySelector('output').textContent=(error===0?'Straight':error<0?'Steer left':'Steer right')+
   ' · L '+speeds[0]+'% · R '+speeds[1]+'%'
 }
 slider.oninput=draw
 controls.querySelector('button').onclick=()=>{slider.value=0;draw()}
 draw()
}
