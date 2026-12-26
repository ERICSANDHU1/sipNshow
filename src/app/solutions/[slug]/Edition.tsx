import { useId } from "react";
import type { Campaign } from "@/data/industryCampaigns";
import styles from "./industry.module.css";

type Print = Campaign["print"];

function Artwork({ motif, colours }: Print) {
  const [paper, ink, accent, light] = colours;
  switch (motif) {
    case "campus":
      return <>
        <circle cx="102" cy="295" r="95" fill={light} />
        <path fill={accent} d="M0 270l38 14v114H0m200-146-43 26v120h43"/>
        <path d="M100 194v68" stroke={ink} strokeWidth="4"/>
        <path fill={accent} d="M101 195l65 14-65 13Z"/>
        <path fill={ink} d="M0 307h200v105H0zM46 282l54-39 54 39v118H46z"/>
        <path fill={paper} d="M54 287l46-33 46 33zm-5 7h102v5H49z"/>
        <circle cx="100" cy="275" r="7" fill={ink}/>
        {[10,31,55,74,120,139,161,182].map(x =>
          <path key={x} fill={light} d={`M${x} 324h9v24h-9zm0 35h9v24h-9z`}/>)}
        <path fill={accent} d="M88 396v-61a12 12 0 0 1 24 0v61ZM0 390h200v22H0z"/>
        <path stroke={ink} strokeWidth="3" d="M24 238l15 16m-29 2 19 8m21-32 4 14M160 250l12-18"/>
      </>;
    case "office":
      return <>
        <circle cx="132" cy="252" r="62" fill={light}/>
        <path d="M0 249l66-47v205H0Zm200 44-54-32v146h54Z" fill={accent}/>
        <path d="M41 302l57-52 54 45v115H41z" fill={ink}/>
        <path d="M98 250v160h54V295z" fill={accent}/>
        {[0,1,2,3,4,5].map(i =>
          <path key={i} transform={`translate(0 ${i*17})`} d="M5 263l51-35m-4 87 37-30m18 0 35 27m20-23 29 18" stroke={paper} strokeWidth="6"/>)}
        <path fill={light} d="M0 392h200v18H0z"/>
      </>;
    case "music":
      return <>
        <circle cx="100" cy="296" r="99" fill={light}/>
        <circle cx="100" cy="296" r="85" fill={ink}/>
        {[40,47,54,61,68,75].map(r => <circle key={r} cx="100" cy="296" r={r} stroke={accent} strokeWidth="2" fill="none"/>)}
        <circle cx="100" cy="296" r="31" fill={paper}/>
        <circle cx="100" cy="296" r="7" fill={ink}/>
        {[0,1,2,3].map(i => <path key={i} d="M-5 376Q35 305 106 362T210 310" transform={`translate(0 ${i*14})`} stroke={i%2 ? ink : accent} strokeWidth="12" fill="none"/>)}
        <path fill={accent} d="M29 178l8 34 31 8-31 8-8 34-8-34-31-8 31-8Z"/>
      </>;
    case "fitness":
      return <>
        <path d="M-15 302L220 180M-15 346L220 224M-15 390L220 268M-15 434L220 312" stroke={accent} strokeWidth="27"/>
        <g transform="rotate(-28 100 302)" fill={ink}>
          <rect x="6" y="293" width="188" height="18" rx="7"/>
          {[14,40,136,162].map((x,i) => <rect key={x} x={x} y={i===1||i===2 ? 240:261} width="24" height={i===1||i===2 ? 124:82} rx="8"/>)}
        </g>
        <path fill={light} d="M21 193h90l-14 15H7zm98 200h95l-12 15h-97z"/>
      </>;
  }
}

// Illustrative placement only: this is deliberately not a live offer or tracking link.
function SampleCode() {
  return <g transform="translate(44 251)" fill="#082d55">
    <rect x="-10" y="-10" width="132" height="132" fill="white"/>
    {["0 0","76 0","0 76"].map(p => <g key={p} transform={`translate(${p})`}>
      <rect width="36" height="36"/><rect x="6" y="6" width="24" height="24" fill="white"/><rect x="12" y="12" width="12" height="12"/>
    </g>)}
    <path d="M42 0h6v18h12v6H42zM54 6h12v6H54zm6 24h6v18H48v-6h12zM0 42h12v6H0zm18 0h12v12H18zM0 54h6v12H0zm12 6h24v6H12zm24-30h12v6H36zm0 18h6v12h-6zm12 6h12v12H48zM72 42h18v6H72zm24 0h12v12H96zM66 54h18v6H66zm24 6h12v6H90zm-24 6h12v12H66zm18 6h24v6H84zM42 72h12v12H42zm12 12h12v6H54zm18 0h18v18h-6V90H72zm24 0h12v6H96zm6 12h6v12h-6zm-60-6h6v18h-6zm12 12h12v6H54zm12-6h12v6H66z"/>
  </g>;
}

function Panel({ print, side }: { print: Print; side: boolean }) {
  const [paper, ink, accent] = print.colours;
  return (
    <svg data-panel={side ? "side" : "front"} xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 500" width="200" height="500" fill={ink}
      fontFamily="Arial, sans-serif" fontWeight="900" textAnchor="middle">
      <rect width="200" height="500" fill={paper}/>
      <text x="100" y="34" fontSize="22" letterSpacing="-1.4">sipnshow</text>
      <path d="M14 49h172M14 431h172" stroke={ink} strokeWidth="1.4"/>
      {side ? <>
        <text x="100" y="125" fontSize="56" textLength="162" lengthAdjust="spacingAndGlyphs">SCAN</text>
        <text x="100" y="181" fontSize="56" textLength="162" lengthAdjust="spacingAndGlyphs">FOR</text>
        <text x="100" y="212" fontSize="20" textLength="162" lengthAdjust="spacingAndGlyphs">{print.scan}</text>
        <SampleCode />
        <text x="100" y="405" fontSize="12">SAMPLE QR</text>
      </> : <>
        <text x="100" y="141" fontFamily="Impact, Arial Black, sans-serif" fontSize="100" stroke={ink} strokeWidth="2" textLength="174" lengthAdjust="spacingAndGlyphs">{print.word}</text>
        <text x="100" y="170" fontSize="15" textLength="165" lengthAdjust="spacingAndGlyphs">{print.line}</text>
        <Artwork {...print}/>
      </>}
      <text x="100" y="454" fontSize="9" letterSpacing=".55">PACKAGED DRINKING WATER</text>
      <text x="100" y="483" fontSize="21">500 ml</text>
      <path stroke={accent} strokeWidth="4" d="M0 498h200"/>
    </svg>
  );
}

// The two print faces double as textures for the interactive model.
export function Pack({ print, side = false }: { print: Print; side?: boolean }) {
  const id = useId();
  const paper = print.colours[0];
  return <svg viewBox="0 0 273 650" aria-hidden="true" className={styles.pack}>
    <defs>
      <linearGradient id={id+"face"}>
        <stop stopColor="white" stopOpacity=".21"/><stop offset=".48" stopColor="white" stopOpacity="0"/>
        <stop offset=".97" stopColor="#141020" stopOpacity=".09"/><stop offset="1" stopColor="#141020" stopOpacity=".22"/>
      </linearGradient>
      <linearGradient id={id+"cap"}>
        <stop stopColor="#c9c8bf"/><stop offset=".34" stopColor="#faf9f3"/><stop offset=".85" stopColor="#b3b1a8"/><stop offset="1" stopColor="#888881"/>
      </linearGradient>
    </defs>
    <g transform="translate(2 129) skewY(4)">
      <Panel print={print} side={side}/>
      <rect width="200" height="500" fill={`url(#${id}face)`}/>
    </g>
    <g transform="translate(202 143) skewY(-19) scale(.34 1)">
      <Panel print={print} side={!side}/>
      <rect width="200" height="500" fill="#0b1025" opacity=".31"/>
    </g>
    <path fill={paper} d="M2 129 36 30V3l200 14v28l34 75-68 23Z"/>
    <path fill="white" opacity=".12" d="M2 129 36 30l200 15-34 98Z"/>
    <path fill="#0b1025" opacity=".4" d="M202 143 236 45l34 75Z"/>
    <path fill="#0b1025" opacity=".3" d="M202 143 233 82l37 38Z"/>
    <path fill="none" stroke="#17182c" opacity=".24" strokeWidth="2" d="M2 129l200 14 68-23M36 30l200 15M36 8l200 14M36 14l200 14M36 20l200 14"/>
    {!side && <g transform="translate(115 85) rotate(4)">
      <ellipse rx="56" ry="35" cx="9" cy="8" opacity=".22"/>
      <ellipse rx="50" ry="34" fill="#e3e0da"/>
      <path d="M-44-20v22a44 30 0 0 0 88 0v-22Z" fill={`url(#${id}cap)`}/>
      <ellipse cy="-20" rx="44" ry="31" fill="#fffef9" stroke="#cccac3"/>
      <ellipse cy="-20" rx="39" ry="27" fill="none" stroke="#deddd8" strokeWidth="2"/>
    </g>}
  </svg>;
}

export function Pair({ print }: { print: Print }) {
  const [paper, ink, accent, light] = print.colours;
  return <div className={styles.pair} role="img" aria-label={print.word + " — " + print.line + " carton concepts in two colourways"}>
    <div><Pack print={{...print, colours: [light, print.motif === "office" || print.motif === "fitness" ? paper : ink, accent, paper]}}/></div>
    <div><Pack print={print}/></div>
  </div>;
}
