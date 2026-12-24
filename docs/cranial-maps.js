// Coordinates use the patient's left and right. The two outputs are parallel.
const reflexes={
  light:['Light','pupil','II','III','Pretectum','Edinger–Westphal','Constricts'],
  swing:['Light','pupil','II','III','Pretectum','Edinger–Westphal','Constricts'],
  blink:['Corneal touch','lid','V1','VII','Trigeminal circuits','Facial nuclei','Closes'],
  gag:['Pharyngeal cue','pharynx','IX','X','Medullary circuits','Nucleus ambiguus','Contracts']
}
function reflexModel(id,side,fault){
  const [stimulus,organ,input,output,relay,motor,action]=reflexes[id]
  const relative=id==='swing'
  const weak=fault===side+1
  const sides=['Left','Right']
  const results=sides.map((_,i)=>weak?(relative?'Less constriction':'No response'):fault===i+3?'No response':action)
  const rows=[
    ['Incoming limb',sides[side]+' '+input,sides[1-side]+' '+input,'Follow the stimulated side into the brainstem.'],
    ['Sensory relay',relay,motor,'The sensory network precedes the motor pool.'],
    ['Drive reaching both motor pools',weak?(relative?'Reduced':'Absent'):'Present',weak?'Present':relative?'Reduced':'Absent','A one-sided sensory failure changes the drive to both outputs when that side is stimulated.']
  ]
  for(const [i,label] of sides.entries()){
    rows.push([label+' motor limb',label+' '+output,label+' '+input,'Output follows the responding '+organ+', independent of stimulus side.'])
    rows.push([label+' '+organ,results[i],results[i]===action?(relative?'Less constriction':'No response'):action,
      weak?'The weaker input affects both sides.':fault===i+3?'The signal arrives centrally but cannot activate this side.':'An intact input recruits this intact output.' ])
  }
  return {stimulus,organ,action,results,rows,weak,relative}
}
function svgFrame(body,label,height=320){
  return '<svg role="img" aria-label="'+label+'" viewBox="0 0 360 '+height+'" fill="none" stroke="#7096b1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+
    '<defs><marker id="tip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" stroke="none" fill="#86ead4"/></marker></defs>'+body+'</svg>'
}
function caption(x,y,t,c='#d5e8f7'){
  return '<text x="'+x+'" y="'+y+'" text-anchor="middle" stroke="none" fill="'+c+'" font-size="14">'+t+'</text>'
}
function eye(x,y,r,shift=0,closed=false){
  return '<g transform="translate('+x+' '+y+')"><path d="M-41 0Q0 36 41 0'+(closed?'':'Q0 -36 -41 0Z')+'" fill="'+(closed?'none':'#d5e8f7')+'"/>'+
    (closed?'':'<circle cx="'+shift+'" r="16" fill="#48a699"/><circle cx="'+shift+'" r="'+r+'" fill="#06121e" stroke="none"/>')+'</g>'
}
function wire(d,on){
  return '<path d="'+d+'" '+(on?'stroke="#86ead4" stroke-width="3" marker-end="url(#tip)"':'stroke="#36536b" stroke-dasharray="4 5"')+'/>'
}
function reflexDrawing(id,side,fault,stage,total){
  const model=reflexModel(id,side,fault)
  const [,organ,input,output,relay,motor]=reflexes[id]
  const complete=stage===total
  const spread=stage>=total-(id==='light'?4:3) && (!model.weak||model.relative)
  let body=caption(180,18,'Patient’s view')
  for(let i=0;i<2;i++){
    const x=i?282:78, sign=i?1:-1
    const response=complete && model.results[i]===model.action
    const selected=i===side
    body+=caption(x,42,i?'Right':'Left',selected?'#ffce82':'#bed3e5')
    if(selected&&stage>=1)body+='<ellipse cx="'+x+'" cy="83" rx="46" ry="23" stroke="#ffce82"/>'
    if(selected) body+='<path d="M'+(x-13)+' 49l13 12 13-12Z" fill="#ffce82" stroke="none"/>'
    if(id==='gag') body+='<path d="M'+(x-39)+' 78q39 '+(response?-36:28)+' 78 0q-39 47-78 0" fill="#a96475"/>'
    else body+=eye(x,83,response?4:complete&&model.relative?8:11,0,response&&id==='blink')
    body+=wire('M'+x+' 105 Q'+x+' 159 '+(180+sign*22)+' 182',selected&&stage>=2&&(!model.weak||model.relative))
    if(id==='light' || id==='swing') body+=wire('M'+(x-sign*13)+' 105 Q'+(x-sign*22)+' 137 '+(180-sign*19)+' 181',selected&&stage>=3&&(!model.weak||model.relative))
    body+=wire('M180 209 Q180 230 '+(180+sign*65)+' 240',spread)
    body+=wire('M'+(180+sign*82)+' 241 Q'+(180+sign*173)+' 218 '+(x+sign*32)+' 102',complete&&fault!==i+3&&spread)
    body+=caption(x,137,stage>=2&&selected?input:'')
    body+=caption(x+sign*49,173,stage>=total-(id==='light'?2:1)?output:'')
    body+='<circle cx="'+(180+sign*74)+'" cy="243" r="8" fill="'+(spread?'#86ead4':'#28455b')+'"/>'
    body+=caption(x,300,complete?model.results[i]:'?',response?'#86ead4':'#ffce82')
  }
  return svgFrame(body+'<rect x="97" y="182" width="166" height="28" rx="14" fill="#081522"/>'+caption(180,201,stage>=total-(id==='light'?4:3)?relay:'?')+caption(180,270,stage>=total-(id==='light'?3:2)?motor:''))
}

// Organ sketches anchor the signal to the manoeuvre. The trace below is a sequence, not spatial anatomy.
function stimulusSketch(id,variant,done){
  const right=variant?1:-1
  let body=''
  if(['fields','fundus','colour'].includes(id)){
    body='<circle cx="180" cy="68" r="60" fill="#713b40"/><circle cx="148" cy="68" r="12" fill="#ffce82"/><path d="M148 68Q173 7 212 30M148 68Q177 121 211 103M148 68L127 40M148 68L126 95" stroke="#ed9786"/><circle cx="199" cy="68" r="5" fill="#321a26"/>'
    if(id==='fields')body='<circle cx="180" cy="68" r="60"/><path d="M120 68H240M180 8V128"/><circle cx="211" cy="'+(variant?98:38)+'" r="7" fill="#ffce82"/>'
    if(id==='fundus')body+='<circle cx="'+(variant?148:199)+'" cy="68" r="17" stroke="#86ead4"/>'
    if(id==='colour')body=Array.from({length:11},(_,i)=>'<circle cx="'+(40+i*28)+'" cy="67" r="13" stroke="none" fill="'+(variant?['#eee','#354557']:['#ef8273','#68c4a0'])[i%2]+'"/>').join('')
  }else if(['pursuit','saccades','hints','vor','near','lids','oblique','cover'].includes(id)){
    const gaze=id==='vor'||id==='hints'?right:['oblique','near','cover'].includes(id)?0:1
    body=eye(104,77,id==='lids'?(variant?14:4):9,done?(id==='near'?(variant?0:8):id==='cover'?-right*9:gaze*10):0)+eye(256,77,9,done?(id==='near'?(variant?0:-8):id==='oblique'?right*10:id==='cover'?0:gaze*10):0)
    if(id==='lids')body=eye(104,77,9)+eye(256,77,done?(variant?14:4):9)
    if(['vor','hints'].includes(id))body+=wire(variant?'M244 29Q180 4 116 29':'M116 29Q180 4 244 29',true)+caption(180,44,'Head')
    else if(['pursuit','saccades'].includes(id))body+=wire('M80 27Q180 12 275 27',true)+caption(180,46,variant?'Jump':'Track')
    else body+=caption(180,28,'Patient’s view')
    body+=caption(104,122,'Left')+caption(256,122,'Right')
  }else if(['fork','hearing','balance'].includes(id)){
    body='<path d="M69 74C26 -12 156 -10 114 67S74 124 65 93Q94 100 91 69Q62 45 87 32Q108 23 105 48M112 60H166L176 80H112M169 56L185 42L199 60L215 52"/><path d="M218 64C227 8 317 22 310 80S222 127 234 75S304 60 283 84Q256 103 257 71" stroke="#86ead4" stroke-width="4"/>'
    body+='<circle cx="'+(id==='hearing'?(variant?220:261):variant?270:140)+'" cy="67" r="6" fill="#ffce82"/>'
    if(id==='balance')body=variant?'<path d="M180 71C90 -37 73 94 165 77C284 -10 272 110 183 82C126 150 252 135 187 74" stroke="#86ead4" stroke-width="6"/>':'<path d="M147 10L136 89Q122 124 160 121H241Q257 107 220 98L178 77L185 10"/><circle cx="158" cy="84" r="13" fill="#ffce82"/>'
  }else if(['shrug','turn'].includes(id)){
    body='<path d="M147 57Q111 0 180 3Q249 0 213 57L194 75H166ZM147 57Q154 99 74 109L48 127M213 57Q206 99 286 109L312 127"/><path d="'+(variant?'M212 57L184 111':'M217 70Q229 95 286 108')+'" stroke="#ffce82" stroke-width="9"/>'+wire(variant?'M147 46Q119 45 100 32':'M290 95Q299 78 290 53',true)
  }else if(['palate','tongue','taste','speech','voice','swallow','airway'].includes(id)){
    body='<ellipse cx="180" cy="68" rx="80" ry="56" fill="#391e32"/><path d="M108 47Q147 12 173 39Q180 72 187 39Q214 12 252 47" fill="#c77f87"/><path d="M118 96Q180 39 242 96Q180 148 118 96" fill="#af6478"/><path d="M180 79V106"/>'
    if(id==='voice')body='<path d="M180 12Q57 125 180 121Q303 125 180 12" fill="#612f43"/><path d="M180 30L'+(variant?140:175)+' 100M180 30L'+(variant?220:185)+' 100" stroke="#f5dfbd" stroke-width="9"/>'
    else body+='<circle cx="'+(id==='tongue'?(variant?151:209):180)+'" cy="'+(id==='palate'?35:id==='speech'?(variant?40:118):91)+'" r="7" fill="#ffce82"/>'
  }else{
    body='<path d="M119 43Q122 4 180 4Q238 4 241 43Q234 127 180 131Q126 127 119 43Z"/>'+eye(151,51,7).replace('translate(151 51)','translate(151 51) scale(.5)')+eye(209,51,7).replace('translate(209 51)','translate(209 51) scale(.5)')+'<path d="M180 58L170 80H186M157 98Q180 112 203 98"/>'
    const [x,y]=id==='smell'?[180,80]:id==='sensation'?[143,77]:id==='face'?(variant?[151,51]:[158,98]):[133,94]
    body+='<circle cx="'+x+'" cy="'+y+'" r="7" fill="#ffce82"/>'
  }
  return svgFrame(body,'Schematic: '+contrasts[id].conditions[variant],140)
}
if(typeof module!=='undefined') module.exports={reflexModel,reflexDrawing,reflexes}

function mountPrediction(id,get,shuffle){
  const reflex=reflexes[id]
  let variant=id==='swing'?1:0, fault=0
  const saved=new Map()
  const conditions=reflex?['Stimulate left','Stimulate right']:contrasts[id].conditions
  const faults=id==='swing'?['Equal inputs','Left input weaker','Right input weaker']:
    ['Intact','Left input lost','Right input lost','Left output lost','Right output lost']
  function buttons(root,labels,selected,action){
    root.replaceChildren()
    labels.forEach((label,i)=>{
      const b=document.createElement('button')
      b.textContent=label
      b.setAttribute('aria-pressed',selected===i)
      b.onclick=()=>{action(i);root.children[i].focus()}
      root.append(b)
    })
  }
  function render(){
    const key=variant+':'+fault
    const model=reflex?reflexModel(id,variant,fault):contrasts[id]
    const rows=model.rows
    if(!saved.has(key))saved.set(key,{answers:[],order:rows.map(r=>shuffle(r.slice(1,3)))})
    const state=saved.get(key)
    const correct=reflex?1:variant+1
    buttons(get('condition'),conditions,variant,i=>{variant=i;render()})
    if(reflex)buttons(get('fault'),faults,fault,i=>{fault=i;render()})
    get('targetTitle').textContent=reflex?model.stimulus+' · '+faults[fault]:conditions[variant]
    get('predictionImage').innerHTML=reflex?reflexDrawing(id,variant,fault,state.checked?8:0,8):stimulusSketch(id,variant,state.checked)
    get('predictions').replaceChildren()
    let score=0
    rows.forEach((row,i)=>{
      const block=document.createElement('div')
      block.className='station'
      block.innerHTML='<strong>'+(i+1)+' · '+row[0]+'</strong><div role="group" aria-label="'+row[0]+'"></div><p></p>'
      const options=state.order[i]
      const group=block.querySelector('div')
      buttons(group,options,options.indexOf(state.answers[i]),j=>{
        state.answers[i]=options[j];state.checked=false;render()
        get('predictions').children[i].querySelectorAll('button')[j].focus()
      })
      const hit=state.answers[i]===row[correct]
      if(hit)score++
      if(state.checked)block.lastChild.textContent=(hit?'Correct. ':state.answers[i]?'Reconsider. ':'Unanswered. ')+row[correct]+'. '+row[3]
      get('predictions').append(block)
    })
    get('predictionScore').textContent=state.checked?score+' / '+rows.length+' correct. See the explanation at each station.':''
    get('mark').onclick=()=>{state.checked=true;render()}
    get('retry').onclick=()=>{saved.delete(key);render()}
    get('both').onclick=()=>{
      get('predictionScore').textContent=conditions.map((label,i)=>label+' → '+(reflex?
        reflexModel(id,i,fault).results.map((r,j)=>(j?'Right':'Left')+': '+r):rows.map(row=>row[i+1])).join(' · ')).join('\n\n')
    }
  }
  render()
}

// Frontal projection, vertically expanded to separate cord, brainstem and cortex.
// Positions are teaching landmarks, not stereotaxic coordinates.
const projections={
  fields:[[301,100],[264,104],[180,120],[130,107],[147,78],[73,83],[117,39]],
  near:[[80,52],[154,124],[197,132],[240,123],[278,113],[306,93],[307,64]],
  lids:[[204,86],[195,288],[242,264],[260,205],[249,146],[279,105],[310,80]],
  pursuit:[[305,89],[251,59],[199,164],[247,200],[174,185],[210,174],[309,119]],
  oblique:[[159,133],[184,151],[232,128],[269,109],[310,88]],
  saccades:[[100,48],[194,164],[217,185],[161,158],[149,129],[56,103]],
  cover:[[46,93],[98,52],[155,127],[110,142],[55,120]],
  vor:[[314,192],[269,188],[212,196],[146,177],[197,155],[210,126]],
  sensation:[[44,161],[94,157],[147,177],[156,218],[198,161],[208,78],[251,38]],
  jaw:[[134,41],[148,86],[151,166],[103,183],[69,202],[41,221]],
  jerk:[[50,221],[99,189],[159,126],[155,168],[119,213],[77,247]],
  face:[[246,47],[216,99],[151,181],[102,196],[48,220]],
  taste:[[36,233],[70,215],[104,193],[121,158],[157,220],[148,80],[96,69]],
  hearing:[[314,208],[290,182],[251,181],[211,202],[165,187],[151,158],[158,128],[143,83],[89,71]],
  hints:[[309,205],[266,191],[210,202],[151,174],[105,147],[48,101]],
  balance:[[263,291],[229,273],[193,256],[200,224],[159,173],[146,80],[164,30]],
  palate:[[130,39],[146,97],[158,216],[123,238],[83,247],[49,229]],
  voice:[[102,48],[143,99],[161,211],[118,239],[93,285],[59,254]],
  airway:[[42,269],[99,241],[162,217],[170,248],[165,283],[83,295]],
  swallow:[[43,239],[103,214],[166,201],[190,220],[164,235],[124,256],[72,268]],
  shrug:[[233,46],[194,278],[209,227],[243,231],[267,257],[314,279]],
  turn:[[233,46],[194,278],[210,222],[244,228],[286,254]],
  tongue:[[96,51],[143,105],[194,216],[221,233],[256,239],[302,220]],
  speech:[[105,47],[139,63],[152,107],[157,180],[108,196],[52,219]]
}
function projection(id,opened,current,steps){
  const points=projections[id]
  if(!points)return ''
  let body='<path d="M180 39C157 -9 65 19 69 70Q64 119 137 106L151 122L144 151Q128 181 153 201L167 248V299H193V248L207 201Q232 181 216 151L209 122L223 106Q296 119 291 70C295 19 203 -9 180 39Z" fill="#173249"/><path d="M180 28V298" stroke-dasharray="3 6"/><path d="M150 148H210M148 193H212M165 244H195" stroke="#476078"/>'
  if(['fields','lids','oblique','saccades','cover','vor','sensation','face','hints','balance','shrug','turn','tongue'].includes(id)){
    body+=caption(36,30,'Left')+caption(320,30,'Right')
  }

  points.forEach(([x,y],i)=>{
    if(!i||!opened.has(i)||!opened.has(i-1))return
    const [a,b]=points[i-1],distance=Math.hypot(x-a,y-b)
    const dx=(x-a)/distance,dy=(y-b)/distance
    body+=wire('M'+(a+dx*9)+' '+(b+dy*9)+' Q'+((x+a)/2-dy*9)+' '+((y+b)/2+dx*9)+' '+(x-dx*11)+' '+(y-dy*11),true)
  })
  points.forEach(([x,y],i)=>{
    if(!opened.has(i)&&i!==current)return
    body+='<circle cx="'+x+'" cy="'+y+'" r="10" stroke="'+(i===current?'#ffce82':'#86ead4')+'" fill="#081522"/>'+caption(x,y+5,opened.has(i)?i+1:'?')
  })
  return svgFrame(body,'Selected landmarks · '+steps.filter((_,i)=>opened.has(i)).map(s=>s[1]).join(' → '))
}
