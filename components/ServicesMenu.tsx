'use client';
import {useEffect,useRef} from 'react';
import Link from './Link';
export type ServiceMenuItem={name:string;slug:string};
export default function ServicesMenu({items}:{items:ServiceMenuItem[]}){
  const ref=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{const close=(event:PointerEvent)=>{if(ref.current&&!ref.current.contains(event.target as Node))ref.current.open=false};document.addEventListener('pointerdown',close);return()=>document.removeEventListener('pointerdown',close)},[]);
  return <details ref={ref} className="services-menu" onKeyDown={event=>{if(event.key==='Escape'&&ref.current){ref.current.open=false;ref.current.querySelector('summary')?.focus()}}}><summary>Leistungen <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg></summary><div className="services-dropdown"><p>UNSERE LEISTUNGEN</p>{items.map(item=><Link key={item.slug} href={`/${item.slug}/`}>{item.name}<span aria-hidden="true">↗</span></Link>)}</div></details>;
}
