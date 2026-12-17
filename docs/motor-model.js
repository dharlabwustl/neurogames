const Motor = (() => {
  const plexus = typeof module === 'undefined' ? Plexus : require('./plexus-model.js')
  const trace = typeof module === 'undefined' ? route : require('./trace-model.js').route
  const actions = {
    protract:'Scapular protraction', retract:'Scapular retraction', rotate:'Upward scapular rotation',
    depress:'Clavicle depression', shoulder:'Shoulder abduction', adduct:'Shoulder adduction',
    internal:'Shoulder internal rotation', external:'Shoulder external rotation',
    forward:'Shoulder flexion', back:'Shoulder extension', elbow:'Elbow flexion',
    straighten:'Elbow extension', prone:'Forearm pronation', supine:'Forearm supination',
    wrist:'Wrist extension', flex:'Wrist flexion', radialShift:'Wrist radial deviation',
    ulnarShift:'Wrist ulnar deviation', pip:'Finger middle joint (PIP) flexion',
    dip:'Finger end joint (DIP) flexion', knuckle:'Finger knuckle (MCP) extension',
    thumbTip:'Thumb end joint flexion', thumbOpen:'Thumb end joint extension',
    opposition:'Thumb opposition', pinch:'Thumb adduction', lift:'Thumb palmar abduction',
    spread:'Finger abduction', close:'Finger adduction', curl:'Finger MCP flexion with IP extension',
    little:'Little finger opposition', littleFlex:'Little finger MCP flexion',
    palm:'Wrinkling skin of the hypothenar eminence'
  }
  // Selected actions, not an exhaustive biomechanics model. Branches grouped by parent.
  const rows = [
    ['Rhomboid major','dorsal_scapular','retract'],
    ['Rhomboid minor','dorsal_scapular','retract'],
    ['Serratus anterior','long_thoracic','protract rotate'],
    ['Subclavius','subclavius','depress'],
    ['Pectoralis minor','medial_pectoral','protract'],
    ['Pectoralis major','lateral_pectoral medial_pectoral','adduct internal forward'],
    ['Latissimus dorsi','thoracodorsal','back adduct internal'],
    ['Supraspinatus','suprascapular','shoulder'],
    ['Infraspinatus','suprascapular','external'],
    ['Subscapularis','upper_subscapular lower_subscapular','internal adduct'],
    ['Teres major','lower_subscapular','adduct internal back'],
    ['Teres minor','axillary','external'],
    ['Deltoid','axillary','shoulder forward back internal external'],
    ['Coracobrachialis','musculocutaneous','forward adduct'],
    ['Biceps brachii','musculocutaneous','elbow supine forward'],
    ['Brachialis (primary supply)','musculocutaneous','elbow'],
    ['Triceps brachii','radial','straighten back adduct'],
    ['Anconeus','radial','straighten'],
    ['Brachioradialis','radial','elbow'],
    ['Supinator','radial','supine'],
    ['Pronator teres','median','prone elbow'],
    ['Pronator quadratus','median','prone'],
    ['Flexor carpi radialis','median','flex radialShift'],
    ['Palmaris longus','median','flex'],
    ['Flexor carpi ulnaris','ulnar','flex ulnarShift'],
    ['Extensor carpi radialis longus','radial','wrist radialShift'],
    ['Extensor carpi radialis brevis','radial','wrist radialShift'],
    ['Extensor carpi ulnaris','radial','wrist ulnarShift'],
    ['Flexor digitorum superficialis','median','pip'],
    ['Flexor digitorum profundus (digits 2–3)','median','dip'],
    ['Flexor digitorum profundus (digits 4–5)','ulnar','dip'],
    ['Flexor pollicis longus','median','thumbTip'],
    ['Extensor digitorum','radial','knuckle'],
    ['Extensor indicis','radial','knuckle'],
    ['Extensor digiti minimi','radial','knuckle'],
    ['Extensor pollicis longus','radial','thumbOpen'],
    ['Extensor pollicis brevis','radial','thumbMcp'],
    ['Abductor pollicis longus','radial','thumbRadial'],
    ['Abductor pollicis brevis','median','lift'],
    ['Flexor pollicis brevis (superficial head)','median','thumbBend'],
    ['Flexor pollicis brevis (deep head)','ulnar','thumbBend'],
    ['Opponens pollicis','median','opposition'],
    ['Adductor pollicis','ulnar','pinch'],
    ['Lumbricals 1–2','median','curl'],
    ['Lumbricals 3–4','ulnar','curl'],
    ['Dorsal interossei','ulnar','spread curl'],
    ['Palmar interossei','ulnar','close curl'],
    ['Abductor digiti minimi','ulnar','spread'],
    ['Opponens digiti minimi','ulnar','little'],
    ['Flexor digiti minimi brevis','ulnar','littleFlex'],
    ['Palmaris brevis','ulnar','palm']
  ]
  Object.assign(actions, {thumbMcp:'Thumb MCP extension', thumbRadial:'Thumb radial abduction',
    thumbBend:'Thumb MCP flexion'})
  const muscles = rows.map(([name,n,a])=>({
    id:'muscle-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-'), name, nerves:n.split(' '), actions:a.split(' ')
  }))
  const nerves = [...new Set(muscles.flatMap(m=>m.nerves))]
  const labels = Object.fromEntries([...plexus.nodes,...muscles].map(x=>[x.id,x.name]))
  Object.assign(labels,actions)
  const paths = nerves.flatMap(n=>plexus.byId[n].levels.map(root=>trace(n,root)))
  function matches(field,id) {
    return muscles.filter(m=>m[field].includes(id)).map(m=>m.id)
  }
  return {actions,muscles,nerves,labels,paths,matches}
})()
if (typeof module !== 'undefined') module.exports = Motor
