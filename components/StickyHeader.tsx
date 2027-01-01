'use client';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import Link from './Link';
import {Arrow} from './ui-icons';
import LanguageSelector from './LanguageSelector';
import ServicesMenu,{type ServiceMenuItem} from './ServicesMenu';
export default function StickyHeader({logo,serviceItems}:{logo:ReactNode;serviceItems:ServiceMenuItem[]}){
  const [scrolled,setScrolled]=useState(false);const [menu,setMenu]=useState(false);const menuButton=useRef<HTMLButtonElement>(null);
  useEffect(()=>{const update=()=>setScrolled(window.scrollY>64);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[]);
  useEffect(()=>{if(!menu)return;const escape=(event:KeyboardEvent)=>{if(event.key==='Escape'){setMenu(false);menuButton.current?.focus()}};document.addEventListener('keydown',escape);return()=>document.removeEventListener('keydown',escape)},[menu]);
  return <div className={`sticky-header-slot ${scrolled?'is-scrolled':''}`}><a className="skip" href="#main">Zum Inhalt springen</a><header className="header">
    <Link className="header-brand notranslate" translate="no" href="/" title="Startseite">{logo}</Link>
    <nav className="desktop-nav" aria-label="Hauptnavigation"><Link href="/limousinenservice-flughafen-munchen/">Flughafentransfer München</Link><ServicesMenu items={serviceItems}/><Link href="/fuhrpark/">Flotte</Link><Link href="/blog/">Blog</Link><Link href="/ueber-uns/">Über uns</Link><Link href="/kontakt/">Kontakt</Link></nav>
    <div className="header-actions"><LanguageSelector/><Link className="button small header-booking" href="/book-online/">Preis berechnen &amp; buchen <Arrow/></Link></div>
    <button ref={menuButton} className="mobile-menu-button" type="button" aria-label={menu?'Navigation schließen':'Navigation öffnen'} aria-expanded={menu} aria-controls="mobile-site-menu" onClick={()=>setMenu(!menu)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{menu?<path d="m6 6 12 12M6 18 18 6"/>:<path d="M4 8h16M4 16h16"/>}</svg></button>
    {menu&&<nav className="mobile-site-menu" id="mobile-site-menu" aria-label="Mobile Navigation" onClick={event=>{if((event.target as HTMLElement).closest('a'))setMenu(false)}}><Link href="/">Startseite</Link><ServicesMenu items={serviceItems}/><Link href="/limousinenservice-flughafen-munchen/">Flughafentransfer München</Link><Link href="/fuhrpark/">Flotte</Link><Link href="/blog/">Blog</Link><Link href="/ueber-uns/">Über uns</Link><Link href="/book-online/">Preis berechnen &amp; buchen</Link></nav>}
  </header></div>;
}