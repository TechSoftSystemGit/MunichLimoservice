'use client';
import {useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import {fleet} from '@/lib/fleet';
import {useAutoLoop} from './useAutoLoop';
import PlaybackIcon from './PlaybackIcon';

const cars=[fleet[1],...fleet.filter(f=>f.name!=='First Class')].map(f=>({name:f.name,image:`/images/fleet-${f.image}-cutout.webp`,width:1200,height:640}));
export default function HeroCars(){
  const loop=useAutoLoop(cars.length,2000);
  const last=useRef(0);const [previous,setPrevious]=useState<number|null>(null);const [animated,setAnimated]=useState(false);const touch=useRef<number|null>(null);
  useEffect(()=>{if(last.current===loop.selected)return;setPrevious(last.current);last.current=loop.selected;setAnimated(true);const timer=setTimeout(()=>setPrevious(null),800);return()=>clearTimeout(timer)},[loop.selected]);
  return <div ref={loop.ref} className="hero-carousel" {...loop.interactionProps} role="region" aria-roledescription="Karussell" aria-label="Fahrzeuge" onTouchStart={event=>{touch.current=event.touches[0].clientX}} onTouchEnd={event=>{if(touch.current===null)return;const distance=touch.current-event.changedTouches[0].clientX;if(Math.abs(distance)>40)loop.select(loop.selected+(distance>0?1:-1));touch.current=null}}>
    <div className="hero-vehicle-window">
      {previous!==null&&<Image key={`out-${previous}`} src={cars[previous].image} alt="" aria-hidden="true" width={cars[previous].width} height={cars[previous].height} sizes="(max-width: 700px) 100vw, 64vw" className="hero-car car-exit"/>}
      <Image key={loop.selected} src={cars[loop.selected].image} alt={`Fotorealistische Beispieldarstellung: schwarze ${cars[loop.selected].name} Limousine`} width={cars[loop.selected].width} height={cars[loop.selected].height} preload={loop.selected===0} fetchPriority={loop.selected===0?'high':'auto'} decoding={loop.selected===0?'sync':'async'} sizes="(max-width: 700px) 100vw, 64vw" className={`hero-car ${animated?'car-enter':''}`}/>
    </div>
    <div className="hero-carousel-toolbar notranslate" translate="no"><div className="hero-car-dots">{cars.map((car,i)=><button key={car.name} type="button" aria-label={`${car.name} anzeigen`} aria-current={loop.selected===i?'true':undefined} onClick={()=>loop.select(i)}><span/></button>)}</div><span className="hero-current-class">{cars[loop.selected].name}</span><button type="button" className="hero-playback" aria-label={loop.paused?'Fahrzeugwechsel starten':'Fahrzeugwechsel pausieren'} aria-pressed={loop.paused} disabled={loop.reduced} onClick={()=>loop.setPaused(!loop.paused)}><PlaybackIcon paused={loop.paused||loop.reduced}/></button></div>
  </div>;
}
