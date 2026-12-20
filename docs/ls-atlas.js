// Aligned surfaces in a shared 512-unit coordinate system. Later zones mask earlier zones.
const Atlas=(()=>{
  const names={fem:'Femoral nerve',ant:'Anterior cutaneous branches of femoral nerve',
    lat:'Lateral femoral cutaneous nerve',obt:'Obturator nerve',post:'Posterior femoral cutaneous nerve',
    sap:'Saphenous nerve',sur:'Sural nerve',lc:'Lateral sural cutaneous nerve',
    sf:'Superficial fibular nerve',df:'Deep fibular nerve',cf:'Common fibular nerve',
    tib:'Tibial nerve',mp:'Medial plantar nerve',lp:'Lateral plantar nerve',heel:'Medial calcaneal branches',
    gen:'Femoral branch of genitofemoral nerve'}
  for(const id of ['L1','L2','L3','L4','L5','S1','S2'])
    names[id]=(id[0]==='L'?'Lumbar ':'Sacral ')+id[1]+' ('+id+')'
  const parent={ant:'fem',lc:'cf',mp:'tib',lp:'tib',heel:'tib'}
  const a=(id,x,y,site,d='M0 0H512V512H0Z')=>({id,x,y,site,d})
  const box='134 0 244 512'
  const outline='M190 18Q245 2 315 24C339 82 292 176 296 216Q304 240 291 258C315 321 274 369 279 425Q295 452 305 480Q307 501 288 496L228 494Q205 492 223 464L232 425Q225 366 211 311Q201 274 219 250Q205 220 213 194Q179 90 190 18Z'
  const anterior={name:'Anterior',box,outline,lines:'M234 210Q251 189 274 212Q275 244 253 248Q231 243 234 210M232 425Q250 437 279 425M233 475L228 493M247 476L246 494M261 476V494M277 475L281 495',
    nerves:[a('ant',253,120,'Front of thigh'),
      a('gen',266,36,'Below inguinal ligament','M228 0H314Q287 96 228 0Z'),
      a('lat',213,89,'Outer thigh','M145 0H236Q246 137 191 223H145Z'),
      a('obt',295,105,'Inner thigh · variable','M332 42Q256 101 302 158H345Z'),
      a('sap',276,317,'Medial leg','M308 176Q237 238 249 326L268 490H350V147Z'),
      a('lc',230,273,'Outer upper calf','M160 233Q258 251 245 325H150Z'),
      a('sf',240,368,'Outer lower leg and dorsum','M141 309Q256 296 259 391Q263 444 324 481V512H150Z'),
      a('df',278,480,'First web space','M268 498Q264 438 291 498Z')],
    roots:[a('L2',251,84,'Anterior thigh'),
      a('L1',249,30,'Groin margin','M150 0H365V49Q258 66 150 28Z'),
      a('L3',269,205,'Medial knee','M160 90Q270 119 335 180V288H160Z'),
      a('L4',272,335,'Medial shin and ankle','M151 171Q233 240 331 256V512H151Z'),
      a('L5',237,342,'Outer shin and dorsal foot','M157 213Q259 264 254 369Q255 444 338 498V512H157Z'),
      a('S1',230,474,'Outer foot','M210 368Q224 441 245 512H150Z')]}
  const posterior={name:'Posterior',box,outline:'M197 16Q258 3 320 19Q332 85 300 182Q294 205 302 235Q315 304 282 354L272 417Q296 501 257 501Q210 501 233 420Q224 362 205 302Q194 267 216 223Q215 180 191 90Z',
    lines:'M212 221Q246 237 300 219M226 352Q255 326 282 354M233 420Q254 434 272 417M240 466Q253 451 273 467',
    nerves:[a('post',251,121,'Posterior thigh and knee'),
      a('lat',301,70,'Outer thigh edge','M315 0Q277 82 310 174H371V0Z'),
      a('sap',223,315,'Medial calf margin','M160 217Q256 266 241 440H160Z'),
      a('lc',281,269,'Upper outer calf','M282 195Q238 259 280 346H352V194Z'),
      a('sur',256,369,'Posterolateral calf and ankle','M251 265Q262 333 308 324V512H229Q246 337 251 265Z'),
      a('heel',251,474,'Heel','M156 440Q259 415 346 447V512H156Z')],
    roots:[a('S2',254,191,'Back of thigh and popliteal fossa'),
      a('L3',212,108,'Medial thigh margin','M173 0Q256 50 222 192H151Z'),
      a('L4',223,302,'Medial leg margin','M151 196Q254 237 241 433H151Z'),
      a('S1',262,365,'Posterior calf and heel','M299 138Q250 190 236 392L216 512H363V142Z')]}
  const side='M201 22Q294 -17 310 67Q304 144 288 202Q307 240 283 266L267 411Q267 434 349 464Q374 486 340 490L197 487Q179 480 208 425Q217 391 192 316Q179 280 209 222Q180 132 201 22Z'
  const lines='M212 223Q248 216 287 231M210 429Q227 408 244 429M271 461Q305 479 340 472'
  const lateral={name:'Lateral',box,outline:side,lines,
    nerves:[a('lat',251,94,'Outer thigh'),a('lc',238,278,'Upper outer leg','M160 218Q249 247 325 209V512H160Z'),
      a('sf',251,368,'Anterolateral leg','M157 322Q233 350 312 275L405 510H160Z'),
      a('sur',222,405,'Lateral ankle and foot','M150 276Q235 294 235 400Q246 465 383 481V512H150Z')],
    roots:[a('L2',242,78,'Proximal thigh'),a('L3',271,163,'Distal thigh','M166 151Q260 146 342 107V512H166Z'),
      a('L4',271,226,'Knee margin','M157 221Q254 211 349 162V512H157Z'),
      a('L5',248,332,'Lateral shin','M170 193Q243 257 327 273L404 512H170Z'),
      a('S1',220,411,'Posterolateral calf and foot','M136 227Q222 238 233 394Q230 468 390 464V512H136Z')]}
  const medial={name:'Medial',box,outline:side,lines,
    nerves:[a('ant',274,158,'Anteromedial thigh'),a('obt',240,105,'Inner thigh · variable','M168 40Q302 63 242 167L152 192Z'),
      a('sap',249,325,'Medial shin and ankle','M149 243Q275 223 337 175L411 512H149Z'),
      a('heel',212,466,'Medial heel','M146 408Q241 416 244 512H146Z'),
      a('mp',290,479,'Medial sole','M245 512L247 466Q333 480 390 460V512Z')],
    roots:[a('L2',244,72,'Inner upper thigh'),a('L3',249,204,'Inner knee','M151 82Q226 122 345 153V512H151Z'),
      a('L4',243,351,'Medial malleolus and leg','M160 267Q245 243 362 228V512H160Z'),
      a('S1',214,459,'Heel and sole','M157 359Q230 465 392 482V512H157Z')]}
  const foot='M171 162C121 144 127 35 170 23Q218 10 209 112L218 51Q240 2 265 51L261 111Q277 15 305 66L300 128Q323 47 344 94L335 148Q373 75 377 156Q386 208 344 266Q312 349 312 421C307 525 184 525 187 416Q231 305 171 162Z'
  const footLines='M171 162Q242 140 335 149M210 111L206 143M261 111L253 140M300 128L295 142M203 411Q253 378 305 410'
  const footRoots=[a('L5',232,131,'Great toe and central foot'),a('L4',198,218,'Medial border','M120 70Q246 191 218 430H110Z'),
    a('S1',314,210,'Little toe and lateral foot','M318 0Q321 292 158 396V512H413V0Z')]
  const dorsal={name:'Dorsal foot',box:'86 0 340 512',large:true,outline:foot,lines:footLines,roots:footRoots,
    nerves:[a('sf',263,266,'Central dorsum'),a('df',215,127,'First web space','M190 83Q207 149 216 181L250 85Z'),
      a('sur',341,200,'Lateral foot','M359 0Q295 286 281 512H411V0Z'),
      a('sap',211,286,'Medial border','M109 115Q263 243 226 519H106Z')]}
  const plantar={name:'Plantar foot',box:dorsal.box,large:true,outline:foot,lines:footLines,
    nerves:[a('mp',232,193,'Medial sole and digits'),a('lp',319,220,'Lateral sole and digits','M333 0Q308 201 254 397H411V0Z'),
      a('heel',249,445,'Plantar heel','M119 391Q265 347 381 397V512H119Z')],
    roots:[a('L5',214,155,'Medial forefoot'),a('S1',292,309,'Lateral sole and heel','M301 0Q334 228 139 352V512H410V0Z')]}
  const views={anterior,posterior,lateral,medial,dorsal,plantar}
  function regions(view,layer,detail){
    return views[view][layer].map(zone=>({...zone,layer,key:view+'-'+layer+'-'+zone.id,
      answer:detail?zone.id:parent[zone.id]||zone.id}))
  }
  const grade=(items,picks)=>items.map(a=>!picks[a.key]?'missing':picks[a.key]===a.answer?'correct':'wrong')
  return {views,regions,names,grade,page:'ls-sensory.html',distractors:['sur','df','sap']}
})()
if(typeof module!=='undefined')module.exports=Atlas
