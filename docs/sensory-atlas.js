// All coordinates refer to the same 512-unit surface within a view.
// Later shapes cover earlier shapes. Geometry is a teaching approximation,
// independent of the plexus graph and of the order of the answer bank.
const Atlas=(()=>{
  const names={
    supra:'Supraclavicular nerves',icb:'Intercostobrachial nerve',
    ax:'Axillary nerve',rad:'Radial nerve',mc:'Musculocutaneous nerve',
    med:'Median nerve',uln:'Ulnar nerve',ma:'Medial cutaneous nerve of arm',
    mf:'Medial cutaneous nerve of forearm',upper:'Superior lateral cutaneous nerve of arm',
    lower:'Inferior lateral cutaneous nerve of arm',post:'Posterior cutaneous nerve of arm',
    pf:'Posterior cutaneous nerve of forearm',lf:'Lateral cutaneous nerve of forearm',
    sr:'Superficial radial nerve',du:'Dorsal cutaneous branch of ulnar nerve',
    mp:'Palmar cutaneous branch of median nerve',up:'Palmar cutaneous branch of ulnar nerve',
    md:'Median palmar digital nerves',ud:'Ulnar palmar digital nerves'
  }
  for(const id of ['C3','C4','C5','C6','C7','C8','T1','T2']){
    names[id]=(id[0]==='C'?'Cervical ':'Thoracic ')+id[1]+' ('+id+')'
  }
  const parent={upper:'ax',lower:'rad',post:'rad',pf:'rad',lf:'mc',sr:'rad',du:'uln',mp:'med',md:'med',up:'uln',ud:'uln'}
  const all='M0 0H512V512H0Z'
  const area=(id,x,y,site,d=all)=>({id,x,y,site,d})
  const cap=area('supra',255,25,'Shoulder cap','M180 0H320V40Q255 56 180 39Z')
  const shoulder=area('C4',255,26,'Shoulder tip','M180 0H320V46Q255 66 180 42Z')
  const front={
    name:'Anterior',box:'148 0 216 512',
    outline:'M236 202 C235 166 218 142 217 98 C216 63 200 27 236 10 C269 -2 296 23 294 55 Q291 76 283 85 Q286 147 282 189 C294 239 268 303 269 354 Q271 366 292 378 L306 391 Q323 405 302 405 L284 395 Q277 399 279 421 L277 474 Q269 493 263 472 L262 485 Q257 498 250 485 L249 475 Q237 502 238 470 Q228 486 226 469 L224 391 Q229 365 226 337 Q201 249 236 202Z',
    nerves:[
      area('ma',232,148,'Medial upper arm'),
      area('icb',227,96,'Near the axilla','M180 40H249Q241 82 239 103L214 130H180Z'),
      area('lower',268,157,'Distal outer arm','M256 65H320V215H241Q264 151 256 65Z'),
      area('upper',267,75,'Lower deltoid','M231 17H320V91Q280 132 255 108Q229 75 231 17Z'),cap,
      area('mf',232,264,'Inner forearm','M180 187Q247 211 322 182V376H180Z'),
      area('lf',268,254,'Outer forearm','M252 199Q273 197 310 186V368H251Q265 299 249 253Q243 228 252 199Z'),
      area('med',268,401,'Thumb side of palm','M196 356Q251 365 317 353V512H196Z'),
      area('sr',293,388,'Radial edge of thumb base','M272 360Q279 396 316 400L320 351Z'),
      area('uln',233,408,'Little finger side','M190 356L241 361Q235 399 244 424L244 512H190Z')
    ],
    roots:[
      area('C5',268,145,'Outer upper arm'),shoulder,
      area('T1',236,172,'Inner arm and forearm','M179 70L229 67Q253 138 252 199Q232 259 244 355H179Z'),
      area('T2',227,97,'Proximal inner arm','M190 62H239Q248 103 218 133H190Z'),
      area('C6',271,251,'Outer forearm and thumb','M283 180Q232 228 245 299Q254 369 262 425L280 512H340V170Z'),
      area('C7',258,411,'Central hand','M229 369Q249 338 259 291Q269 342 279 382L267 512H230Z'),
      area('C8',233,408,'Ulnar hand','M184 292Q240 325 247 367L244 512H184Z')
    ]
  }
  const back={
    name:'Posterior',box:front.box,
    outline:'M229 87C197 48 224 -5 264 11 Q308 25 291 95 Q293 133 287 179 Q303 219 287 313 L283 380 Q292 416 274 477 L268 474 Q263 503 256 490 Q249 504 245 488 Q232 498 231 418 Q218 449 206 440 L219 409 Q221 394 241 374 Q250 342 234 259 Q231 225 234 189Q226 127 229 87Z',
    nerves:[
      area('post',260,140,'Back of arm'),
      area('ma',284,157,'Inner arm margin','M290 67H326V223H270Q284 161 276 121Z'),
      area('icb',284,97,'Upper inner arm','M274 59H319V116L282 128Z'),
      area('lower',236,163,'Outer arm above elbow','M180 60L249 74Q235 127 251 193L214 215H180Z'),
      area('upper',240,73,'Posterior deltoid','M183 23H258Q274 63 247 108L185 91Z'),cap,
      area('pf',261,263,'Back of forearm','M182 188Q262 228 324 188V387H182Z'),
      area('lf',241,240,'Outer forearm margin','M180 190L243 202Q256 258 251 383H180Z'),
      area('mf',285,240,'Inner forearm margin','M278 204L320 187V390H273Q282 286 278 204Z'),
      area('sr',247,404,'Dorsoradial hand','M180 364Q252 378 320 359V512H180Z'),
      area('du',279,407,'Dorsoulnar hand','M267 368Q260 402 266 431L265 512H320V354Z'),
      area('md',252,478,'Distal radial digits','M220 457Q244 447 265 455V512H220Z')
    ],
    roots:[
      area('C5',245,151,'Outer arm'),shoulder,
      area('T1',282,168,'Inner arm and forearm','M280 61Q263 130 275 216L286 380H320V61Z'),
      area('T2',285,91,'Proximal medial arm','M271 66H320V133L282 119Z'),
      area('C6',245,262,'Radial forearm and thumb','M180 194Q226 185 254 218L260 512H180Z'),
      area('C7',265,263,'Central posterior forearm','M251 184Q262 224 251 320L244 512H276L275 281Q284 219 251 184Z'),
      area('C8',275,405,'Ulnar wrist and hand','M290 239Q258 332 265 413L261 512H320V240Z')
    ]
  }
  const lateral={
    name:'Lateral',box:front.box,
    outline:'M223 96 C199 47 230 4 260 9 C302 8 314 76 289 100 Q287 169 284 208 Q283 271 269 365 L271 422 Q268 464 248 501 Q237 500 242 452 L240 429Q237 469 225 444Q220 403 234 370Q240 347 232 262Q228 238 235 209Q222 168 223 96Z',
    nerves:[area('lower',248,154,'Lower lateral arm'),
      area('post',280,143,'Posterior arm margin','M269 64Q285 143 261 210H310V64Z'),
      area('upper',255,75,'Deltoid patch','M184 12H320V92Q264 144 214 112Z'),cap,
      area('lf',247,269,'Thumb-side forearm','M180 187Q255 223 320 186V389H180Z'),
      area('pf',274,251,'Posterior forearm margin','M269 201Q281 233 259 367H320V180Z'),
      area('sr',255,399,'Dorsal thumb base','M180 368Q248 354 320 368V512H180Z'),
      area('md',247,462,'Visible distal digits','M180 413Q249 443 300 444V512H180Z')],
    roots:[area('C5',248,151,'Lateral arm'),shoulder,
      area('C6',249,282,'Radial forearm and thumb','M180 180Q266 233 320 170V512H180Z'),
      area('C7',280,251,'Posterior edge','M270 188Q288 239 261 373L249 512H320V161Z')]
  }
  const medial={
    name:'Medial',box:front.box,
    outline:'M231 90C216 51 241 5 271 12Q307 18 296 86Q288 141 277 193Q294 238 271 325L266 373Q277 407 263 449L252 490Q243 498 241 480L236 471L229 427Q222 406 231 371Q233 327 219 251Q213 223 227 192Q215 126 231 90Z',
    lines:'M231 90Q259 117 295 83M226 197Q254 213 277 193M231 368Q251 375 266 371M238 432L244 478M250 429L252 470',
    nerves:[area('ma',250,154,'Medial arm'),
      area('icb',259,94,'Proximal medial arm','M180 16H322V127Q251 107 190 138Z'),
      area('mf',250,259,'Medial forearm','M180 181Q248 209 316 180V393H180Z'),
      area('uln',248,416,'Ulnar hand margin','M180 361Q250 373 320 358V512H180Z')],
    roots:[area('T1',249,221,'Medial elbow and forearm'),
      area('T2',260,80,'Proximal medial arm','M180 0H329V113Q260 163 180 120Z'),
      area('C8',248,402,'Ulnar forearm and hand','M181 243Q259 331 323 215V512H180Z')]
  }
  const palmar={
    name:'Palmar',box:'44 0 420 512',
    outline:'M128 502 Q135 428 109 397 Q76 345 74 222 Q65 181 104 211 L155 287 Q169 302 181 257 L168 76 C166 36 200 27 206 65 L220 203 Q230 210 238 198 L244 30 Q258 -8 282 21 L292 192 Q297 212 302 194 L316 53 Q329 16 352 46 L341 213 Q346 233 355 214 L396 112 Q419 85 422 125 L376 300 Q351 389 329 430 L324 506Z',
    nerves:[area('md',263,104,'Radial digits'),
      area('ud',389,177,'Ulnar digits','M337 0Q334 133 317 266L361 331H480V0Z'),
      area('mp',193,385,'Thenar palm','M64 294Q223 338 349 272V512H64Z'),
      area('up',304,372,'Hypothenar palm','M317 266Q264 306 256 512H440V277Z'),
      area('sr',104,354,'Radial edge of thenar eminence · variable','M56 254Q143 378 133 459L50 449Z')],
    roots:[area('C7',265,155,'Middle finger and central palm'),
      area('C6',131,310,'Thumb and radial palm','M0 0H203Q213 158 181 274Q209 388 196 512H0Z'),
      area('C8',320,303,'Ulnar digits and palm','M298 0Q315 197 283 270Q261 349 278 512H470V0Z')]
  }
  const dorsal={
    name:'Dorsal',box:palmar.box,
    outline:'M165 491Q163 447 150 390L134 264L105 134 Q102 106 129 117 L168 234 Q184 243 177 206 L168 65 Q171 30 196 46 L220 205Q227 211 229 201L237 28Q247 -2 272 17L276 202Q283 210 288 199L312 56Q322 25 343 46Q350 73 335 210L344 290Q354 295 370 250Q386 192 424 193Q441 193 414 234L389 321Q375 373 323 429L303 494Q230 510 165 491Z',
    nerves:[area('sr',297,314,'Radial dorsum and first web'),
      area('du',186,293,'Ulnar dorsum','M180 0Q191 135 203 220Q252 370 234 512H55V0Z'),
      area('md',255,48,'Radial nail beds','M180 0L192 137Q260 105 354 144V0ZM369 229Q397 240 431 268L467 154H369Z'),
      area('ud',125,136,'Ulnar nail beds','M62 0H180L192 137L160 145L154 171H62Z')],
    roots:[area('C7',256,253,'Middle digit and central dorsum'),
      area('C6',356,302,'Thumb and radial dorsum','M347 0Q348 210 296 283L268 512H490V0Z'),
      area('C8',182,282,'Ulnar digits and dorsum','M222 0Q218 218 226 277L208 512H56V0Z')]
  }
  const neck={
    name:'Shoulder',box:'0 48 411 312',
    outline:'M0 157Q80 159 154 146Q191 136 222 149C273 140 333 119 366 90L382 164Q286 203 265 274L251 333Q227 298 177 298Q93 309 0 294Z',
    nerves:[area('upper',92,204,'Deltoid'),
      area('supra',244,164,'Clavicle and shoulder','M95 97Q140 258 400 197V48H95Z'),
      area('icb',226,271,'Axilla','M0 258Q122 215 324 222V360H0Z')],
    roots:[area('C5',75,207,'Lateral arm'),
      area('C4',215,174,'Shoulder tip','M125 70Q144 264 420 220V38H125Z'),
      area('C3',325,136,'Base of neck','M271 62Q274 159 399 186V48Z'),
      area('T2',222,275,'Axillary fold','M0 269Q163 215 308 232V360H0Z')]
  }
  const views={anterior:front,posterior:back,lateral,medial,palmar,dorsal,shoulder:neck}
  function regions(view,layer,detail){
    return views[view][layer].map(a=>({...a,key:view+'-'+layer+'-'+a.id,
      answer:detail?a.id:parent[a.id]||a.id,layer}))
  }
  function grade(items,picks){
    return items.map(a=>!picks[a.key]?'missing':picks[a.key]===a.answer?'correct':'wrong')
  }
  return {views,regions,names,grade}
})()
if(typeof module!=='undefined')module.exports=Atlas
