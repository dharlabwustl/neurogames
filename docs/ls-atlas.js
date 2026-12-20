// Aligned surfaces in a shared 512-unit coordinate system. Later zones mask earlier zones.
const Atlas=(()=>{
  const names={T10:'Thoracic 10 (T10)',T11:'Thoracic 11 (T11)',T12:'Thoracic 12 (T12)',
    abdominal:'Thoracoabdominal nerves',subcostal:'Subcostal nerve',hypogastric:'Iliohypogastric nerve',
    inguinal:'Ilioinguinal nerve',fem:'Femoral nerve',ant:'Anterior cutaneous branches of femoral nerve',
    lat:'Lateral femoral cutaneous nerve',obt:'Obturator nerve',post:'Posterior femoral cutaneous nerve',
    sap:'Saphenous nerve',sur:'Sural nerve',lc:'Lateral sural cutaneous nerve',
    sf:'Superficial fibular nerve',df:'Deep fibular nerve',cf:'Common fibular nerve',
    tib:'Tibial nerve',mp:'Medial plantar nerve',lp:'Lateral plantar nerve',heel:'Medial calcaneal branches',
    superior:'Superior cluneal nerves',middle:'Middle cluneal nerves',inferior:'Inferior cluneal nerves',
    gen:'Femoral branch of genitofemoral nerve'}
  for(const id of ['L1','L2','L3','L4','L5','S1','S2','S3','S4'])
    names[id]=(id[0]==='L'?'Lumbar ':'Sacral ')+id[1]+' ('+id+')'
  const parent={inferior:'post',ant:'fem',lc:'cf',mp:'tib',lp:'tib',heel:'tib'}
  const a=(id,x,y,site,d='M0 0H512V512H0Z')=>({id,x,y,site,d})
  const box='134 0 244 512'
  const outline='M190 18Q245 2 315 24C339 82 292 176 296 216Q304 240 291 258C315 321 274 369 279 425Q295 452 305 480Q307 501 288 496L228 494Q205 492 223 464L232 425Q225 366 211 311Q201 274 219 250Q205 220 213 194Q179 90 190 18Z'
  const anterior={name:'Anterior',box,outline,lines:'M234 210Q251 189 274 212Q275 244 253 248Q231 243 234 210M232 425Q250 437 279 425M233 475L228 493M247 476L246 494M261 476V494M277 475L281 495',
    nerves:[a('ant',253,120,'Front of thigh'),
      a('lat',213,89,'Outer thigh','M145 0H236Q246 137 191 211H145Z'),
      a('subcostal',204,27,'Lateral iliac crest','M150 0H232L179 68H150Z'),
      a('gen',258,36,'Below inguinal ligament','M231 0H293L285 63Q254 54 232 45Z'),
      a('inguinal',304,46,'Upper medial thigh','M289 0H352V66Q273 104 289 0Z'),
      a('obt',295,105,'Inner thigh · variable','M332 62Q256 101 302 158H345Z'),
      a('sap',276,317,'Medial leg and foot margin','M310 168Q235 231 249 326L268 512H350V147Z'),
      a('lc',230,273,'Outer upper calf','M160 208Q248 233 249 326H150Z'),
      a('sf',240,368,'Outer lower leg and dorsum','M141 315Q213 323 249 308Q253 415 290 457L301 512H150Z'),
      a('sur',225,481,'Lateral foot margin','M190 403Q228 414 235 512H150Z'),
      a('df',278,480,'First web space','M268 498Q264 438 291 498Z')],
    roots:[a('L2',240,103,'Anterior thigh'),
      a('L1',268,39,'Groin margin','M150 0H365V54C278 34 286 106 246 66Q208 37 150 53Z'),
      a('L3',269,205,'Medial knee','M333 75C277 83 280 182 192 204V288H353Z'),
      a('L4',272,335,'Medial shin and ankle','M151 228Q236 259 331 221V512H151Z'),
      a('L5',237,342,'Outer shin and dorsal foot','M157 210Q206 232 250 243C267 332 233 411 299 485L307 512H157Z'),
      a('S1',230,474,'Outer foot','M210 368Q224 441 245 512H150Z')]}
  const posterior={name:'Posterior',box,
    outline:'M194 21Q256 2 310 17C338 63 318 121 300 182Q294 205 302 235Q315 304 282 354L272 417Q296 501 257 501Q210 501 233 420Q224 362 205 302Q194 267 216 223Q215 180 199 93Q187 72 194 21Z',
    lines:'M199 93Q244 115 292 83M212 221Q246 237 300 219M226 352Q255 326 282 354M233 420Q254 434 272 417M240 466Q253 451 273 467',
    nerves:[a('post',251,150,'Posterior thigh and knee'),
      a('superior',254,36,'Upper buttock','M167 0H350V92Q267 29 172 95Z'),
      a('middle',207,42,'Beside sacrum','M160 0H226Q232 55 191 89H160Z'),
      a('inferior',239,84,'Lower buttock','M186 81Q243 37 303 80Q245 121 186 87Z'),
      a('lat',302,117,'Outer thigh edge','M336 42Q266 98 303 192H371V42Z'),
      a('obt',218,136,'Medial thigh · variable','M177 98Q254 114 207 168H160Z'),
      a('ant',224,188,'Medial edge above knee','M176 168Q218 159 235 142Q246 183 201 222H160Z'),
      a('sap',223,315,'Medial calf margin','M160 205Q256 236 241 440H160Z'),
      a('lc',281,269,'Upper outer calf','M300 189Q251 241 280 346H352V194Z'),
      a('sur',256,369,'Posterolateral calf and ankle','M237 285Q258 280 277 251Q274 307 308 324V512H229Q246 337 237 285Z'),
      a('heel',251,474,'Heel','M156 440Q259 415 346 447V512H156Z')],
    roots:[a('S2',254,191,'Posterior thigh, knee and upper calf'),
      a('L2',294,62,'Outer hip and lateral thigh','M160 0H360V231C252 210 321 58 201 78L160 90Z'),
      a('S3',243,69,'Inferomedial buttock','M179 52C279 5 322 120 194 95Z'),
      a('S4',206,73,'Medial edge toward perianal skin','M174 55C244 37 235 100 175 83Z'),
      a('L3',222,173,'Medial thigh and knee margin','M178 92C227 115 239 221 221 263H151Z'),
      a('L4',223,302,'Medial leg margin','M151 208Q238 245 246 433H151Z'),
      a('L5',285,293,'Lateral calf','M323 193Q269 204 253 380H354Z'),
      a('S1',259,401,'Distal calf and heel','M205 294Q235 323 254 361Q286 317 316 307V512H190Z')]}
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
  const abdomen={name:'Lower abdomen',box:'28 56 456 399',large:true,
    outline:'M69 80Q256 64 443 80Q391 189 451 283L439 427H285L256 376L227 427H73L61 283Q121 189 69 80Z',
    lines:'M249 139a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M85 269Q169 321 256 376Q343 321 427 269M256 170V350',
    nerves:[a('abdominal',184,149,'Around and below the umbilicus'),
      a('subcostal',115,253,'Lower abdominal wall','M30 189Q256 271 482 189V452H30Z'),
      a('hypogastric',256,297,'Suprapubic skin','M98 276Q256 222 414 276L256 383Z'),
      a('inguinal',219,386,'Upper inner thigh','M30 242Q256 397 482 242V455H30Z'),
      a('gen',148,375,'Upper anterior thigh','M30 238L183 337L202 454H30ZM482 238L329 337L310 454H482Z')],
    roots:[a('T10',256,138,'Umbilical level'),
      a('T11',161,222,'Between umbilicus and groin','M20 149Q256 205 492 149V452H20Z'),
      a('T12',169,319,'Midpoint of inguinal ligament','M20 229Q256 304 492 229V452H20Z'),
      a('L1',187,389,'Just below the inguinal ligament','M20 269Q256 440 492 269V455H20Z')]}
  const views={anterior,posterior,lateral,medial,dorsal,plantar,abdomen}
  function regions(view,layer,detail){
    return views[view][layer].map(zone=>({...zone,layer,key:view+'-'+layer+'-'+zone.id,
      answer:detail?zone.id:parent[zone.id]||zone.id}))
  }
  const grade=(items,picks)=>items.map(a=>!picks[a.key]?'missing':picks[a.key]===a.answer?'correct':'wrong')
  return {views,regions,names,grade,page:'ls-sensory.html',distractors:['sur','df','sap']}
})()
if(typeof module!=='undefined')module.exports=Atlas
