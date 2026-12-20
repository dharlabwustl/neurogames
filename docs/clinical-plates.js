// Technique diagrams: an amber ring marks contact, arrows indicate stimulus direction.
function clinicalPlate(card,variant){
  if(card.image)return '<img alt="'+card.tap+'" src="'+card.image+'">'
  const hand='M129 221L124 178Q82 145 69 104Q68 89 84 98L110 124L90 50Q89 30 103 36L134 96L126 23Q128 7 142 19L158 91L166 34Q173 17 182 34L181 98L206 59Q221 45 222 65L205 150L184 183L189 221Z'
  const trunk='M129 15L121 38Q52 45 54 82L66 174L82 168L91 100Q110 157 94 219H226Q210 154 229 100L239 171L255 174L266 82Q268 48 199 38L191 15M122 38Q160 73 199 38M160 70V201M105 105Q133 117 160 106Q187 117 218 105M156 156a4 4 0 1 0 8 0a4 4 0 1 0 -8 0'
  const leg='M99 15Q97 61 125 95Q97 137 134 194Q129 213 146 215L239 216Q255 204 225 196L177 171Q173 130 182 104Q191 83 177 65L194 15M129 95Q154 81 181 96M154 111L158 172M140 190Q158 176 172 192'
  const sole='M123 186Q133 145 104 91Q77 47 103 43Q111 20 126 32Q136 8 154 28Q168 4 182 27Q218 3 215 60Q203 111 185 182C184 224 115 223 123 186ZM104 74L199 72M125 32L132 61M154 28L156 58M182 27L180 58'
  const thigh='M91 14L75 87L98 213H142L160 96L178 213H222L245 87L229 14ZM75 87L149 78L160 96L171 78L245 87M91 33H229'
  const pelvis='M65 40Q160 74 255 40L239 145Q224 209 160 215Q96 209 81 145ZM94 80Q138 65 159 112Q182 65 226 80Q214 156 160 184Q107 156 94 80ZM151 155a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M153 95Q161 80 167 95L160 116Z'
  const buttocks='M87 21Q88 55 61 103Q53 131 80 216H145L160 152L175 216H240Q264 141 258 103Q232 57 233 21M160 82V149M69 136Q117 167 160 141Q203 167 251 136'
  const sites={
    geigel:[thigh,139,109,'Upper inner thigh','M134 138L141 102'],
    gluteal:[buttocks,99,97,'Posterior gluteal skin','M99 97L137 116'],
    withdrawal:[sole,153,135,'Cutaneous trigger · schematic'],
    finger:[hand,151,86,'Palmar fingers'],hoffmann:[hand,136,23,'Middle fingernail','M136 22L139 65'],
    tromner:[hand,136,23,'Middle finger pad','M140 68L136 24'],digits:[hand,158,87,'Maintain extension','M157 98L141 38'],
    pectoral:[trunk,92,79,'Anterior axillary fold'],upper:[trunk,115,124,'Above umbilicus','M113 124L151 151'],
    lower:[trunk,207,186,'Below umbilicus','M207 186L169 161'],cremaster:[thigh,139,109,'Upper inner thigh','M134 138L141 102'],
    hamstring:[leg,129,94,'Posteromedial knee'],knee:[leg,176,83,'Patella','M176 83L176 121'],
    ankle:[leg,220,201,'Forefoot','M221 199Q245 175 231 148'],
    anal:[pelvis,144,155,'Perianal skin · schematic'],bulbo:[pelvis,160,99,'Genital stimulus · schematic'],
    plantar:[sole,142,180,'Lateral sole','M142 180Q134 138 115 87Q152 77 193 86'],
    Chaddock:[leg,147,185,'Lateral ankle','M137 178Q143 212 206 199'],
    Oppenheim:[leg,170,103,'Tibial border','M170 103L166 164'],
    Gordon:[leg,124,124,'Calf compression'],Schaefer:[leg,134,175,'Achilles compression']
  }
  if(card.id==='inverted')return '<img src="reflex-images/brachioradialis.png" alt="Tap over the radial forearm">'
  const [outline,x,y,label,arrow]=sites[variant]||sites[card.id]||sites.plantar
  return `<svg viewBox="0 0 320 254" role="img" aria-label="${label}">
    <defs><marker id="tip" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#ffc374"/></marker></defs>
    <rect width="320" height="254" fill="#091a2b"/>
    <path d="${outline}" stroke="#8fc1d4" fill="#244660" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="${x}" cy="${y}" r="10" fill="#ffc37433" stroke="#ffc374" stroke-width="3"/>
    ${arrow?'<path d="'+arrow+'" fill="none" stroke="#ffc374" stroke-width="3" marker-end="url(#tip)"/>':''}
    <text x="160" y="242" text-anchor="middle" fill="#e5f4ff" font-size="14">${label}</text></svg>`
}
