'use client';
import {useEffect,useId,useRef,useState} from 'react';
import Image from 'next/image';
import Link from './Link';
import {Arrow} from './ui-icons';
import PlaybackIcon from './PlaybackIcon';
import {useAutoLoop} from './useAutoLoop';
export type CarouselCard={name:string;href:string;image:string;alt:string;description?:string};
export default function CardCarousel({items,label}:{items:CarouselCard[];label:string}){
  const loop=useAutoLoop(items.length,2000);const id=useId();const viewport=useRef<HTMLDivElement>(null);const track=useRef<HTMLDivElement>(null);
  const [visual,setVisual]=useState(items.length);const [motion,setMotion]=useState(false);const [metrics,setMetrics]=useState({step:0,offset:0,visible:3});const last=useRef(0);const touch=useRef<{x:number;y:number}|null>(null);
  useEffect(()=>{const element=viewport.current;if(!element)return;const measure=()=>{const card=track.current?.querySelector<HTMLElement>('.image-carousel-card');if(!card)return;const width=card.getBoundingClientRect().width;const gap=parseFloat(getComputedStyle(track.current!).columnGap)||0;const mobile=innerWidth<=700;setMetrics({step:width+gap,offset:mobile?(element.clientWidth-width)/2:0,visible:mobile?1:innerWidth<=1050?2:3})};measure();const observer=new ResizeObserver(measure);observer.observe(element);return()=>observer.disconnect()},[]);
  useEffect(()=>{if(last.current===loop.selected)return;const old=last.current;last.current=loop.selected;const target=loop.selected===0&&old===items.length-1?items.length*2:loop.selected===items.length-1&&old===0?items.length-1:items.length+loop.selected;setMotion(true);setVisual(target);const timer=setTimeout(()=>{setMotion(false);setVisual(items.length+loop.selected)},700);return()=>clearTimeout(timer)},[loop.selected,items.length]);
  const cards=[...items,...items,...items];
  return <div ref={loop.ref} className="image-card-carousel" {...loop.interactionProps} role="region" aria-roledescription="Karussell" aria-label={label}>
    <div className="image-carousel-viewport" ref={viewport} onTouchStart={event=>{touch.current={x:event.touches[0].clientX,y:event.touches[0].clientY}}} onTouchEnd={event=>{if(!touch.current)return;const dx=touch.current.x-event.changedTouches[0].clientX,dy=touch.current.y-event.changedTouches[0].clientY;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))loop.select(loop.selected+(dx>0?1:-1));touch.current=null}}>
      <div ref={track} className={`image-carousel-track ${motion&&!loop.reduced?'is-moving':''}`} style={{transform:`translateX(${metrics.offset-visual*metrics.step}px)`}} id={id}>
        {cards.map((card,index)=>{const visible=metrics.visible===1?index>=visual-1&&index<=visual+1:index>=visual&&index<visual+metrics.visible;return <article className="image-carousel-card" key={`${index}-${card.href}`} aria-hidden={!visible} inert={!visible}><Link href={card.href}><div className="image-carousel-photo"><Image src={card.image} alt={card.alt} width={1024} height={768} sizes="(max-width:700px) 72vw, (max-width:1050px) 45vw, 30vw"/></div><div className="image-carousel-copy"><h3>{card.name}</h3><Arrow/>{card.description&&<p>{card.description}</p>}</div></Link></article>})}
      </div>
    </div>
    <div className="image-carousel-bottom"><span className="carousel-counter">{String(loop.selected+1).padStart(2,'0')} <span>/ {String(items.length).padStart(2,'0')}</span></span><div className="fleet-controls"><button type="button" aria-label={`${label}: vorherige Karte`} aria-controls={id} onClick={()=>loop.select(loop.selected-1)}><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6"/></svg></button><button type="button" aria-label={`${label}: ${loop.paused?'starten':'pausieren'}`} aria-pressed={loop.paused} disabled={loop.reduced} onClick={()=>loop.setPaused(!loop.paused)}><PlaybackIcon paused={loop.paused||loop.reduced}/></button><button type="button" aria-label={`${label}: nächste Karte`} aria-controls={id} onClick={()=>loop.select(loop.selected+1)}><Arrow/></button></div></div>
  </div>;
}
