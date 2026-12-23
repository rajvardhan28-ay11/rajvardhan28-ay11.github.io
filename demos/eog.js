// Plot the reported mean absolute errors from the six-participant evaluation.
// This compares existing results. It does not run the gaze model or read sensor data.
function gazeDemo(choices){
 const before=[3.265,2.167], after=[2.283,1.814]
 choices(['Before calibration','After 20 targets'],index=>{
  const values=index?after:before
  const bars=values.map((value,i)=>{
   const y=36+i*92
   return txt(80,y,i?'VERTICAL':'HORIZONTAL',15)+txt(350,y,value.toFixed(3)+'°',18,'#92e6dd')+
    rect(28,y+14,364,23,'#243942','#243942')+
    rect(28,y+14,value*91,23,i?'#ff785b':'#92e6dd','none')+
    path('M'+(28+before[i]*91)+' '+(y+9)+'v33',white,2)
  }).join('')
  $('.feature #demo').innerHTML=`<svg viewBox="0 0 420 235" role="img" aria-label="Mean absolute gaze error in degrees. Horizontal ${values[0]}, vertical ${values[1]}">
   ${rect(0,0,420,235,'#12252c','none')}${bars}
   ${txt(210,210,'0 – 4°  /  WHITE MARK = BASELINE',13)}
   </svg>`
  const reduction=i=>Math.round(100*(before[i]-after[i])/before[i])
  return index?'Error fell '+reduction(0)+'% horizontally and '+reduction(1)+'% vertically':'Mean absolute error · lower is better'
 })
}
