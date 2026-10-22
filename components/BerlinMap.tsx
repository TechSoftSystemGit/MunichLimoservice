export default function BerlinMap(){return <svg className="berlin-map premium-map" viewBox="0 0 900 620" fill="none" aria-hidden="true">
  <defs><radialGradient id="map-fade"><stop offset=".55" stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient><mask id="map-mask"><rect width="900" height="620" fill="url(#map-fade)"/></mask></defs>
  <g mask="url(#map-mask)">
    <g fill="#edf0e9" fillOpacity=".7" stroke="#e4e9df" strokeWidth="1"><path d="m80 120 126-32 46 67-33 73-120-6z"/><path d="m545 60 147 24-20 81-102 1z"/><path d="m717 299 103-14 59 82-57 91-84-42z"/><path d="m210 380 91-4 60 90-70 86-91-44z"/><path d="m412 128 69-12 33 61-43 37-57-22z"/></g>
    <g stroke="#d8dfd5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M35 94 251 169 445 147 689 204 879 168M0 261l203-42 188 46 171-61 321 85M51 406l183-70 146 38 231-60 276 105M96 554l197-100 158 32 172-87 247 97"/>
      <path d="m118 0 45 166-37 168 97 212M314 0l-47 208 77 109-21 263M509 0l-61 220 49 182-32 218M712 11l-80 198 55 177-65 234M847 44 774 218l34 173-65 200"/>
      <path d="m44 163 290 95 21-142M205 75l120 40 123-35M162 335l104-127 125 57-11 109M234 336l110-19 151-45 137-63M293 454l51-137M497 402l114-88 77 72M562 204l-67 68 116 42M632 209l142 9M611 314l197 77M203 219l48-50M380 374l117 28M451 486l46-84M623 399l-12-85"/>
    </g>
    <path d="M-20 342c112-30 158-117 258-72s135 47 197-15 102-15 144-44 109-28 143-69S846 106 920 57" stroke="#d7e4df" strokeWidth="18" strokeLinecap="round"/>
    <path d="M-20 342c112-30 158-117 258-72s135 47 197-15 102-15 144-44 109-28 143-69S846 106 920 57" stroke="#e7f0ec" strokeWidth="11" strokeLinecap="round"/>
    <g stroke="#c9d4c5" strokeWidth="5" strokeLinecap="round"><path d="m98 509 176-171 178-86 180-43 191 34"/><path d="m312 60 75 118 65 74 15 127 147 99"/></g>
    <path d="m276 338 105-48 71-38 91-20 88-23" stroke="#7d9279" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 7"/>
    <g fill="#fff" stroke="#65816b" strokeWidth="2"><circle cx="276" cy="338" r="6"/><circle cx="452" cy="252" r="7"/><circle cx="631" cy="209" r="6"/></g>
    <circle cx="452" cy="252" r="16" stroke="#a4b79e" strokeOpacity=".45"/>
    <g fill="#61735f" fontSize="9" letterSpacing="2" fontFamily="Arial,sans-serif"><text x="231" y="363">CHARLOTTENBURG</text><text x="470" y="240">MITTE</text><text x="649" y="196">BERLIN</text><text x="350" y="158" fill="#829384" transform="rotate(-15 350 158)">SPREE</text></g>
  </g>
</svg>}
