import '../themes/journeyFood.css';

function Plate({ x = 315, y = 250, width = 420, height = 112, children }) {
  return <g>
    <ellipse className="food-shadow" cx={x + 5} cy={y + 20} rx={width / 2} ry={height / 2} />
    <ellipse className="food-ceramic" cx={x} cy={y} rx={width / 2} ry={height / 2} />
    <ellipse className="food-fine" cx={x} cy={y - 2} rx={width / 2 - 13} ry={height / 2 - 10} />
    {children}
  </g>;
}

function Bowl({ x, y, width = 104, height = 45, clay = false, filling = 'food-curry', children }) {
  const radius = width / 2;
  return <g transform={`translate(${x} ${y})`}>
    <path className={clay ? 'food-clay' : 'food-ceramic'} d={`M-${radius} 0Q-${radius - 8} ${height} 0 ${height}Q${radius - 8} ${height} ${radius} 0Z`} />
    <path className="food-fine" d={`M-${radius - 11} 18Q0 ${height + 8} ${radius - 11} 18`} />
    <ellipse className={clay ? 'food-clay' : 'food-ceramic'} rx={radius} ry={width * .19} />
    <ellipse className={filling} cy="-1" rx={radius - 5} ry={width * .15} />
    {children}
  </g>;
}

function Steam({ x, y }) {
  return <g className="food-steam" transform={`translate(${x} ${y})`}>
    <path d="M-13 0c-13-15 14-19 1-36M8-6c-12-13 12-19 2-31" />
  </g>;
}

function Chai({ x, y }) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse className="food-shadow" cy="82" rx="46" ry="12" />
    <path className="food-clay" d="M-39 0l10 73q28 17 57 0L39 0Z" />
    <path className="food-fine" d="M-35 19q35 14 70 0M-33 35q33 12 66 0M-31 56q31 12 62 0M-27 70q27 10 54 0" />
    <ellipse className="food-clay" rx="39" ry="13" />
    <ellipse className="food-tea" cy="-1" rx="33" ry="9" />
    <path className="food-highlight" d="M-24-3q12-6 27-3" />
    <Steam x={0} y={-28} />
  </g>;
}

function BananaLeaf() {
  return <g>
    <path className="food-shadow" d="M83 207q223-71 477-7l-22 97q-225 47-431-9Z" />
    <path className="food-leaf" d="M80 186q217-64 480-8l-23 109q-224 39-432-11Z" />
    <path className="food-leaf-vein" d="M91 229q230-22 458 6M149 223l-11-48m20 48-27 59m88-62-9-56m17 57-25 72m80-74-1-59m7 61-21 77m75-76 4-61m3 63-15 74m67-72 8-58m1 60-10 67m59-61 8-58m2 61-7 48" />
  </g>;
}

function Baati({ x, y, scale = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path className="food-bread" d="M-43 7c-8-32 10-52 42-53 31-1 53 20 47 46-5 26-28 37-53 32-20-1-32-10-36-25Z" />
    <path className="food-toast" d="M-30-14q4-19 23-20l-6 10Zm41 31q17-3 23-18l-1 13-16 12Z" />
    <path className="food-fine" d="m-19-24 16 15-8 12m8-12 23-10m-23 10 7 21m-32-7 4 3m43-31 4 4M-20 14l4 2" />
  </g>;
}

function Jalebi({ x, y, scale = 1, rotation = 0 }) {
  return <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <path className="food-jalebi-outline" d="M-23 8C-42-7-20-30-3-15 13 0-13 19-20 4-29-13-4-35 14-21 36-3 2 24-3 7-8-10 22-25 32-6 45 17 13 37-3 25-20 13-8-8 7-5 26-2 20 26 2 28-25 32-42 15-23 8Z" />
    <path className="food-jalebi" d="M-23 8C-42-7-20-30-3-15 13 0-13 19-20 4-29-13-4-35 14-21 36-3 2 24-3 7-8-10 22-25 32-6 45 17 13 37-3 25-20 13-8-8 7-5 26-2 20 26 2 28-25 32-42 15-23 8Z" />
  </g>;
}

function Chickpeas({ dark = false }) {
  return <g className={dark ? 'food-chickpea-dark' : 'food-chickpea'}>
    {[[-30, -4], [-17, 6], [-9, -9], [4, 2], [20, -7], [30, 5], [7, 12]].map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="6" ry="4.5" />)}
    <path className="food-herb-line" d="m-13-10 8-4 8 5m-8-5 1 9m17-2 7-4 4 6" />
  </g>;
}

function BedaiBreakfast() {
  return <>
    <path className="food-cloth" d="m102 220 201-81 111 117-181 71Z" />
    <path className="food-fine" d="m116 222 119 93m-97-103 123 90" />
    <Plate x={278} y={244} width={366} height={111} />
    <g transform="translate(236 206) scale(1.6 .85)"><Baati x={0} y={0} /></g>
    <g transform="translate(182 240) scale(1.25 .82)"><Baati x={0} y={0} /></g>
    <Jalebi x={329} y={222} scale={1.05} rotation={-8} />
    <Jalebi x={359} y={253} scale={.95} rotation={17} />
    <Chai x={478} y={146} />
    <path className="food-fine" d="m389 284 5-2m-15 8 3 1m26-17 3 2" />
  </>;
}

function KhandviRoll({ x, y, rotation = 0 }) {
  return <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
    <path className="food-khandvi" d="M0-19 61-41c25 4 30 34 6 46L0 27Z" />
    <path className="food-khandvi-fold" d="m7-11 57-24m-48 47 51-21" />
    <ellipse className="food-khandvi-face" cy="4" rx="18" ry="23" />
    <path className="food-khandvi-fold" d="M-7 17C-22 2-4-21 10-10 26 7 3 26-4 14-10 5 2-3 7 2q5 8-3 9" />
    <path className="food-coconut" d="m23-17 8 4m8-15 6 4m7-10 7 2m-27 13 5-3" />
    <g className="food-mustard"><circle cx="18" cy="-8" r="2" /><circle cx="42" cy="-20" r="2.2" /><circle cx="57" cy="-12" r="1.8" /></g>
  </g>;
}

function Khandvi() {
  return <>
    <path className="food-shadow" d="m100 233 304-88 138 107-316 79Z" />
    <path className="food-steel" d="m99 216 302-83q9-2 16 4l118 93q8 8-4 14l-303 77q-8 2-16-4L95 231q-8-8 4-15Z" />
    <path className="food-tray-inset" d="m118 222 285-77 109 90-286 72Z" />
    <KhandviRoll x={195} y={203} rotation={-5} />
    <KhandviRoll x={275} y={184} rotation={-2} />
    <KhandviRoll x={356} y={184} rotation={9} />
    <KhandviRoll x={223} y={255} rotation={-4} />
    <KhandviRoll x={306} y={247} rotation={4} />
    <KhandviRoll x={391} y={246} rotation={10} />
    <path className="food-herb" d="M300 191q-29 4-29-15 23-8 29 15Zm0 0q6-24 25-19-2 19-25 19Zm69 53q-27 3-25-15 22-5 25 15Zm0 0q9-23 26-14-7 17-26 14Z" />
    <path className="food-herb-line" d="m289 185 22 12m47 41 22 12" />
    <path className="food-chilli-green" d="M450 267q28 4 41-29 1 37-35 38Z" />
    <path className="food-herb-line" d="m450 269-9-3" />
    <path className="food-coconut" d="m185 258 9 3m85 30 8-4m149-28 7 3m-197-45 8 2" />
    <g className="food-mustard"><circle cx="204" cy="278" r="2" /><circle cx="288" cy="288" r="2.2" /><circle cx="426" cy="280" r="2" /></g>
  </>;
}

function KulchaLassi() {
  return <>
    <g transform="translate(457 104)">
      <ellipse className="food-shadow" cy="139" rx="47" ry="11" />
      <path className="food-steel" d="M-36 0l9 128q27 12 54 0L36 0Z" />
      <path className="food-fine" d="m-23 25 5 88m9-89 2 95m11-95-2 95m12-96-5 93" />
      <ellipse className="food-cream" rx="36" ry="12" />
      <path className="food-cream" d="M-22-4q7-15 19-9 14-9 24 8" />
      <path className="food-fine" d="m-10-7 3 2m10-4 4 2" />
    </g>
    <Plate x={285} y={260} width={394} height={104} />
    <Bowl x={153} y={196} width={116} filling="food-curry"><Chickpeas /></Bowl>
    <path className="food-bread" d="M205 216q20-52 86-50 72-6 115 38 23 24-1 48-43 41-121 33-84-4-79-69Z" />
    <path className="food-toast" d="M232 209q14-20 34-21l-11 14Zm55 52q24 9 39 0l-6 10-21 1Zm67-52q16-10 29 4l-14 5Z" />
    <path className="food-herb-line" d="m260 229 6-6 7 4m-7-4 1 11m53-39 5 6 8-3m-8 3-2 7m36 41 7-5 4 5m-7-5 1 10" />
    <path className="food-spice" d="m281 206 2 2m22 30 3-2m35-14 2 2m-71 14 2 1m64 34 2-1m-99-26 2 3m67-81 2 2" />
    <path className="food-cream" d="m292 213 26-7 7 16-27 7Z" />
  </>;
}

function Appam({ x, y, scale = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path className="food-cream" d="M-113-1C-118-50-57-75 1-72c64-3 115 28 111 67-5 43-62 63-121 60-62 2-99-22-104-56Z" />
    <ellipse className="food-appam-centre" cx="-2" cy="1" rx="58" ry="37" />
    {Array.from({ length: 36 }, (_, i) => {
      const angle = i * 2.39996;
      const radius = .7 + (i % 3) * .1;
      return <ellipse className="food-pore" key={i} cx={Math.cos(angle) * 105 * radius} cy={Math.sin(angle) * 60 * radius - 5} rx={i % 2 ? 2.3 : 3.3} ry="1.8" />;
    })}
  </g>;
}

function AppamStew() {
  return <>
    <BananaLeaf />
    <Appam x={258} y={205} scale={1.05} />
    <Appam x={229} y={247} scale={.91} />
    <Bowl x={449} y={216} width={141} height={63} clay filling="food-cream">
      <path className="food-vegetable" d="m-29-8 12-4 8 8-14 7Zm39 12 13-5 10 6-13 7Z" />
      <path className="food-herb" d="M-6-4q-10-12 5-13 7 9-5 13Zm13-1q5-14 16-9-2 12-16 9Z" />
      <path className="food-fine" d="m-34 8 6 3m30 0 6 1m28-17 8 2" />
    </Bowl>
    <Steam x={448} y={173} />
  </>;
}

function Gundruk() {
  return <>
    <path className="food-cloth" d="m88 243 283-85 166 113-288 57Z" />
    <path className="food-woven-line" d="m115 244 133 72m-119-79 132 75m-111-82 131 77m-94-68 262-60m-246 73 261-62m-244 76 260-65" />
    <Bowl x={449} y={188} width={139} height={58} filling="food-cream">
      <path className="food-steamed-rice" d="M-61-5q3-19 18-21 9-18 28-16 18-18 33-5 24-4 31 17 17 4 17 25-63 25-127 0Z" />
      <path className="food-rice-detail" d="m-41-18 5-2m7-11 5 2m6-9 4 2m13-1 6 2m9 8 5 3m10 3 5 2m-66 6 5 2m10-4 6 2m10-9 5 1m2 14 6-1m-37 6 5 1m24 1 4 1" />
    </Bowl>
    <ellipse className="food-shadow" cx="273" cy="285" rx="145" ry="24" />
    <path className="food-earthen" d="M137 186q7 89 81 105 58 16 118-5 57-23 70-100Z" />
    <path className="food-pot-line" d="M151 222q117 57 240-1m-216 38q96 39 191-1m-172 17q79 24 151-3" />
    <ellipse className="food-earthen" cx="272" cy="185" rx="135" ry="48" />
    <ellipse className="food-broth" cx="272" cy="183" rx="121" ry="38" />
    <g className="food-fermented-leaf">
      <path d="M185 182q5-14 19-13l10 7-7 9 15 7-10 9-19-7 3-9Zm43-22 20 1 8 10-13 6 10 11-17 2-10-11 6-8Zm45 24 16-9 13 6-4 10 14 8-15 9-21-8 6-9Zm42-24 18 5-5 10 14 7-9 10-20-8 6-9-11-5Zm34 34 11-13 12 5-8 9 3 12-15-2Zm-112 4 15-6 11 9-10 9-20-5Z" />
    </g>
    <path className="food-leaf-stem" d="m192 175 16 20m28-29 9 17m35 2 17 17m23-36 10 20m-91 14 14 5m101-15 6 11" />
    <path className="food-chilli" d="M266 158q15-2 26 9-20 4-26-9Zm57 39q16-3 27 6-19 8-27-6Z" />
    <path className="food-broth-light" d="M169 180q-7 10 8 14m84 12 10 2m73-44 11 4m-109-14 11-1" />
    <path className="food-wood" d="M419 271c-19 5-23 18-9 24 14 6 32-4 34-13l88-32q8-5 3-10-4-4-11 0l-89 31q-7-2-16 0Z" />
    <path className="food-fine" d="M413 283q10-8 23-4m13-6 75-28" />
    <Steam x={265} y={119} />
  </>;
}

function Biryani() {
  return <>
    <path className="food-cloth" d="m119 235 319-49 95 95-325 39Z" />
    <path className="food-fine" d="m140 241 74 68m-53-73 72 70" />
    <ellipse className="food-shadow" cx="316" cy="288" rx="152" ry="26" />
    <path className="food-clay" d="M193 174c-31 35-18 109 42 118 62 10 137 10 167-20 22-23 29-69 9-98Z" />
    <path className="food-fine" d="M200 247q104 52 211-3m-195 30q93 36 178-2M190 192q-41-22-39 11 5 25 33 24m230-35q39-22 39 10-5 23-29 24" />
    <ellipse className="food-clay" cx="302" cy="175" rx="119" ry="42" />
    <path className="food-rice" d="M192 174q3-20 23-26 18-26 46-24 33-25 64-7 44-3 57 24 29 3 33 31-112 64-223 2Z" />
    <g transform="translate(303 160)">
      {Array.from({ length: 74 }, (_, i) => {
        const angle = i * 2.39996, radius = Math.sqrt((i + .5) / 74);
        const x = Math.cos(angle) * 103 * radius, y = Math.sin(angle) * 30 * radius;
        return <path className={i % 4 ? 'food-rice-grain' : 'food-saffron'} key={i} d={`M${x} ${y}q4-4 8-1`} />;
      })}
    </g>
    <path className="food-onion" d="M237 154q14-19 28-3t24-2m-21 31q16-20 28-6t28-4m-7-23q19-20 33-2" />
    <path className="food-herb" d="M309 134q-26-4-22-20 22-3 22 20Zm2 0q1-24 20-20 4 18-20 20Z" />
    <Bowl x={472} y={261} width={97} height={38} filling="food-cream">
      <path className="food-herb-line" d="m-21-4 7 3m7-8 5 4m9 10 6-3m12-7 5 2" />
    </Bowl>
    <Steam x={283} y={94} />
  </>;
}

function PuttuKadala() {
  return <>
    <BananaLeaf />
    <g transform="translate(265 107) rotate(-4)">
      <path className="food-rice" d="M-43 0v144q42 25 86 0V0Z" />
      <ellipse className="food-cream" rx="43" ry="17" />
      <path className="food-coconut-band" d="M-43 31q43 20 86 0v13q-43 20-86 0Zm0 53q43 20 86 0v13q-43 20-86 0Zm0 49q43 20 86 0v12q-43 24-86 0Z" />
      <path className="food-fine" d="m-25 16 3 2m17 3 3 1m20-7 3 1m-41 43 3 1m16 5 3 1m20-5 2 2m-43 48 3 2m16 5 3-1m18-6 3 1" />
    </g>
    <Bowl x={424} y={229} width={135} height={53} clay filling="food-brown-curry"><Chickpeas dark /></Bowl>
    <path className="food-banana" d="M133 241q12 50 84 41 20-1 28-16-65 17-103-32Z" />
    <path className="food-fine" d="M141 247q32 30 91 28m-96-40-5-9m110 42 7-3" />
  </>;
}

function Dabeli() {
  return <>
    <path className="food-paper" d="m113 200 323-39 70 123-302 39Z" />
    <path className="food-fine" d="m125 206 79 104 278-32M153 211l42 55m-26-59 22 29" />
    <g transform="translate(301 214)">
      <path className="food-bread" d="M-108 11q-10 36 15 52 101 37 196-7 19-17 7-45Z" />
      <path className="food-potato" d="M-101-3q20-19 38-10l35-5 35 7 28-8 31 11 31-2 11 34q-104 38-207-3Z" />
      <path className="food-chutney-line" d="M-96 17q25 12 49 4t48 4 48-4 48-2" />
      {[-85, -63, -34, -5, 22, 51, 81].map((x, i) => <g key={x}>
        <circle className="food-pomegranate" cx={x} cy={i % 2 ? 14 : 5} r="4.5" />
        <ellipse className="food-peanut" cx={x + 9} cy={i % 2 ? 5 : 19} rx="5.5" ry="3.5" />
        <path className="food-sev" d={`m${x - 4} 25 8 4m-6-10 2 8m6-6 5-4`} />
      </g>)}
      <path className="food-bread" d="M-111-5c-5-66 41-101 107-100 68-4 125 37 117 101-71-27-151-24-224-1Z" />
      <path className="food-toast" d="M-84-49q22-33 61-37l-7 11q-29 7-54 26Zm113-33q36 8 56 35l-24-12Z" />
      <path className="food-cream-line" d="m-51-53 5 2m18-17 5 2m23 4 4-3m24 13 5 1m-47 14 4-1m-45 5 4-1m107 3 5 2" />
    </g>
    <path className="food-chilli-green" d="M451 284q-6-27 35-45-16 22-35 45Z" />
    <path className="food-herb-line" d="m484 240 12-5" />
    <circle className="food-pomegranate" cx="164" cy="283" r="4" /><circle className="food-pomegranate" cx="178" cy="291" r="3" />
  </>;
}

function DosaCrepe({ variant = 'plain' }) {
  if (variant === 'set') {
    return <g>
      {[0, 1, 2].map(i => <g key={i} transform={`translate(${i * 18} ${-i * 22})`}>
        <ellipse className="food-bread" cx="255" cy="235" rx="118" ry="44" />
        <ellipse className="food-cream" cx="248" cy="226" rx="92" ry="30" />
        <path className="food-fine" d="M190 228q30-14 62-6m8 14q34-8 58 2" />
      </g>)}
    </g>;
  }
  const stretch = variant === 'paper' ? 'translate(-28 10) scale(1.18 .92)' : undefined;
  return <g transform={stretch}>
    <path className="food-bread" d="M141 223Q250 182 371 126l48 61Q309 246 191 282Z" />
    <path className="food-toast" d="M155 233q102-29 210-90l22 28q-108 64-215 89Z" />
    <path className="food-fine" d="M151 223q28-6 44 19 16 28-4 40m-33-50q24-1 29 26m20-28 137-61m-123 79 127-61m-105 58 96-43M371 126q39 10 48 61" />
    <path className="food-cream-line" d="m200 223 16-6m17-6 25-11m16-8 21-11m21-9 24-13m-103 75 21-8m28-13 28-13" />
    {variant === 'masala' && <path className="food-potato" d="M196 252q52-24 96-8 18 8 8 18-46 20-104 4-14-5 0-14Z" />}
    {variant === 'rava' && Array.from({ length: 26 }, (_, i) => <ellipse className="food-pore" key={i} cx={185 + (i % 7) * 34} cy={195 + Math.floor(i / 7) * 20 - (i % 3) * 8} rx="4" ry="2.4" />)}
    {variant === 'onion' && <path className="food-onion" d="m215 210 20-8m-6 22 22-9m12-24 18-8m-2 26 20-8m6-24 16-7m-70 52 18-6m40-4 18-7" />}
    {variant === 'egg' && <g><ellipse className="food-egg-white" cx="272" cy="198" rx="62" ry="30" transform="rotate(-18 272 198)" /><circle className="food-egg-yolk" cx="282" cy="192" r="15" /></g>}
  </g>;
}

function Dosa({ variant = 'plain' } = {}) {
  return <>
    <Plate x={302} y={246} width={431} height={124} />
    <Bowl x={409} y={180} width={95} height={33} filling="food-curry" />
    <Bowl x={464} y={232} width={85} height={32} filling="food-cream"><path className="food-herb-line" d="m-13-4 9 4 12-6m-12 6 4 8" /></Bowl>
    <DosaCrepe variant={variant} />
    <g transform="translate(516 119)">
      <ellipse className="food-steel" cy="72" rx="45" ry="14" />
      <path className="food-steel" d="M-28 0l6 60q23 12 45 0L29 0Z" />
      <path className="food-fine" d="m-16 19 3 34m27-34-3 34" />
      <ellipse className="food-tea" rx="28" ry="10" />
      <Steam x={0} y={-20} />
    </g>
  </>;
}

function Sandesh({ x, y, rotation = 0 }) {
  return <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
    <path className="food-cream" d="M-35 0q-5-18 3-26l31-19 34 20q8 6 4 22L0 20Z" />
    <path className="food-fine" d="m-32-25 32 21 33-21M0-4v22m-17-37 17-11 18 11L0-7Z" />
    <path className="food-herb" d="M-5-20q5-12 13-9-1 11-13 9Z" />
  </g>;
}

function MishtiDoi() {
  return <>
    <path className="food-cloth" d="m119 203 110-60 237 114-109 68Z" />
    <path className="food-fine" d="m129 205 224 109m-207-120 223 109" />
    <ellipse className="food-shadow" cx="249" cy="266" rx="98" ry="23" />
    <g transform="translate(245 163)">
      <path className="food-clay" d="M-89 0q-10 49 25 91 60 30 123-1 37-37 29-90Z" />
      <path className="food-fine" d="M-83 30q82 42 166 0M-76 58q76 36 150 0M-63 84q63 28 125-1" />
      <ellipse className="food-clay" rx="90" ry="32" />
      <ellipse className="food-doi" cy="-2" rx="80" ry="24" />
      <path className="food-cream-line" d="M-43-7C-27-25 47-20 50-1 52 17-27 18-27 1c0-11 46-9 42 0" />
      <path className="food-spice" d="m-10-4 9 2m12-7 7 3m-2 12 6-1" />
    </g>
    <Plate x={427} y={270} width={207} height={67} />
    <Sandesh x={445} y={228} rotation={14} />
    <Sandesh x={385} y={266} rotation={-12} />
    <Sandesh x={465} y={279} rotation={8} />
  </>;
}

function IdliVada() {
  return <>
    <Plate x={300} y={250} width={430} height={118} />
    <Bowl x={438} y={205} width={112} height={40} filling="food-curry" />
    {[215, 300].map(x => <g key={x}><path className="food-steamed-rice" d={`M${x - 52} 238q-6-44 52-46 56 2 52 46-52 18-104 0Z`} /><path className="food-fine" d={`M${x - 30} 218q28-12 58-2`} /></g>)}
    <g transform="translate(355 248)"><path className="food-toast" d="M-42 0a42 30 0 1 0 84 0a42 30 0 1 0-84 0Zm30 0a12 9 0 1 0 24 0a12 9 0 1 0-24 0Z" fill="#bd8851" /><path className="food-herb-line" d="m-22-12 8 4m24-8 6 5" /></g>
    <Steam x={258} y={150} />
  </>;
}

function BreadsBasket() {
  return <>
    <path className="food-cloth" d="m120 250 300-60 110 100-300 50Z" />
    <ellipse className="food-shadow" cx="310" cy="285" rx="165" ry="22" />
    {[0, 1, 2].map(i => <g key={i} transform={`translate(${i * 14} ${-i * 16}) rotate(${-6 + i * 6} 300 245)`}>
      <ellipse className="food-bread" cx="300" cy="245" rx="138" ry="52" />
      <path className="food-toast" d="M225 230q22-14 42-6l-14 12Zm105-4q24-6 38 8l-24 4Z" />
      <path className="food-cream-line" d="m210 252q80-26 175-4" />
    </g>)}
    <path className="food-cream" d="m292 196 30-6 6 16-30 6Z" />
    <Steam x={300} y={150} />
  </>;
}

function ParathaStack() {
  return <>
    <Plate x={305} y={252} width={400} height={110} />
    {[0, 1, 2].map(i => <g key={i} transform={`translate(${i * 8} ${-i * 18})`}>
      <path className="food-bread" d="M190 240q60-46 120-40 84-4 112 34 10 24-22 36-92 28-180-2-40-10-30-28Z" />
      <path className="food-toast" d="M232 226q18-12 36-4l-14 10Zm92 6q22-8 36 4l-20 8Z" />
    </g>)}
    <path className="food-cream" d="m296 190 28-6 6 15-28 6Z" />
    <Bowl x={470} y={235} width={92} height={36} filling="food-cream" />
    <Steam x={305} y={145} />
  </>;
}

function DalBowl() {
  return <>
    <Plate x={320} y={258} width={380} height={100} />
    <Bowl x={300} y={185} width={190} height={72} filling="food-dal">
      <path className="food-cream-line" d="M-52-4q28-14 62-8 40 4 48 12-38 18-84 8-30-4-26-12Z" />
      <circle className="food-tadka" cx="-28" cy="-4" r="5" /><circle className="food-tadka" cx="18" cy="-10" r="4.4" /><circle className="food-tadka" cx="44" cy="2" r="4" />
      <path className="food-herb-line" d="m-12-12 10 6 12-8m-12 8 3 10" />
    </Bowl>
    <path className="food-bread" d="M430 260q60-34 104-14 20 12-2 30-48 26-102 6-12-10 0-22Z" />
    <Steam x={300} y={140} />
  </>;
}

function CurryBowl() {
  return <>
    <Plate x={320} y={258} width={380} height={100} />
    <Bowl x={300} y={185} width={195} height={74} clay filling="food-curry">
      <path className="food-vegetable" d="m-44-8 18-6 12 10-18 8Zm28 12 20-8 14 8-20 9Zm52-14 16 4-8 12-16-6Z" />
      <path className="food-herb-line" d="m-8-14 11 6 12-8" />
    </Bowl>
    <Bowl x={468} y={238} width={100} height={36} filling="food-steamed-rice" />
    <Steam x={300} y={138} />
  </>;
}

function Thali() {
  const bowls = [[225, 190, 'food-dal'], [305, 175, 'food-curry'], [385, 190, 'food-cream'], [265, 245, 'food-vegetable'], [350, 245, 'food-brown-curry']];
  return <>
    <ellipse className="food-shadow" cx="320" cy="278" rx="205" ry="30" />
    <ellipse className="food-steel" cx="320" cy="235" rx="205" ry="88" />
    <ellipse className="food-tray-inset" cx="320" cy="232" rx="182" ry="72" />
    {bowls.map(([x, y, filling]) => <Bowl key={`${x}-${y}`} x={x} y={y} width={78} height={30} filling={filling} />)}
    <path className="food-bread" d="M452 225q44-26 76-8 14 12-6 24-38 18-72 0-8-8 2-16Z" />
    <path className="food-steamed-rice" d="M138 250q10-24 38-24 30-2 40 20-40 18-78 4Z" />
  </>;
}

function SnacksPlate() {
  return <>
    <path className="food-paper" d="m105 215 330-45 85 115-315 42Z" />
    <path className="food-fine" d="m125 218 88 96m-60-100 84 96" />
    <g transform="translate(255 235)"><path className="food-bread" d="M-58 30 0-48 58 30Q0 48-58 30Z" /><path className="food-toast" d="M-30 18 0-28 28 18Q0 30-30 18Z" /><path className="food-fine" d="M-48 28Q0 40 48 28" /></g>
    {[360, 405, 385].map((x, i) => <path key={x} className="food-toast" fill="#bd8851" d={`M${x} ${225 + i * 22}q-18-4-16-20 6-14 22-10l18 12q2 14-14 20-8 2-10-2Z`} />)}
    <Bowl x={470} y={205} width={88} height={34} filling="food-curry" />
    <path className="food-herb-line" d="m205 285 14-6m42 10 12-5" />
  </>;
}

function ChaatBowl() {
  return <>
    <Plate x={310} y={255} width={390} height={105} />
    <path className="food-potato" d="M205 245q16-34 62-32l15 28q-34 28-70 14-12-4-7-10Z" />
    <path className="food-potato" d="M285 238q22-30 60-20l10 26q-38 22-66 4-10-4-4-10Z" />
    <path className="food-cream" d="M225 222q42-12 92 2-44 14-92-2Zm18 24q36-8 70 0-36 10-70 0Z" />
    <path className="food-sev" d="m235 215 20 8m-12-12 6 14m42-8 16-8m-10 16 18 2" />
    <circle className="food-pomegranate" cx="265" cy="218" r="4.5" /><circle className="food-pomegranate" cx="320" cy="228" r="4" />
    <Bowl x={452} y={232} width={92} height={36} filling="food-curry"><Chickpeas /></Bowl>
  </>;
}

function PaniPuriPlate() {
  const puris = [[215, 225], [268, 205], [322, 228], [240, 258], [300, 256], [352, 205]];
  return <>
    <Plate x={290} y={252} width={360} height={105} />
    {puris.map(([x, y]) => <g key={`${x}-${y}`}><circle className="food-bread" cx={x} cy={y} r="26" /><ellipse className="food-potato" cx={x} cy={y - 8} rx="13" ry="7" /></g>)}
    <Bowl x={475} y={215} width={125} height={52} filling="food-broth"><path className="food-herb-line" d="m-24-4 14 6 18-8m-18 8 4 10" /></Bowl>
    <path className="food-fine" d="m452 158 44-26" />
  </>;
}

function SweetsBox() {
  return <>
    <path className="food-shadow" d="m130 285 300-40 90 55-300 38Z" />
    <path className="food-paper" d="m140 205 300-42 82 118-305 40Z" />
    <path className="food-fine" d="m160 212 62 96m70-106 60 100m72-108 58 96" />
    {[[215, 235], [285, 225], [355, 215], [250, 272], [325, 260], [400, 250]].map(([x, y], i) => i % 2
      ? <path key={x} className="food-cream" d={`M${x - 24} ${y}l24-18 26 16-4 20-24 12-22-14Z`} />
      : <circle key={x} className="food-dhokla" cx={x} cy={y} r="21" />)}
    <path className="food-spice" d="m212 228 6 2m72-12 6 1m66-10 5 2m-112 52 6 1m72-10 5 2" />
  </>;
}

function JalebiPlate() {
  return <>
    <Plate x={315} y={248} width={420} height={112} />
    <Jalebi x={240} y={225} scale={1.25} rotation={-8} />
    <Jalebi x={330} y={205} scale={1.1} rotation={14} />
    <Jalebi x={300} y={260} scale={1.15} rotation={4} />
    <Jalebi x={405} y={238} scale={.95} rotation={22} />
    <path className="food-highlight" d="m205 270q24 8 44 0m120-8q22 8 42 0" />
  </>;
}

function FishCurryPlate() {
  return <>
    <Plate x={310} y={255} width={420} height={110} />
    <path className="food-steamed-rice" d="M150 255q14-30 55-30 44-2 58 24-54 26-113 6Z" />
    <Bowl x={400} y={205} width={170} height={66} clay filling="food-curry">
      <path className="food-fish" d="M-52-2q34-22 78-10l26-12-6 18 6 14-26-10q-42 14-78 0Z" />
      <circle cx="28" cy="-12" r="2.6" fill="#4c3f31" stroke="none" />
      <path className="food-herb-line" d="m-30 10 16-4m38 6 14-4" />
    </Bowl>
    <Steam x={400} y={150} />
  </>;
}

function RicePlate() {
  return <>
    <BananaLeaf />
    <path className="food-steamed-rice" d="M205 245q8-42 58-44 52 0 62 38-62 28-120 6Z" />
    <path className="food-rice-detail" d="m230 222 8-2m14-8 7 2m16-2 7 2m-38 16 8 1m22-4 8 1" />
    <Bowl x={420} y={210} width={120} height={46} filling="food-curry" />
    <path className="food-vegetable" d="M155 262q28-10 48 2-24 14-48-2Zm350-18 18-6 10 10-18 6Z" />
  </>;
}

function MomosBasket() {
  const spots = [[225, 205], [285, 190], [345, 205], [255, 238], [320, 238]];
  return <>
    <ellipse className="food-shadow" cx="300" cy="280" rx="165" ry="22" />
    <path className="food-wood" d="M150 230h300l-22 52H172Z" />
    <path className="food-fine" d="M162 250h276M190 232l10 48m60-48 6 48m70-48-4 48m68-48-12 46" />
    {spots.map(([x, y]) => <g key={`${x}-${y}`}><path className="food-dumpling" d={`M${x - 34} ${y + 14}q4-30 34-32 30 2 34 32-34 14-68 0Z`} /><path className="food-fine" d={`M${x - 14} ${y - 10}q14 8 28 0m-22 12q20 8 38 0`} /></g>)}
    <Bowl x={488} y={235} width={88} height={34} filling="food-curry" />
    <Steam x={300} y={135} />
  </>;
}

function ThukpaBowl() {
  return <>
    <Bowl x={310} y={195} width={210} height={80} clay filling="food-broth">
      <path className="food-noodle" d="M-70-6q28 14 52 2t46 0 44 4M-58 6q30 12 58 0t52 2" />
      <path className="food-vegetable" d="m-34-14 14-4 8 10-14 6Zm52 16 14-5 10 8-14 6Z" />
    </Bowl>
    <path className="food-noodle" d="M330 120q-6 44 10 68m18-70q2 40 14 62" />
    <path className="food-wood" d="M322 118l78-42m-62 52 84-34" strokeWidth="4" />
    <Steam x={285} y={130} />
  </>;
}

function ChaiCup() {
  return <>
    <Plate x={320} y={262} width={330} height={92} />
    <Chai x={270} y={150} />
    <g transform="translate(410 205)"><ellipse className="food-bread" rx="58" ry="34" /><path className="food-fine" d="M-38-8q36 14 76 0M-28 8q28 10 56 0" /><circle className="food-tadka" cx="-14" cy="-6" r="3" /><circle className="food-tadka" cx="16" cy="4" r="3" /></g>
    <Steam x={345} y={110} />
  </>;
}

function FilterCoffeeSet() {
  return <>
    <Plate x={320} y={264} width={330} height={90} />
    <g transform="translate(300 150)">
      <ellipse className="food-steel" cy="92" rx="86" ry="24" />
      <path className="food-steel" d="M-62 66q62 34 124 0l-10 22q-52 22-104 0Z" />
      <path className="food-steel" d="M-34 0l8 66q26 12 52 0L34 0Z" />
      <ellipse className="food-tea" rx="34" ry="12" />
      <path className="food-cream" d="M-20-2q18-10 38-2-20 8-38 2Z" />
      <path className="food-fine" d="m-16 24 4 30m28-30-4 30" />
    </g>
    <path className="food-tea" d="M316 128q28-38 64-42" fill="none" strokeWidth="3" />
    <Steam x={300} y={105} />
  </>;
}

function BaatiPlate() {
  return <>
    <Plate x={310} y={252} width={400} height={110} />
    <Baati x={225} y={235} scale={1.1} />
    <Baati x={300} y={218} scale={1.2} />
    <Baati x={365} y={242} scale={1.05} />
    <Bowl x={468} y={225} width={105} height={42} filling="food-dal"><circle className="food-tadka" cx="-10" cy="-4" r="4" /></Bowl>
    <path className="food-cream" d="m288 188 22-5 5 13-22 5Z" />
  </>;
}

function PohaPlate() {
  return <>
    <Plate x={310} y={252} width={400} height={108} />
    <path className="food-rice" d="M175 250q14-36 70-40l120 2q54 6 62 34-124 34-252 4Z" />
    {Array.from({ length: 28 }, (_, i) => <ellipse key={i} className="food-cream" cx={205 + (i % 8) * 28} cy={228 + Math.floor(i / 8) * 12} rx="9" ry="3.6" transform={`rotate(${(i % 5) * 18 - 36} ${205 + (i % 8) * 28} ${228 + Math.floor(i / 8) * 12})`} />)}
    {[230, 280, 335, 390].map(x => <ellipse key={x} className="food-peanut" cx={x} cy="232" rx="7" ry="4.4" />)}
    <path className="food-sev" d="m250 210 18 8m-10-12 4 16m52-8 16-8m-8 18 18 4" />
    <path className="food-banana" d="M438 225l34 18q-18 16-34 6-8-12 0-24Z" />
  </>;
}

function PavPlate() {
  return <>
    <Plate x={310} y={255} width={410} height={108} />
    <Bowl x={390} y={200} width={150} height={58} filling="food-curry">
      <path className="food-vegetable" d="m-36-8 16-5 10 10-16 7Zm30 12 18-6 10 8-18 7Z" />
      <path className="food-cream" d="m-8-16 22-5 5 12-22 5Z" />
    </Bowl>
    {[205, 258].map(x => <g key={x}><path className="food-bread" d={`M${x - 42} 252q-8-42 42-44 48 2 42 44-42 16-84 0Z`} /><path className="food-toast" d={`M${x - 28} 228q26-12 54-2`} /></g>)}
    <Steam x={390} y={145} />
  </>;
}

function DhoklaPlate() {
  return <>
    <Plate x={310} y={255} width={390} height={105} />
    {[[225, 230], [292, 218], [358, 230], [260, 258], [328, 256]].map(([x, y], i) => <g key={x} transform={`rotate(${i % 2 ? 5 : -5} ${x} ${y})`}><path className="food-dhokla" d={`M${x - 30} ${y - 16}h60v32h-60Z`} /><path className="food-fine" d={`M${x - 22} ${y - 6}h44m-44 12h44`} /></g>)}
    <g className="food-mustard"><circle cx="250" cy="205" r="2.4" /><circle cx="315" cy="198" r="2.2" /><circle cx="380" cy="208" r="2.4" /><circle cx="295" cy="240" r="2" /></g>
    <path className="food-herb-line" d="m235 200 10 6 10-8m75 2 9 6 11-7" />
  </>;
}

const dishes = {
  'bedai-jalebi': BedaiBreakfast, khandvi: Khandvi, 'kulcha-lassi': KulchaLassi,
  'appam-stew': AppamStew, gundruk: Gundruk, biryani: Biryani,
  'puttu-kadala': PuttuKadala, dabeli: Dabeli, 'mishti-doi': MishtiDoi,
  dosa: () => <Dosa variant="plain" />,
  'dosa-masala': () => <Dosa variant="masala" />,
  'dosa-set': () => <Dosa variant="set" />,
  'dosa-paper': () => <Dosa variant="paper" />,
  'dosa-rava': () => <Dosa variant="rava" />,
  'dosa-onion': () => <Dosa variant="onion" />,
  'dosa-egg': () => <Dosa variant="egg" />,
  'idli-vada': IdliVada, breads: BreadsBasket, paratha: ParathaStack,
  dal: DalBowl, 'curry-bowl': CurryBowl, thali: Thali,
  snacks: SnacksPlate, chaat: ChaatBowl, 'pani-puri': PaniPuriPlate,
  sweets: SweetsBox, 'jalebi-sweets': JalebiPlate, 'fish-curry': FishCurryPlate,
  'rice-plate': RicePlate, momos: MomosBasket, thukpa: ThukpaBowl,
  chai: ChaiCup, 'filter-coffee': FilterCoffeeSet, 'baati-litti': BaatiPlate,
  'poha-plate': PohaPlate, pav: PavPlate, dhokla: DhoklaPlate,
};

export function FoodIllustration({ illustration, label }) {
  const Dish = dishes[illustration] || dishes.thali;
  return <figure className="journey-food" data-dish={illustration}>
    <svg viewBox="0 0 640 360" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={label}>
      <Dish />
    </svg>
  </figure>;
}

export default function JourneyFood({ art }) {
  const Dish = dishes[art.dish];
  return <figure className="journey-food" data-dish={art.dish}>
    <svg viewBox="0 0 640 360" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={art.description}>
      <Dish />
    </svg>
  </figure>;
}
