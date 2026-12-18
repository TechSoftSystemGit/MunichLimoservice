'use client';
import {useEffect,useId,useRef,useState} from 'react';
import Image from 'next/image';
import PlaybackIcon from './PlaybackIcon';
import {useAutoLoop} from './useAutoLoop';
const views=[{slug:'front',name:'Frontansicht'},{slug:'rear',name:'Heckansicht'},{slug:'side',name:'Seitenansicht'},{slug:'front-seats',name:'Vordersitze'},{slug:'back-seats',name:'Rücksitze'}];
export default function FleetGallery({slug,name}:{slug:string;name:string}){
 const loop=useAutoLoop(views.length,2000);const {selected}=loop;const id=useId();const [previous,setPrevious]=useState<number|null>(null);const [animated,setAnimated]=useState(false);const last=useRef(0);
 const viewport=useRef<HTMLDivElement>(null);const track=useRef<HTMLDivElement>(null);const [visual,setVisual]=useState(views.length);const [moving,setMoving]=useState(false);const [metrics,setMetrics]=useState({step:0,visible:4});const touch=useRef<number|null>(null);
 useEffect(()=>{const element=viewport.current;if(!element)return;const measure=()=>{const card=track.current?.querySelector<HTMLElement>('.gallery-thumbnail');if(card)setMetrics({step:card.getBoundingClientRect().width+(parseFloat(getComputedStyle(track.current!).gap)||0),visible:innerWidth<=700?2:4})};measure();const observer=new ResizeObserver(measure);observer.observe(element);return()=>observer.disconnect()},[]);
 useEffect(()=>{if(last.current===selected)return;const old=last.current;setPrevious(old);last.current=selected;setAnimated(true);setMoving(true);setVisual(selected===0&&old===views.length-1?views.length*2:selected===views.length-1&&old===0?views.length-1:views.length+selected);const timer=setTimeout(()=>{setPrevious(null);setMoving(false);setVisual(views.length+selected)},800);return()=>clearTimeout(timer)},[selected]);
 const cards=[...views,...views,...views];
 return <div ref={loop.ref} className="fleet-gallery" {...loop.interactionProps} role="region" aria-roledescription="Karussell" aria-label={`${name} Bildergalerie`}>
  <div className="fleet-gallery-window" id={id}>
   {previous!==null&&<Image src={`/images/studio-${slug}-${views[previous].slug}.webp`} alt="" aria-hidden="true" fill sizes="(max-width:900px) 100vw, 62vw" className="gallery-image gallery-exit"/>}
   <Image key={selected} src={`/images/studio-${slug}-${views[selected].slug}.webp`} alt={`${name}: illustrative ${views[selected].name}`} fill priority={selected===0} sizes="(max-width:900px) 100vw, 62vw" className={`gallery-image ${animated?'gallery-enter':''}`}/>
   <button className="gallery-playback" type="button" aria-label={`Galerie ${loop.paused?'starten':'pausieren'}`} aria-pressed={loop.paused} disabled={loop.reduced} onClick={()=>loop.setPaused(!loop.paused)}><PlaybackIcon paused={loop.paused||loop.reduced}/></button>
   <div className="gallery-navigation"><button type="button" aria-label="Vorheriges Galeriebild" onClick={()=>loop.select(selected-1)}>←</button><button type="button" aria-label="Nächstes Galeriebild" onClick={()=>loop.select(selected+1)}>→</button></div>
  </div>
  <div className="gallery-controls gallery-carousel" aria-label="Galerieansicht auswählen" ref={viewport} onTouchStart={event=>{touch.current=event.touches[0].clientX}} onTouchEnd={event=>{if(touch.current!==null){const dx=touch.current-event.changedTouches[0].clientX;if(Math.abs(dx)>40)loop.select(selected+(dx>0?1:-1));touch.current=null}}}><div ref={track} className={`gallery-thumbnail-track ${moving&&!loop.reduced?'is-moving':''}`} style={{transform:`translateX(${-visual*metrics.step}px)`}}>{cards.map((view,index)=>{const shown=index>=visual&&index<visual+metrics.visible;return <button className="gallery-thumbnail" type="button" key={`${index}-${view.slug}`} aria-hidden={!shown} inert={!shown} aria-pressed={selected===index%views.length} aria-controls={id} onClick={()=>loop.select(index%views.length)}><span className="gallery-thumbnail-image"><Image src={`/images/studio-${slug}-${view.slug}.webp`} alt="" fill sizes="(max-width:700px) 44vw, 140px"/></span><span>{view.name}</span></button>})}</div></div>
 </div>;
}

