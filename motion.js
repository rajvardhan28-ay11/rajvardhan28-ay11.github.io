// Original canvas scenes. All geometry uses the same 900 x 600 drawing surface.
const ink='#171817', paper='#f6f3e9', red='#ec3825', blue='#2450bc'
const PI=Math.PI
function studio(canvas,mode){
 const c=canvas.getContext('2d')
 let frame=0,w,h,s,phase=0,last=0,px=0,py=0,aimX=0,aimY=0,inView=false
 const line=(a,col=ink,width=2)=>{
  c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
  c.lineWidth=width;c.strokeStyle=col;c.stroke()
 }
 const fill=(d,col=ink,stroke,weight=2)=>{
  let p=new Path2D(d);c.fillStyle=col;c.fill(p)
  if(stroke){c.strokeStyle=stroke;c.lineWidth=weight;c.stroke(p)}
 }
 function circle(x,y,r,col,stroke,weight=2){
  c.beginPath();c.arc(x,y,r,0,PI*2);c.fillStyle=col;c.fill()
  if(stroke){c.strokeStyle=stroke;c.lineWidth=weight;c.stroke()}
 }
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function word(label,x,y,size=16,color=ink){
  c.fillStyle=color;c.font='bold '+size+'px monospace';c.fillText(label,x,y)
 }
 const local=(x,y,angle,fn)=>{c.save();c.translate(x,y);c.rotate(angle);fn();c.restore()}
 function wheel(x,r,t){
  local(x,423-r,t,()=>{
   circle(0,0,r,ink)
   for(let j=0;j<12;j++)local(0,0,j*PI/6,()=>{
    box(-2,-r+2,4,6,'#474543')
    if(j%3===0)box(0,-r+13,28,4,paper)
   })
   circle(0,0,r*.64,'#595953',paper,2);circle(0,0,r*.53,ink)
   for(let j=0;j<9;j++)local(0,0,j*PI*2/9,()=>{
    fill('M-5 0L-8 -39L3 -41L5 0Z','#aaa79e')
   })
   circle(0,0,16,ink);circle(0,0,10,red);circle(0,0,4,paper)
  })
 }
 function race(t,q){
  circle(602,237,192,red)
  for(let i=0;i<2;i++){
   let v= ((t*(i+1)*33+q*400)%900)
   for(let off of [-900,0,900])local(v+off,0,0,()=>{
    const col=i?'#b3b1a8':'#d4d0c5'
    fill(i?'M0 318L120 275L187 307L360 242L398 263L542 193L602 244L624 236L781 309L853 290L900 318V390H0Z':'M0 267L163 217L241 236L349 149L386 173L425 160L481 211L656 120L735 192L799 187L900 267V372H0Z',col)
   })
  }
  box(-500,370,1900,235,paper);box(-500,423,1900,4,ink)
  for(let i=0;i<56;i++){
    let y=431+i*3.7,x=((i*179+t*(160+i*21)+q*2000)%1500)-420
    box(x,y,20+(i*43)%310,i%7?1:4,i%5?'#89867b':red)
  }
  for(let i=0;i<8;i++)box(765+(i*93+t*340)%270,260+i*18,200,2,ink)
  local(8+28*Math.sin(t*.8)-q*24,Math.sin(t*29)*1,0,()=>{
   fill('M72 411L780 409L826 420L57 421Z',ink)
   fill('M84 396L113 351L265 320L370 283L476 276L502 187L520 185L573 287L743 271L798 366L717 397L315 404L227 372Z',ink)
   fill('M489 277L510 205L553 282Z',paper)
   fill('M705 296L750 238L753 203L771 202L775 276L752 308Z',ink)
   fill('M673 180L833 176L809 247L700 241Z',ink)
   fill('M685 191L826 184L814 203L691 207Z',red)
   word('ELECTRIC',713,230,17,paper)
   circle(446,261,35,ink);circle(446,259,30,paper)
   fill('M411 252L453 253L437 271L411 266Z',ink)
   fill('M289 316L394 268L423 287L532 278L581 229L700 274L626 382L273 384Z',paper,ink,5)
   fill('M295 380L349 319L536 300L575 245L661 266L562 360L505 389Z',red)
   fill('M362 377L444 342L626 295L649 305L576 375L484 390Z',ink)
   fill('M329 387L380 343L521 322L491 377Z',paper)
   fill('M78 369L146 335L339 301L300 341L115 381Z',paper,ink,4)
   fill('M74 362L133 335L283 322L130 353Z',red)
   fill('M48 376L144 385L165 416L45 412Z',ink)
   box(51,394,81,6,red);box(314,393,296,8,red)
   word('OJAS',391,369,27);word('FORMULA STUDENT',527,323,10,paper)
   for(let i=0;i<6;i++)line([[568+i*9,266],[559+i*9,284]],ink,3)
   wheel(226,78,-t*7-q*9);wheel(706,85,-t*7-q*9)
  })
 }
 function chip(t,q){
  const teal='#8ae9fa',copper='#ff8056',glow='#67bcdb'
  const rot=.65+px*.26+Math.sin(t*.25)*.09+q*.45
  const project=(x,y,z=0)=>[458+Math.cos(rot)*x-Math.sin(rot)*y,348+(.48+py*.12)*(Math.sin(rot)*x+Math.cos(rot)*y)-z]
  function surface(x,y,a,b,z,col,edge){
   let p=[project(x,y,z),project(x+a,y,z),project(x+a,y+b,z),project(x,y+b,z)]
   c.beginPath();p.forEach(v=>c.lineTo(...v));c.closePath();c.fillStyle=col;c.fill()
   if(edge)line([...p,p[0]],edge,1.3)
  }
  for(let i=-14;i<=14;i++){
   line([project(-1300,i*52),project(1300,i*52)],'#8ae9fa15',1)
   line([project(i*52,-1300),project(i*52,1300)],'#8ae9fa15',1)
  }
  for(let j=0;j<4;j++)for(let i=-13;i<=13;i++){
   let k=i*13,ang=PI*j/2
   let point=(a,b)=>project(a*Math.cos(ang)-b*Math.sin(ang),a*Math.sin(ang)+b*Math.cos(ang))
   let r=240+(i+13)%5*17
   let points=[point(190,k),point(r,k),point(r+Math.abs(i)*10,k*1.76),point(1300,k*1.76)]
   line(points,i%4?'#235060':'#653c33',1.5)
   c.setLineDash([14,540]);c.lineDashOffset=-t*95-i*51-q*450
   line(points,i%4?teal:copper,2.4);c.setLineDash([])
   circle(...points[1],2.3,i%4?glow:copper)
  }
  let lift=30+q*69+8*Math.sin(t*1.1)
  for(let i=-12;i<=12;i++)for(let j of [-1,1]){
   for(let [a,b] of [[i*14,186*j],[186*j,i*14]])line([project(a,b),project(a,b,22)],'#ffc27d',5)
  }
  for(let [size,z,color] of [[400,30,'#194652'],[346,42+lift,'#142e3e'],[268,56+lift*2,'#113549']]){
   let o=-size/2
   for(let d=13;d>0;d-=2)surface(o,o,size,size,z-d,'#071923',d===13?glow:null)
   surface(o,o,size,size,z,color,teal)
   if(size!==268)for(let i=0;i<23;i++){
    surface(o+9+i*size/24,o+size-12,7,7,z+1,copper)
    surface(o+size-12,o+9+i*size/24,7,7,z+1,copper)
   }
  }
  let z=57+lift*2
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   let x=-128+i*32,y=-128+j*32
   let active=(i+j+Math.floor(t*3))%11===0
   surface(x,y,29,29,z,active?copper:['#216287','#154864','#297e97','#9c5539'][(i*3+j*j)%4])
   for(let a=1;a<6;a++)line([project(x+3,y+a*4,z),project(x+25,y+a*4,z)],'#f3fafe7a',.75)
  }
  surface(-58,-58,116,116,z+1,'#101f29',teal)
  local(...project(0,0,z+1),Math.atan(Math.tan(rot)*.48),()=>word('RTL',-30,8,32,teal))
 }
 function robot(t,q){
  const cream='#f6f3e9'
  for(let i=0;i<25;i++){
   line([[0,32*i],[940,32*i]],'#234b9619',1)
   line([[i*40,0],[i*40,620]],'#234b9619',1)
  }
  let x=347+px*195+Math.cos(t*.87)*80,y=236+py*114+Math.sin(t*1.65)*54+q*72
  let baseX=619,baseY=448,dx=x-baseX,dy=y-baseY,L=224,M=218
  let B=-Math.acos(Math.min(1,Math.max(-1,(dx*dx+dy*dy-L*L-M*M)/(2*L*M))))
  let A=Math.atan2(dy,dx)-Math.atan2(M*Math.sin(B),L+M*Math.cos(B))
  let ex=baseX+Math.cos(A)*L,ey=baseY+Math.sin(A)*L
  let fx=ex+M*Math.cos(A+B),fy=ey+M*Math.sin(A+B)
  circle(baseX,baseY,403,'transparent','#2049b13d',2)
  c.setLineDash([5,9]);line([[fx,0],[fx,590]],blue,1);line([[0,fy+75],[900,fy+75]],blue,1);c.setLineDash([])
  fill('M467 538L502 465H733L768 538Z',ink);box(440,534,349,17,ink)
  box(513,475,214,44,blue);word('ROS 2',584,505,21,cream)
  function joint(x,y,r){
   circle(x,y,r,ink);circle(x,y,r-5,cream);circle(x,y,r*.73,blue)
   circle(x,y,r*.4,ink);circle(x,y,r*.26,cream)
   for(let i=0;i<8;i++)circle(x+Math.cos(i*PI/4)*r*.59,y+Math.sin(i*PI/4)*r*.59,2,cream)
  }
  function arm(x,y,a,length){
   local(x,y,a,()=>{
    fill('M0 -46L'+length+' -31V31L0 46Z',cream,ink,5)
    box(30,-24,length-56,44,blue)
    for(let i=0;i<9;i++)line([[64+i*9,-15],[58+i*9,10]],cream,2)
    line([[0,51],[61,64],[length-36,45],[length,26]],ink,8)
   })
  }
  arm(baseX,baseY,A,L);arm(ex,ey,A+B,M)
  joint(baseX,baseY,76);joint(ex,ey,56);joint(fx,fy,38)
  for(let j of [-1,1])line([[fx+j*13,fy+33],[fx+j*32,fy+52],[fx+j*19,fy+89]],ink,10)
  circle(fx,fy+76,14,red);circle(fx,fy+76,26+Math.sin(t*3)*6,'transparent',red)
 }
 function signal(t,q){
  for(let j=0;j<16;j++){
   let points=[]
   for(let x=-500;x<1500;x+=4){
    const k=(x-430-j*5)/145
    points.push([x,160+18*j+115*Math.exp(-k*k)*Math.sin(x*.044+j*.18-t*2-q*9)])
   }
   line(points,j%4===0?red:ink,1.9)
  }
 }
 function paint(time){
  let r=canvas.getBoundingClientRect()
  if(!r.width||!r.height)return
  let d=Math.min(2,devicePixelRatio||1)
  w=r.width;h=r.height;s=Math.min(w/900,h/600)
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
   canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  }
  c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
  c.translate((w-900*s)/2,(h-600*s)/2);c.scale(s,s)
  const q=motionOff()?0:Math.min(1,Math.max(0,(innerHeight*.4-r.top)/innerHeight))
  px+=(aimX-px)*.09;py+=(aimY-py)*.09
  if(!motionOff())phase+=Math.min(.05,(time-last)/1000)
  last=time
  ;({embedded:race,vlsi:chip,robotics:robot,signal})[mode](phase,q)
 }
 function queue(){if(!frame&&!motionOff())frame=requestAnimationFrame(loop)}
 function loop(now){
  frame=0
  if(!inView)return
  if(now-last>31)paint(now)
  queue()
 }
 canvas.onpointermove=e=>{let r=canvas.getBoundingClientRect();aimX=2*(e.clientX-r.left)/r.width-1;aimY=2*(e.clientY-r.top)/r.height-1}
 canvas.onpointerleave=()=>{aimX=aimY=0}
 new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(inView){paint(performance.now());queue()}}).observe(canvas)
 new ResizeObserver(()=>paint(performance.now())).observe(canvas)
 window.addEventListener('motionchange',()=>{if(inView){paint(performance.now());queue()}})
}
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
try{const setting=sessionStorage.getItem('motion');if(setting)paused=setting==='off'}catch{}
const motionOff=()=>paused
function startMotion(){
 document.querySelectorAll('canvas[data-scene]').forEach(el=>studio(el,el.dataset.scene))
 const toggle=document.querySelector('#pause')
 function sync(){
  toggle.innerHTML=paused?'<svg width="15" viewBox="0 0 16 16"><path fill="currentColor" d="M3 1L15 8 3 15Z"/></svg>':'<svg width="14" viewBox="0 0 16 16"><path fill="currentColor" d="M3 1h3v14H3zM10 1h3v14h-3z"/></svg>'
  toggle.title=paused?'Play motion':'Pause motion'
  toggle.setAttribute('aria-label',toggle.title)
  document.body.classList.toggle('paused',paused)
  window.dispatchEvent(new Event('motionchange'))
 }
 toggle.onclick=()=>{paused=!paused;sync();move();try{sessionStorage.setItem('motion',paused?'off':'on')}catch{}}
 sync()
 let reveal=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting)e.target.classList.add('shown')}),{threshold:.06})
 document.querySelectorAll('.anim,.notes section,.chapter').forEach(e=>{e.classList.add('enter');reveal.observe(e)})
 function move(){
  document.body.style.setProperty('--scroll',paused?0:Math.min(1,scrollY/innerHeight))
  document.body.style.setProperty('--progress',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
 }
 addEventListener('scroll',move,{passive:true});move()
}
