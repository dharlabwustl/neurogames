// Teaching diagrams: neutral outline, selected movement or representative muscle region.
const LowerPlates=(()=>{
  const leg='M112 18Q152 0 189 24Q202 50 183 106Q173 127 176 151Q192 180 174 222L165 262Q165 270 181 291Q184 305 170 304H128Q118 302 125 289L136 260Q114 188 126 155Q132 137 117 99Q102 54 112 18Z'
  const regions={
    'Pectineus':['Proximal medial thigh','M177 42L143 71L137 55Z'],
    'Adductor magnus · hamstring part':['Posteromedial thigh','M141 54Q158 84 129 144L124 130Z'],
    'Obturator externus':['Deep anterior hip','M178 57L131 51L165 73Z'],
    'Superior gemellus':['Deep posterior hip','M166 45L126 54L166 52Z'],
    'Inferior gemellus':['Deep posterior hip','M165 58L128 57L164 65Z'],
    'Plantaris':['Posterior leg','M173 143Q180 158 157 171L137 256L152 170Z'],
    'Popliteus':['Posterior knee','M174 137L139 167L126 154Z'],
    'Fibularis tertius':['Distal anterior leg','M130 201L145 226L130 285L138 234Z'],
    'Extensor digitorum brevis':['Dorsal foot','M139 270L134 294L162 292Z'],
    'Flexor hallucis brevis':['Medial sole','M154 269L163 295L174 295Z'],
    'Flexor digiti minimi brevis':['Lateral sole','M139 271L125 294L134 294Z'],
    'Iliacus':['Anterior pelvis','M117 26Q151 8 171 26L164 78Q124 54 117 26'],
    'Sartorius':['Anterior thigh','M117 27Q142 75 176 145L169 157Q140 103 112 43Z'],
    'Gluteus maximus':['Posterior hip','M121 21Q165 3 188 28Q205 70 133 75Q103 64 121 21'],
    'Gluteus medius':['Lateral hip','M116 27Q144 3 183 20L132 61Z'],
    'Gluteus minimus':['Deep lateral hip','M124 34Q149 15 172 29L131 63Z'],
    'Tensor fasciae latae':['Lateral thigh','M116 30Q144 44 125 80Q111 66 116 30'],
    'Piriformis':['Deep posterior hip','M185 28L183 48L128 55Z'],
    'Obturator internus':['Deep posterior hip','M178 47Q170 72 125 58Q152 56 178 47'],
    'Quadratus femoris':['Deep posterior hip','M130 61L176 60L174 76L129 71Z'],
    'Adductor longus':['Medial thigh','M180 43L146 112Q182 101 180 43'],
    'Adductor brevis':['Deep medial thigh','M175 42L141 77L167 89Z'],
    'Adductor magnus · adductor part':['Medial thigh','M179 48L141 94L173 134Z'],
    'Gracilis':['Medial thigh','M181 42Q170 113 171 157Q185 92 181 42'],
    'Vastus medialis':['Anterior · medial thigh','M169 70Q139 126 170 137Q180 111 169 70'],
    'Vastus lateralis':['Anterior · lateral thigh','M121 48Q154 88 139 135Q112 105 121 48'],
    'Vastus intermedius':['Deep anterior thigh','M148 48Q117 94 150 132Q175 94 148 48'],
    'Rectus femoris':['Anterior thigh','M148 26Q115 83 150 133Q180 81 148 26'],
    'Semitendinosus':['Posterior · medial thigh','M134 51Q120 84 132 150Q164 93 134 51'],
    'Semimembranosus':['Deep posterior · medial thigh','M133 52Q155 111 129 147Q113 128 133 52'],
    'Biceps femoris · long head':['Posterior thigh','M134 50Q178 56 174 147Q147 118 134 50'],
    'Biceps femoris · short head':['Posterior · lateral thigh','M154 87Q180 99 174 148Z'],
    'Tibialis anterior':['Anterior leg','M134 155Q115 187 152 261Q154 197 134 155'],
    'Tibialis posterior':['Deep posterior leg','M156 159Q126 177 136 259Q171 196 156 159'],
    'Gastrocnemius':['Posterior calf','M128 143Q146 141 151 170Q157 136 173 148Q195 190 152 228Q114 196 128 143'],
    'Soleus':['Deep posterior calf','M129 166Q153 181 174 161Q182 213 152 252Q120 211 129 166'],
    'Fibularis longus':['Lateral leg','M128 151Q154 175 135 234Q118 200 128 151'],
    'Fibularis brevis':['Lateral leg','M128 193Q148 218 139 259Z'],
    'Extensor hallucis longus':['Anterior leg','M141 185Q163 202 153 251L172 293L148 254Z'],
    'Extensor digitorum longus':['Anterior leg','M130 159Q144 177 140 257L132 291L135 255Z'],
    'Flexor hallucis longus':['Deep posterior leg','M172 165Q181 206 137 266Q155 212 172 165'],
    'Flexor digitorum longus':['Deep posterior leg','M132 162Q154 189 136 258Z'],
    'Flexor digitorum brevis':['Sole','M143 285L151 266L165 288Z'],
    'Abductor hallucis':['Medial sole','M157 266Q160 292 175 295Z'],
    'Dorsal interossei':['Dorsal foot','M131 291L138 272L139 291ZM143 291L148 270L151 291ZM154 291L157 272L163 291Z'],
    'Plantar interossei':['Sole','M128 292L137 277L135 292ZM139 292L146 274L147 292ZM150 292L153 275L157 292Z']
  }
  function trunk(motion){
    return `<svg viewBox="0 0 300 230" role="img" aria-label="Posterior trunk">
      <path d="M82 178Q150 152 218 178L204 217Q150 197 96 217Z" fill="#34556b" stroke="#95b5cc"/>
      <g transform="rotate(${motion?-19:0} 150 173)">
        <path d="M80 40Q150 19 220 40Q186 109 210 171Q150 149 90 171Q114 109 80 40Z" fill="#244660" stroke="#95b5cc"/>
        <path d="M150 31V163M96 93Q150 109 204 93" fill="none" stroke="#95b5cc" stroke-width="4"/>
        <path d="M111 97L140 101L137 160L100 166Z" fill="#86ead4"/>
      </g>
      ${motion?'<path d="M124 16Q60 18 28 94L26 74M28 94L46 84" fill="none" stroke="#ffd384" stroke-width="5"/>':''}
    </svg><small>Posterior trunk · schematic</small>`
  }
  function muscle(name){
    if(name==='Psoas major')return `<svg viewBox="0 0 300 245" role="img" aria-label="Deep anterior trunk and hip">
      <path d="M78 22Q150 5 222 22L203 116L224 162L206 232H167L150 181L133 232H94L76 162L97 116Z" fill="#21435c" stroke="#86b4cf"/>
      <path d="M150 25V151M91 130L146 167L208 130M115 179L110 231M185 179L190 231" fill="none" stroke="#95b5cc" stroke-width="10"/>
      <path d="M137 37Q113 96 121 143L117 188Q151 133 137 37Z" fill="#86ead4"/>
    </svg><small>Deep anterior trunk and hip · schematic</small>`
    if(name==='Quadratus lumborum')return trunk(false)
    const [view,d]=regions[name]
    const foot=/foot|sole/i.test(view)
    const box=foot?'91 251 120 63':'0 0 300 315'
    return '<svg viewBox="'+box+'"><path d="'+leg+'" fill="#21435c" stroke="#86b4cf"/>'+
      '<path d="M134 141Q150 152 171 141M135 262H165M136 294V304M146 294V304M157 294V304M166 293V304" fill="none" stroke="#86b4cf"/>'+
      '<path d="'+d+'" fill="#86ead4" stroke="#c1ffeb" stroke-width=".7"/></svg><small>'+view+' · schematic region</small>'
  }
  const cues={
    'Trunk lateral flexion':'Front view, hips fixed. Stand upright, then bend the trunk sideways without twisting.',
    'Hip flexion':'Right-facing profile. Stand tall, then lift the near knee forward until the thigh is horizontal and the shin hangs vertically. Keep the other foot planted.',
    'Hip extension':'Right-facing profile. Stand tall, then move the straight near leg slightly behind the body without leaning forward.',
    'Hip abduction':'Front view. Stand with feet together, then lift one straight leg out to the side, toes forward, pelvis level.',
    'Hip adduction':'Front view. Start with one straight leg lifted out to the side, then bring it back beside the standing leg. Toes forward.',
    'Hip internal rotation':'Front view seated on a high bench, knees bent at right angles. Start with shins vertical. Keep knees fixed and swing both feet apart, rotating thighs inward.',
    'Hip external rotation':'Front view seated on a high bench, knees apart and bent at right angles. Start with vertical shins. Keep knees fixed and swing both feet inward toward each other, rotating thighs outward.',
    'Knee extension':'Right-facing profile seated on bench. Start with knee bent and shin vertical. Straighten the near knee until the leg is horizontal. Thigh stays still.',
    'Knee flexion':'Right-facing profile standing upright. Start with both legs straight, then bend the near knee to lift the heel backward, keeping thighs vertical.',
    'Ankle dorsiflexion':'Start with the foot flat. Keep the heel down and lift the forefoot toward the shin at the ankle, not just the toes.',
    'Ankle plantarflexion':'Side view, shin upright and foot suspended. Start foot level, then point the whole foot downward at the ankle.',
    'Foot inversion':'Front view of both suspended feet, shins vertical. Start level, then lift both inner edges, turning the soles toward each other.',
    'Foot eversion':'Front view of both suspended feet, shins vertical. Start level, then lift both outer edges, turning the soles away from each other.',
    'Great toe extension':'Start with all five toes flat. Lift only the big toe at its base, keeping the other four toes and the ball of the foot on the floor.',
    'Great toe flexion':'Start with all five toes level. Bend only the big toe down over the edge, keeping the other four toes flat and the ankle still.',
    'Lesser toe extension':'Outer side view slightly from above. Start toes level, then raise the four smaller toes while the big toe stays down.',
    'Lesser toe flexion':'Outer side view slightly from above. Start toes straight, then curl the four smaller toes underneath while keeping the big toe straight.',
    'Great toe abduction':'Overhead right foot, toes pointing up the page. Start toes together, then move only the big toe left away from the second toe.',
    'Toe spreading':'Overhead right foot, toes pointing up the page. Start toes together, then fan the smaller toes apart, opening gaps between them.',
    'Toe adduction':'Overhead right foot, toes pointing up the page. Start smaller toes spread apart, then bring toes three through five together toward the second toe.',
  }
  function movementImage(name){
    if(!Object.hasOwn(cues,name))return null
    return {src:'ls-images/movements/'+name.toLowerCase().replaceAll(' ','-')+'.webp',cue:cues[name]}
  }
  function movement(name){
    if(name==='Trunk lateral flexion')return trunk(true)
    const hip=name.startsWith('Hip'),knee=name.startsWith('Knee')
    const toe=/toe/i.test(name),side=/abduction|adduction|spreading|version/.test(name)
    const rotation=name.includes('rotation')
    const reverse=/extension|adduction|plantarflexion|inversion|internal/.test(name)
    const sign=reverse?-1:1
    const pivot=hip?45:knee?125:205
    const angle=(hip||knee?42:26)*sign*(knee?1:-1)
    const start=knee&&reverse?42:0
    const body='<path d="M139 45Q153 19 166 46L160 125Q167 148 154 205H146Q129 149 140 125Z" fill="#34556b" stroke="#9abbd0"/>'
    const thigh='<path d="M150 45L150 125" stroke-width="26"/>'
    const shin='<path d="M150 125V205" stroke-width="17"/>'
    const foot='<path d="M150 205L191 211" stroke-width="14"/>'
    const move=(d,degrees,y)=>'<g transform="rotate('+degrees+' 150 '+y+')">'+d+'</g>'
    let base=body+foot,active='',arrow=''
    if(rotation||side||toe){
      const outline='M119 197Q101 141 98 88Q92 61 110 64Q109 44 128 48Q136 26 151 42Q165 16 179 41Q204 19 205 56Q196 137 180 197Q150 226 119 197Z'
      base='<path d="'+outline+'" fill="#34556b" stroke-width="2"/><path d="M112 90L181 91M121 84L117 54M140 84L138 47M159 83L159 40M179 85L178 43" stroke-width="2"/>'
      if(hip&&!rotation){
        base=reverse?move(thigh+shin,-42,45):body
        active=move(thigh+shin,reverse?0:angle,45)
        arrow=reverse?'M244 146Q221 193 173 194':'M172 194Q221 193 244 146'
      }else if(rotation||!toe){
        arrow=reverse?'M224 151Q155 241 72 138':'M72 138Q155 241 224 151'
      }else if(/spreading|adduction/.test(name)){
        arrow=reverse?'M61 60L98 60M242 60L211 60':'M99 60L61 60M211 60L242 60'
      }else{
        const x=name.startsWith('Great')?192:136
        arrow='M'+x+(/flexion/.test(name)?' 24v62':' 86V19')
        if(name.includes('abduction'))arrow='M186 51L248 51'
      }
    }else{
      if(start)base=thigh+move(shin+foot,start,pivot)
      active=move(hip?thigh+shin+foot:knee?shin+foot:foot,angle+start,pivot)
      arrow=hip?(reverse?'M134 186Q80 178 55 134':'M166 186Q220 178 245 134'):
        knee?(reverse?'M79 182Q96 220 135 229':'M135 229Q96 220 79 182'):
        reverse?'M214 184Q231 210 210 239':'M216 223Q230 198 213 172'
    }
    return '<svg viewBox="0 0 300 260"><defs><marker id="move" orient="auto" markerWidth="5" markerHeight="5" refX="4" refY="2.5"><path d="M0 0L5 2.5L0 5Z" fill="#ffd384"/></marker></defs>'+
      '<g stroke-linecap="round" fill="none"><g stroke="#95b5cc">'+base+'</g><g stroke="#86ead4" opacity=".82">'+active+'</g>'+
      '<path d="'+arrow+'" marker-end="url(#move)" stroke="#ffd384" stroke-width="4"/></g></svg>'
  }
  return {muscle,movement,movementImage,regions}
})()
if(typeof module!=='undefined')module.exports=LowerPlates
