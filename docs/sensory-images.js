// Paths are traced in a 512-unit square over the local anatomical views.
// These show representative skin patches, not precise innervation boundaries.
const sensoryIllustrations = (() => {
  const patches = {
    acJoint:'M195 156 Q209 145 227 155 L224 174 Q210 184 195 172Z',
    clavicle:'M285 167 Q308 169 336 179 L332 194 Q303 183 283 183Z',
    upperChest:'M282 204 Q317 214 350 211 L345 243 Q304 244 280 231Z',
    neckFossa:'M292 143 L328 130 L338 155 Q314 167 292 158Z',
    axilla:'M218 273 Q232 263 246 277 L249 292 Q231 297 218 285Z',
    proximalArm:'M127 269 Q154 257 185 263 L190 286 L132 294Z',
    IndexRadial:'M171 106 L183 104 L186 146 L174 149Z',
    IndexUlnar:'M196 102 L207 100 L215 141 L202 143Z',
    MiddleRadial:'M245 74 L257 74 L256 121 L242 123Z',
    MiddleUlnar:'M270 74 L282 74 L285 122 L271 121Z',
    RingRadial:'M314 96 L326 97 L320 141 L305 140Z',
    RingUlnar:'M338 99 L348 100 L346 142 L333 141Z',
    LittleRadial:'M383 151 L393 154 L380 186 L370 182Z',
    LittleUlnar:'M404 158 L413 161 L403 195 L393 190Z',
    lateralElbow:'M266 186 Q273 181 278 188 L277 195 Q270 199 265 193Z',
    medialElbow:'M218 185 Q224 181 230 187 L230 194 Q224 198 218 193Z',
    deltoidPatch:'M224 57 Q255 44 290 57 Q291 91 257 114 Q225 95 224 57Z',
    outerArm:'M234 139 Q255 130 280 139 L275 183 Q257 198 240 185Z',
    backArm:'M238 87 Q256 99 282 83 L273 167 Q261 184 243 170Z',
    innerArm:'M221 141 L239 147 L238 184 L223 180Z',
    outerForearm:'M244 227 Q258 215 275 229 L265 329 L244 329 Q236 250 244 227Z',
    frontOuter:'M253 209 Q271 209 276 222 Q280 246 264 337 L251 337Z',
    innerForearm:'M219 216 Q228 207 242 212 L241 337 L228 337 Q226 303 218 259Z',
    rearOuter:'M238 223 L251 225 L258 338 L248 338 Q232 255 238 223Z',
    rearInner:'M274 220 L287 215 Q297 248 280 337 L270 337Z',
    backForearm:'M250 229 L275 229 L269 341 L258 341Z',
    thenar:'M145 339 Q157 300 202 275 Q259 292 246 372 Q232 431 192 421 Q157 394 145 339Z',
    hypothenar:'M309 332 Q337 309 371 318 Q370 376 338 430 L301 426Z',
    radialPalm:'M222 398 Q248 375 268 375 L268 430 L217 427Z',
    firstWeb:'M296 248 Q323 239 339 294 L359 300 L337 338 L292 316Z',
    radialHand:'M291 219 L329 222 L310 355 L275 349Z',
    handBorder:'M147 260 L176 251 L204 392 L174 400Z',
    thumbBase:'M101 274 L137 261 L155 298 L119 330Z',
    indexBase:'M177 157 L215 150 L226 201 L185 211Z',
    middleBase:'M244 136 L283 136 L284 198 L246 198Z',
    ringOuter:'M309 154 L325 156 L319 206 L301 201Z',
    ringInner:'M326 156 L343 158 L337 212 L320 206Z',
    littleBase:'M373 185 L397 195 L385 236 L357 221Z',
    thumbBack:'M379 243 L407 260 L389 306 L357 290Z',
    indexBack:'M307 156 L338 159 L330 211 L294 204Z',
    middleBack:'M238 149 L273 149 L270 203 L233 203Z',
    ringOuterBack:'M195 171 L211 168 L218 213 L200 218Z',
    ringInnerBack:'M177 173 L194 171 L199 218 L182 222Z',
    littleBack:'M123 215 L149 207 L164 251 L137 260Z',
    thumbPad:'M78 214 Q96 182 131 253 L98 266Z',
    indexPad:'M172 94 Q166 47 184 45 Q201 41 205 92Z',
    middlePad:'M247 64 Q245 13 263 13 Q282 13 279 64Z',
    ringOuterPad:'M317 90 Q320 40 336 39 L331 92Z',
    ringInnerPad:'M332 92 L337 39 Q354 40 346 94Z',
    littlePad:'M389 146 Q401 94 414 110 Q421 117 411 153Z',
    thumbNail:'M408 216 Q420 193 429 198 L417 226Z',
    indexNail:'M319 65 Q315 42 330 41 Q342 41 337 67Z',
    middleNail:'M244 40 Q240 13 255 12 Q268 12 265 40Z',
    ringOuterNail:'M184 45 Q194 44 194 70 L186 72Z',
    ringInnerNail:'M183 45 L185 72 Q175 75 175 56 Q175 46 183 45Z',
    littleNail:'M111 120 Q122 111 124 137 Q114 148 111 120Z'
  }
  function preview(site){
    const {name,view,image,id}=site
    const html=`<svg viewBox="0 0 512 512" role="img" aria-label="${name}, ${view} view">
      <image href="${image}" width="512" height="512"/>
      <path d="${patches[id]}" fill="#00d6ba" fill-opacity=".88" stroke="#003f49"
        stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    </svg>`
    return {html,cue:view[0].toUpperCase()+view.slice(1)+' view · The outlined teal patch marks the skin site, not an exact nerve boundary.'}
  }
  return {patches,preview}
})()
if(typeof module!=='undefined')module.exports=sensoryIllustrations
