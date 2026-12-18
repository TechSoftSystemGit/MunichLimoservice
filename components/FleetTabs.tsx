'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {fleet} from '@/lib/fleet';
import {useAutoLoop} from './useAutoLoop';
import PlaybackIcon from './PlaybackIcon';
import Image from 'next/image';
import Link from '@/components/Link';
import {Arrow} from './ui-icons';

export default function FleetTabs(){
  const [previous,setPrevious]=useState<number|null>(null);const [animated,setAnimated]=useState(false);const last=useRef(0);
  const loop=useAutoLoop(fleet.length,2000);const selected=loop.selected;const setSelected=loop.select;const id=useId();
  const [indicator,setIndicator]=useState<{left:number;width:number}|null>(null);
  useEffect(()=>{
    const tabs=loop.ref.current?.querySelector<HTMLElement>('.fleet-tabs');
    const tab=tabs?.querySelector<HTMLElement>('[aria-selected="true"]');
    if(!tabs||!tab)return;
    const measure=()=>setIndicator({left:tab.offsetLeft,width:tab.offsetWidth});
    measure();tabs.scrollTo({left:tab.offsetLeft-(tabs.clientWidth-tab.clientWidth)/2,behavior:loop.reduced?'instant':'smooth'});
    const observer=new ResizeObserver(measure);observer.observe(tabs);tabs.querySelectorAll('button').forEach(button=>observer.observe(button));
    return()=>observer.disconnect();
  },[selected,loop.reduced,loop.ref]);
  useEffect(()=>{if(last.current===selected)return;setPrevious(last.current);last.current=selected;setAnimated(true);const timer=setTimeout(()=>setPrevious(null),700);return()=>clearTimeout(timer)},[selected]);
  return <div ref={loop.ref} className="fleet-selector" {...loop.interactionProps} role="region" aria-roledescription="Karussell" aria-label="Fuhrpark mit automatischem Klassenwechsel">
    <div role="tablist" aria-label="Beispielhafte Fleet" className={`fleet-tabs ${indicator?'has-indicator':''}`}>
      {indicator&&<span className="fleet-tab-indicator" aria-hidden="true" style={{width:indicator.width,transform:`translateX(${indicator.left}px)`}}/>}
      {fleet.map((f,i)=><button key={f.name} role="tab" id={`${id}-tab-${i}`} aria-selected={selected===i} aria-controls={`${id}-panel-${i}`} tabIndex={selected===i?0:-1} onClick={()=>setSelected(i)} onKeyDown={event=>{
        let next=i;
        if(event.key==='ArrowRight')next=(i+1)%fleet.length;else if(event.key==='ArrowLeft')next=(i+fleet.length-1)%fleet.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=fleet.length-1;else return;
        event.preventDefault();setSelected(next);const tab=document.getElementById(`${id}-tab-${next}`);tab?.focus();tab?.scrollIntoView({block:'nearest',inline:'nearest'});
      }}>{f.name}</button>)}
    </div>
    <div className="fleet-panel-stack">{fleet.map((f,i)=><div key={f.name} role={selected===i?'tabpanel':undefined} id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} aria-hidden={selected!==i} inert={selected!==i} hidden={selected!==i&&previous!==i} className={`fleet-panel ${selected===i?`fleet-panel-active ${animated?'fleet-panel-animate':''}`:previous===i?'fleet-panel-outgoing':''}`}>
      <div className="fleet-photograph"><span className="fleet-number" aria-hidden="true">0{i+1}</span>
        {(selected===i||previous===i)&&<Image src={`/images/fleet-${f.image}-cutout.webp`} alt={`Fotorealistische Beispieldarstellung: ${f.model}, schwarz, in Studioansicht`} width={1200} height={640} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 60vw, 55vw" className="fleet-car-image"/>}
        <div className="fleet-photo-caption"><span>EXTERIEUR · BEISPIELDARSTELLUNG</span><span>0{i+1} / 05</span></div>
      </div><div className="fleet-copy"><p className="eyebrow">DIE KLASSE FÜR IHREN ANLASS</p><h3>{f.name}</h3><p className="fleet-model">{f.model}</p><p>{f.detail}</p><dl><div><dt>Ideal für</dt><dd>{f.use}</dd></div><div><dt>Personen, Gepäck & Ausstattung</dt><dd>Werden passend zu Ihrem Bedarf bestätigt.</dd></div></dl><Link className="button button-brass" href={`/fuhrpark/${f.image}/`}>View Details <Arrow/></Link></div>
    </div>)}</div>
    <div className="fleet-selector-bottom"><p className="fleet-note">Illustrative Fahrzeugbeispiele. Konkretes Modell, Verfügbarkeit, Kapazitäten und Ausstattung werden vor der Buchung bestätigt.</p><div className="fleet-controls"><button type="button" aria-label={loop.paused?'Automatischen Flottenwechsel starten':'Automatischen Flottenwechsel pausieren'} aria-pressed={loop.paused} disabled={loop.reduced} onClick={()=>loop.setPaused(!loop.paused)}><PlaybackIcon paused={loop.paused||loop.reduced}/></button><button type="button" aria-label="Vorherige Fleet" onClick={()=>setSelected(selected-1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6"/></svg></button><button type="button" aria-label="Nächste Fleet" onClick={()=>setSelected(selected+1)}><Arrow/></button></div></div><p className="sr-only" aria-live={loop.playing?'off':'polite'}>Gewählte Fleet: {fleet[selected].name}</p>
  </div>;
}
