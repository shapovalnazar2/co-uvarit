export const products = {
  vajcia: 'Vajcia',
  chlieb: 'Chlieb',
  paradajky: 'Paradajky',
  syr: 'Syr',
  zemiaky: 'Zemiaky',
  cibula: 'Cibuľa',
  cesnak: 'Cesnak',
  uhorka: 'Uhorka',
  cestoviny: 'Cestoviny',
  muka: 'Múka',
  mlieko: 'Mlieko',
  olej: 'Olej',
}

// Kľúče v zozname surovín sú rovnaké ako v objekte products.
export const recipes = [
  {
    id: 'hrianky',
    name: 'Hrianky s vajíčkom',
    minutes: 10,
    ingredients: { vajcia: '2 ks', chlieb: '2 krajce', paradajky: '1 ks' },
    steps: [
      'Chlieb opeč z oboch strán na suchej panvici.',
      'Na nepriľnavú panvicu rozbi vajcia a pod pokrievkou ich pomaly peč, kým stuhnú.',
      'Paradajku nakrájaj na plátky. Na každú hrianku polož plátky paradajky a jedno volské oko.',
    ],
  },
  {
    id: 'spagety',
    name: 'Paradajkové špagety',
    minutes: 20,
    ingredients: { cestoviny: '180 g špagiet', paradajky: '4 ks', cesnak: '2 strúčiky', syr: '40 g', olej: '1 lyžica' },
    steps: [
      'Špagety uvar vo vode podľa návodu na obale a sceď ich.',
      'Na oleji krátko opeč nasekaný cesnak. Pridaj paradajky nakrájané na kocky a dus ich 10 minút.',
      'Špagety premiešaj s omáčkou a posyp nastrúhaným syrom.',
    ],
  },
  {
    id: 'placky',
    name: 'Zemiakové placky',
    minutes: 30,
    ingredients: { zemiaky: '500 g', vajcia: '1 ks', muka: '3 lyžice', cesnak: '2 strúčiky', olej: '3 lyžice' },
    steps: [
      'Zemiaky ošúp, nastrúhaj a vytlač z nich prebytočnú vodu.',
      'Primiešaj vajce, múku a pretlačený cesnak.',
      'Na rozohriatom oleji vytvor lyžicou tenké placky. Opekaj ich z oboch strán dozlatista.',
    ],
  },
  {
    id: 'omeleta',
    name: 'Syrová omeleta',
    minutes: 8,
    ingredients: { vajcia: '3 ks', syr: '50 g' },
    steps: [
      'Vajcia rozšľahaj vidličkou a syr nastrúhaj.',
      'Vajcia nalej na teplú nepriľnavú panvicu a pomaly peč, kým okraje stuhnú.',
      'Na polovicu omelety nasyp syr, prelož ju a dopeč pod pokrievkou.',
    ],
  },
  {
    id: 'toast',
    name: 'Zapekaný chlieb so syrom',
    minutes: 12,
    ingredients: { chlieb: '2 krajce', paradajky: '1 ks', syr: '60 g' },
    steps: [
      'Rúru predhrej na 200 °C. Chlieb polož na plech.',
      'Na chlieb rozlož tenké plátky paradajky a posyp ich syrom.',
      'Zapekaj 6 až 8 minút, kým sa syr roztopí a okraje zhnednú.',
    ],
  },
  {
    id: 'salat',
    name: 'Uhorkový šalát s paradajkami',
    minutes: 10,
    ingredients: { uhorka: '1 ks', paradajky: '3 ks', cibula: '½ ks', olej: '1 lyžica' },
    steps: [
      'Uhorku a paradajky umy a nakrájaj na menšie kúsky.',
      'Cibuľu nakrájaj na tenké pásiky a pridaj do misy k zelenine.',
      'Šalát pokvapkaj olejom, premiešaj a nechaj krátko odležať.',
    ],
  },
  {
    id: 'prazenica',
    name: 'Praženica na cibuľke',
    minutes: 10,
    ingredients: { vajcia: '3 ks', cibula: '½ ks', olej: '1 lyžička' },
    steps: [
      'Cibuľu nakrájaj nadrobno a na oleji ju opeč dosklovita.',
      'Vajcia rozšľahaj a vlej k cibuľke.',
      'Na miernom ohni miešaj vareškou, kým vajcia stuhnú.',
    ],
  },
  {
    id: 'zemiaky',
    name: 'Zapekané zemiaky',
    minutes: 45,
    ingredients: { zemiaky: '500 g', syr: '100 g', mlieko: '150 ml', cesnak: '1 strúčik' },
    steps: [
      'Rúru predhrej na 200 °C. Ošúpané zemiaky nakrájaj na tenké kolieska.',
      'Kolieska ulož do malej zapekacej misy a zalej mliekom s pretlačeným cesnakom.',
      'Peč prikryté 25 minút. Odkry, posyp syrom a dopekaj ešte 10 až 15 minút domäkka.',
    ],
  },
  {
    id: 'palacinky',
    name: 'Jemné palacinky',
    minutes: 20,
    ingredients: { muka: '120 g hladkej múky', vajcia: '1 ks', mlieko: '250 ml', olej: '1 lyžica' },
    steps: [
      'Vajce rozšľahaj s mliekom. Postupne pridávaj múku a vymiešaj hladké cesto.',
      'Panvicu potri olejom. Nalej na ňu trochu cesta a nakláňaním ho rozlej do tenkej vrstvy.',
      'Keď sa okraje začnú oddeľovať, palacinku otoč a dopeč. Takto spracuj zvyšok cesta.',
    ],
  },
]
