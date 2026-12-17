// Two poses per diagram. Each panel uses a 200 × 200 coordinate space.
function movementImage(id, cues) {
  if(cues[id] && id!=='opposition'){
    return {cue:cues[id],html:`<img src="movements/${id}.webp" alt="${cues[id]}">`}
  }
  const line=(d,color='#94adc5',width=12)=>
    `<path d="${d}" stroke="${color}" stroke-width="${width}"/>`
  const active=(d,width=14)=>line(d,'#70ead3',width)
  const joint=(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="#ffd081"/>`
  const rotate=(shape,x,y,a)=>`<g transform="rotate(${a} ${x} ${y})">${shape}</g>`
  const back=line('M100 62V174 M38 169V77Q38 57 80 55H120Q162 57 162 77V169',undefined,5)+
    '<circle cx="100" cy="29" r="18" stroke="#94adc5" stroke-width="5"/>'
  function blades(offset,angle=0){
    const blade=rotate(active('M'+(72-offset)+' 76 l-29 5 23 45 Z',6),58-offset,96,angle)
    return back+blade+`<g transform="translate(200 0) scale(-1 1)">${blade}</g>`
  }
  const torso=line('M70 171V70H130V171 M73 71V168',undefined,9)+
    '<circle cx="100" cy="38" r="20" stroke="#94adc5" stroke-width="7"/>'
  const top='<ellipse cx="91" cy="133" rx="59" ry="31" stroke="#94adc5" stroke-width="6"/>'+
    '<circle cx="91" cy="129" r="23" fill="#415a72"/>'+line('M91 106V99',undefined,7)
  const arm=a=>top+rotate(active('M151 119V35'),151,119,a)+joint(151,119)
  const wrist=a=>line('M100 181V117',undefined,32)+rotate(
    active('M100 117V69',33)+active('M85 73V33 M95 73V22 M105 73V30 M115 73V42 M87 94L66 67',8),100,117,a)+joint(100,117)
  const finger=(d,x,thumb=false)=>line('M15 89H65',undefined,27)+
    (x>65?line('M65 89H'+x,undefined,12):'')+active(d)+joint(x,89)
  const straight='M65 89H179'
  const bent='M65 89L114 154H177'
  const thumbStraight='M65 89H155'
  const thumbBent='M107 89L126 132'
  function hand(thumb,little='M150 92V46',detail=''){
    return line('M88 164L73 90H150L141 164Z',undefined,15)+
      line('M74 90V32 M100 90V19 M126 90V29',undefined,16)+
      line(little,little.startsWith('M150 92V')?'#94adc5':'#70ead3',15)+active(thumb)+detail
  }
  const open='M83 144L34 88'
  const contact='M83 144Q102 106 132 93'
  const tucked='M150 92Q150 122 132 93'
  const side=line('M28 133H174',undefined,27)
  const diagrams={
    protract:['Back view: slide the shoulder blades away from the spine.',blades(-10),blades(10)],
    retract:['Back view: draw the shoulder blades toward the spine.',blades(10),blades(-10)],
    rotate:['Back view: the lower tips of the shoulder blades swing outward.',blades(0),blades(0,42)],
    depress:['Front view: lower the outer end of the collarbone.',torso+active('M100 69L156 60'),torso+active('M100 69L156 89')],
    adduct:['Front view: bring the raised arm down toward the side.',torso+active('M130 70H190'),torso+active('M130 70L145 171')],
    internal:['View from above, facing up the page. Keep the elbow at the side and turn the forearm inward.',arm(0),arm(-78)],
    external:['View from above, facing up the page. Rotate the bent arm outward, keeping the elbow at the side.',arm(-70),arm(22)],
    radialShift:['Palm down, right hand. Tilt the wrist toward the thumb.',wrist(0),wrist(-25)],
    ulnarShift:['Palm down, right hand. Tilt the wrist toward the little finger.',wrist(0),wrist(25)],
    pip:['Side view: bend the middle finger joint toward the palm.',finger('M110 89H179',110),finger('M110 89L122 155',110)],
    dip:['Side view: bend the fingertip at the last joint.',finger('M147 89H179',147),finger('M147 89L155 120',147)],
    knuckle:['Side view: straighten the finger at the knuckle.',finger(bent,65),finger(straight,65)],
    curl:['Bend at the knuckle while keeping the two finger joints straight.',finger(straight,65),finger(bent,65)],
    thumbTip:['Bend the tip of the thumb at its end joint.',finger('M107 89H155',107,true),finger(thumbBent,107,true)],
    thumbOpen:['Straighten the end joint of the thumb.',finger(thumbBent,107,true),finger('M107 89H155',107,true)],
    thumbBend:['Bend the thumb at its knuckle, closer to the palm.',finger(thumbStraight,65,true),finger('M65 89L123 154',65,true)],
    thumbMcp:['Straighten the thumb at its knuckle.',finger('M65 89L123 154',65,true),finger(thumbStraight,65,true)],
    opposition:['Bring the thumb pad across the palm to meet the little fingertip.',hand(open),hand(contact,tucked,joint(132,93))],
    pinch:['Bring the thumb back alongside the index finger.',hand(open),hand('M83 144L57 102V65')],
    lift:['Side view, palm up. Lift the thumb perpendicular to the palm.',side+active('M64 121H136'),side+active('M64 121V49')],
    thumbRadial:['Palm view: move the thumb away from the index finger in the plane of the palm.',hand('M83 144L57 102V65'),hand(open)],
    little:['Cup the little-finger side of the palm toward the thumb.',hand(open),hand('M83 144L64 96','M132 109Q107 82 64 96',active('M141 160L132 109'))],
    littleFlex:['Side view: bend the little finger at its knuckle toward the palm.',finger(straight,65),finger(bent,65)],
    palm:['Palm view: wrinkle the skin along the little-finger side of the palm.',hand(open),hand(open,undefined,active('M112 120q10 -7 21 0 M112 130q10 -7 21 0 M112 140q10 -7 21 0',4))]
  }
  const [cue,start,end]=diagrams[id]
  const html=`<svg viewBox="0 0 440 224" role="img" aria-label="${cue}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${start}<g transform="translate(240 0)">${end}</g>
    ${active('M201 100H235 M224 89L235 100L224 111',4)}
    <g fill="#edf5ff" text-anchor="middle" font-size="16"><text x="100" y="213">Start</text><text x="340" y="213">Finish</text></g>
  </svg>`
  return {cue,html}
}
if(typeof module!=='undefined')module.exports=movementImage
