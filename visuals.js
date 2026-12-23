const orange='#ff553b',white='#fff5e7'
const path=(d,c=white,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`
const dot=(x,y,r=5,c=orange)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const rect=(x,y,w,h,c,outline='#b49e88')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}" stroke="${outline}"/>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const txt=(x,y,s,z=14,c=white)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" font-family="monospace" text-anchor="middle">${s}</text>`
const sample=[1,1,0,0,0,1,1,1,0,0,0,1,1,1,0,0,0,1,1,1,0,0,0,1,1],kernel=[1,0,-1,1,0,-1,1,0,-1]
function sum(i){return kernel.reduce((s,k,j)=>s+k*sample[(Math.floor(i/3)+Math.floor(j/3))*5+(i%3)+j%3],0)}
function art(id,step=0){
 let s=''
 if(id==='board')return '<img alt="Microcontroller board illustration" src="board.webp">'
 if(id==='can'){
  // A conceptual view of the vehicle network, independent of the racing animation.
  const nodes=['Rear ECU','BMS','STM32H7']
  s=repeat(21,i=>path('M'+i*21+' 0v235','#202d31',1))+
    repeat(12,i=>path('M0 '+i*21+'h420','#202d31',1))+
    txt(210,41,'VEHICLE CAN BUS',19)+
    path('M26 156H394',orange,3)+path('M26 178H394','#80d9cd',3)+
    repeat(3,i=>{
     const x=78+132*i
     return path('M'+(x-6)+' 119V156',orange,2)+path('M'+(x+6)+' 119V178','#80d9cd',2)+
       rect(x-51,72,102,47,'#1e292d')+txt(x,101,nodes[i],16)+
       dot(x-6,156,5)+dot(x+6,178,5,'#80d9cd')
    })+txt(128,214,'CAN H',14,orange)+txt(292,214,'CAN L',14,'#80d9cd')
 }
 if(id==='timing')s=repeat(8,i=>path('M'+(48+i*50)+' 28v197','#48372d',1))+repeat(4,i=>path('M35 '+(58+i*48)+'h360','#48372d',1))+dot(124,115,78,orange)+`<circle cx="124" cy="115" r="78" fill="none" stroke="#fff6e3" stroke-width="9" stroke-dasharray="8 490" transform="rotate(-90 124 115)"/>`+dot(124,115,69,'#141311')+txt(124,122,'98.35%',28)+txt(298,96,'417 / 424',26)+txt(298,124,'slack signs correct')+txt(298,160,'4.265 ps MAE',17,orange)
 if(id==='hand')s=[[167,168,127,147,104,117],[181,121,156,82,145,47,136,23],[210,111,204,72,201,44,198,13],[245,115,253,76,260,48,264,25],[275,135,295,111,305,87,315,69]].map(a=>path('M220 216L'+a.join(' '))+repeat(a.length/2,k=>dot(a[2*k],a[k*2+1]))).join('')+path('M167 168L181 121 210 111 245 115 275 135M65 57V18H104M315 18H354V57M65 180V219H104M315 219H354V180')+dot(220,216)
 if(id==='wave'||id==='brain')s=repeat(3,k=>path('M15 '+(55+k*62)+repeat(389,x=>' L'+(15+x)+' '+(55+k*62+(id==='wave'?Math.sin(x*2.8+k)*Math.cos(x*.31)*Math.pow(Math.sin(x*.025+k),4)*36:Math.sin(x*.14+k)*14+Math.cos(x*.5)*5+Math.sin(x*2)*4))),k===1?orange:white,1.4))
 if(id==='cnn'){
 const matrix=(x,y,n,get,hi)=>repeat(n*n,j=>{let a=x+(j%n)*26,b=y+Math.floor(j/n)*26,v=get(j);return rect(a,b,24,24,hi(j)?'#a13a16':'#19191b')+txt(a+12,b+17,v)})
 s=matrix(16,50,5,j=>sample[j],j=>j%5>=step%3&&j%5<step%3+3&&Math.floor(j/5)>=Math.floor(step/3)&&Math.floor(j/5)<Math.floor(step/3)+3)+matrix(181,76,3,j=>kernel[j],()=>false)+matrix(304,76,3,j=>j<=step?sum(j):'',j=>j===step)+txt(79,204,'Input')+txt(220,204,'Filter')+txt(343,204,'Output')+txt(162,120,'×',20)+txt(280,120,'=',20)
 }
 if(id==='lights')s=repeat(4,k=>rect(30+k*96,19,72,174,'#151618')+repeat(3,i=>{
  const value=['GGRR','GYRR','GRGR','YRYR','RRRG','RRRY'][step][k]
  return dot(66+k*96,52+i*53,20,'RYG'[i]===value?['#ff503d','#ffc431','#64ef94'][i]:'#353437')
 })+txt(66+k*96,220,['M1','M2','MT','S'][k]))
 if(id==='line')s=path('M70 245C70 125 333 141 305 -15',white,46)+path('M70 245C70 125 333 141 305 -15','#8b7567',2)+'<g transform="translate(205 120) rotate(68)">'+rect(-40,-56,80,112,'#26211d')+rect(-54,-19,17,47,orange)+rect(37,-19,17,47,orange)+rect(-25,-19,50,47,'#433329')+repeat(7,k=>dot(k*10-30,-44,3))+'</g>'
 if(id==='battery')s=repeat(6,k=>rect(47+k*56,52,43,130,'#141414')+rect(59+k*56,45,19,7,white)+repeat(4,j=>rect(53+k*56,153-j*30,31,22,j===3&&k%2?'#333':orange)))
 if(id==='eog')s='<rect x="18" y="24" width="384" height="184" rx="8" fill="#121315" stroke="#48372d"/>'+path('M36 116H384', '#453e39',1)+path('M35 116 C58 116 64 74 77 76 S99 158 114 155 S135 110 147 115 S162 170 174 165 S192 90 207 94 S229 142 244 140 S268 76 283 80 S302 159 317 156 S340 106 354 112 S369 123 387 116',orange,2.4)+repeat(7,i=>path('M'+(54+i*52)+' 40v150','#453e39',1))+`<circle class="gaze-ring" cx="320" cy="72" r="22" fill="none" stroke="${white}" stroke-width="1.5"/>`+dot(320,72,5,orange)+txt(80,48,'HORIZONTAL',10,'#b49e88')+txt(80,195,'VERTICAL / CALIBRATED',10,'#b49e88')
 return `<svg viewBox="0 0 420 235" aria-hidden="true">${s}</svg>`
}
// Integer inference follows the ROM byte order and fixed-point operations of the reference model.
function predict(i){
 const {kernel,conv_bias,dense,dense_bias,pixels}=digits
 let scores=[...dense_bias], features=[], start=i*784
 for(let y=0;y<26;y+=2)for(let x=0;x<26;x+=2)for(let k=0;k<4;k++){
  let peak=0
  for(const offset of [0,1,28,29]){
   let z=conv_bias[k]
   for(let u=0;u<9;u++)z+=kernel[4*u+k]*pixels[start+offset+28*(y+Math.floor(u/3))+x+u%3]
   peak=Math.max(peak,Math.min(255,z>>8))
  }
  scores=scores.map((v,j)=>v+dense[features.length*10+j]*peak)
  features.push(peak)
 }
 return {scores,features,result:scores.indexOf(Math.max(...scores))}
}
function demoProject(id){
 const controls=$('#controls'),panel=$('#demo')
 function choices(names,update){
  controls.innerHTML='<div class="options">'+names.map(n=>'<button>'+n+'</button>').join('')+'</div><output></output>'
  const buttons=[...controls.querySelectorAll('button')]
  buttons.forEach((b,i)=>b.onclick=()=>{
   buttons.forEach(v=>v.setAttribute('aria-pressed',v===b))
   controls.querySelector('output').textContent=update(i)
  })
  buttons[0].click()
 }
 if(id==='line')lineDemo()
 if(id==='eog')gazeDemo(choices)
 if(id==='cnn')choices(Array.from({length:10},(_,i)=>i),i=>{
  let {features,result}=predict(i)
  const grid=(values,n,x,y,size,red)=>values.map((v,k)=>`<rect x="${x+k%n*size}" y="${y+Math.floor(k/n)*size}" width="${size}" height="${size}" fill="${red?'#ff6445':'white'}" opacity="${v/255}"/>`).join('')
  panel.innerHTML=`<svg viewBox="0 0 420 235" aria-hidden="true">${grid(digits.pixels.slice(i*784,i*784+784),28,15,25,6)}${repeat(4,k=>grid(features.filter((_,j)=>j%4===k).map(v=>Math.min(255,v*3)),13,210+k%2*90,25+Math.floor(k/2)*90,6,true))}${txt(99,214,'28 × 28 input')}${txt(295,214,'Pooled features')}</svg>`
  return `Sample ${i} → model prediction ${result} · ${result===i?'match':'mismatch'}`
 })
 if(id==='traffic')choices(['S1','S2','S3','S4','S5','S6'],i=>{
  panel.innerHTML=art('lights',i)
  return ['Main road through','Second main signal changes','Through and turning traffic','Through and turn signals change','Side road green','Side road yellow'][i]
 })
 if(id==='gesture')choices(['Fist','Index + middle','Open palm','Thumb + index','Thumb + pinky'],i=>{
  panel.innerHTML=art('hand')
  const fingers=[[],[1,2],[0,1,2,3,4],[0,1],[0,4]][i]
  panel.querySelectorAll('path').forEach((el,j)=>{if(j<5&&!fingers.includes(j))el.style.opacity=.13})
  panel.querySelectorAll('circle').forEach((el,j)=>{if(j<19&&!fingers.includes(Math.floor((j+1)/4)))el.style.opacity=.14})
  return 'UDP command → '+['STOP','FORWARD','BACKWARD','LEFT','RIGHT'][i]
 })
 const steps={
  ecu:[['Inputs','RFE','RUN'],['Check TSMS, brake / interlock, shutdown status and R2D','Enable RFE and start the delay','Request RUN after 500 ms in the H723 sequence']],
  hmi:[['FDCAN','SPI','UART'],['STM32H7 receives the CAN frames','STM32H7 exchanges telemetry with ESP32','ESP32 sends display updates to Nextion']],
  mpp:[['Receive','Decode','Report'],['Listen for CAN frames from up to four packs','Read voltage, charge, health and fault fields','Print pack status through the serial interface']]
 }
 if(steps[id])choices(steps[id][0],i=>steps[id][1][i])
}
