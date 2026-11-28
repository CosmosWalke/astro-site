// Пять Домов: короткий брифинг для новичка. Источник: кодекс пяти Домов и единый канон (принадлежность карт).
// Цвета Домов те же, что на карте войны.
// В блоке карт только карты Edition I с чёткой принадлежностью Дому.

export interface HouseCard {
  id: number
  name: string
  kind: 'Hero' | 'Ship' | 'World'
  img: string
}

export interface House {
  id: string
  name: string
  fullName: string
  color: string
  motto: string
  mottoEn: string
  tagline: string
  story: string
  cards: HouseCard[]
}

export const HOUSES: House[] = [
  {
    id: 'federation',
    name: 'Federation',
    fullName: 'Federation of Solar Systems',
    color: '#5E9BE8',
    motto: 'Scientia · Concordia · Progressio',
    mottoEn: 'Knowledge · Concord · Progress',
    tagline: 'Order first.',
    story:
      'The Federation is an alliance of star systems that runs on law and science. They were the first to learn how to pull Astro out of the Void safely, and they wrote the rules everyone else breaks. They believe Astro must be shared by law, or the galaxy will tear itself apart over it. Their weak spot: they talk while others act. And behind the clean white fleets there are black ships that watch everything.',
    cards: [
      { id: 36, name: 'Captain Orion Blaze', kind: 'Hero', img: '/cards/astronauts/LEGENDARY-Captain Orion Blaze.webp' },
      { id: 53, name: 'Lieutenant Vega Stride', kind: 'Hero', img: '/cards/astronauts/COMMON-Lieutenant Vega Stride.webp' },
      { id: 49, name: 'Valeria Storm', kind: 'Hero', img: '/cards/astronauts/EPIC-Valeria Storm.webp' },
      { id: 91, name: 'Solar Lance', kind: 'Ship', img: '/cards/ships/RARE-Solar Lance.webp' },
      { id: 102, name: 'Nova Striker', kind: 'Ship', img: '/cards/ships/COMMON-Nova Striker.webp' },
    ],
  },
  {
    id: 'vorkhan',
    name: 'Vorkhan',
    fullName: 'House Vorkhan',
    color: '#E8465E',
    motto: 'Pugna · Honor · Imperium',
    mottoEn: 'Battle · Honour · Empire',
    tagline: 'Take it and hold it.',
    story:
      "Vorkhan is a warrior dynasty, a clan bound by blood. They take Astro by force and believe only the strong have the right to touch it. Their mines give more than anyone's, because they do not flinch at losses. They are not savages: they live by a strict code of honour and loyalty to the clan. But behind the parades there are blood oaths sworn by torchlight.",
    cards: [
      { id: 85, name: 'Hyperia', kind: 'World', img: '/cards/planets/COMMON-Hyperia.webp' },
      { id: 83, name: 'Infernum IX', kind: 'World', img: '/cards/planets/COMMON-Infernum IX.webp' },
    ],
  },
  {
    id: 'mercanti',
    name: 'Mercanti',
    fullName: 'Mercanti Veris, the True Merchants',
    color: '#E8A33D',
    motto: 'Lucro · Fides · Itinera',
    mottoEn: 'Profit · Faith · Pathways',
    tagline: 'Everyone pays.',
    story:
      'The Mercanti are a trading guild of many species, older than most empires. They own no mines. They own the routes: whoever digs Astro out still needs the Mercanti to move it. They sell to every side and take no part in the quarrel. A Mercanti contract is sacred, and whoever breaks one is hunted to the edge of the galaxy. Under the golden stations run smuggling lanes and deals nobody signs in daylight.',
    cards: [
      { id: 35, name: 'Xyloz the Whisperer', kind: 'Hero', img: '/cards/aliens/RARE-Xyloz the Whisperer.webp' },
      { id: 109, name: 'Nebula Nomad', kind: 'Ship', img: '/cards/ships/COMMON-Nebula Nomad.webp' },
      { id: 76, name: 'Eclipse Minor', kind: 'World', img: '/cards/planets/COMMON-Eclipse Minor.webp' },
    ],
  },
  {
    id: 'vergent',
    name: 'Vergent',
    fullName: 'The Vergent',
    color: '#3FC878',
    motto: 'Conivnctio · Evolvtio · Unitas',
    mottoEn: 'Connection · Evolution · Unity',
    tagline: 'Grow it.',
    story:
      'The Vergent do not mine Astro. They grow it. They bring crystals up from the Void and plant them in living worlds, where plants and creatures become part Astro, part alive. Their name means those who stand on the edge: between nature and science, between human and something more. Nobody fully understands what they want. Sometimes their gardens heal. Sometimes they get out of control.',
    cards: [
      { id: 62, name: 'Aetheris', kind: 'World', img: '/cards/planets/RARE-Aetheris.webp' },
      { id: 75, name: 'Duskara', kind: 'World', img: '/cards/planets/COMMON-Duskara.webp' },
      { id: 82, name: 'The Everdark', kind: 'World', img: '/cards/planets/COMMON-THE EVERDARK.webp' },
    ],
  },
  {
    id: 'ophus',
    name: 'Ophus',
    fullName: 'The Ophus Order',
    color: '#9B7BE8',
    motto: 'Veritas · Occvlta · Transformatio',
    mottoEn: 'Truth · Hidden · Transformation',
    tagline: 'Listen.',
    story:
      'The Ophus Order are mystics. They believe Astro is a language, and that something in the deep Void is speaking through it. They go deeper into the Void than anyone, not to dig but to listen, and many come back changed. Their seers know things no one should be able to know. They are the only House that feels something is coming. They do not know what.',
    cards: [
      { id: 65, name: 'Oracles Cradle', kind: 'World', img: '/cards/planets/RARE-Oracles Cradle.webp' },
      { id: 78, name: 'Nirvanna-4', kind: 'World', img: '/cards/planets/COMMON-Nirvanna-4.webp' },
    ],
  },
]
