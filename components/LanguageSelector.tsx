'use client';
import {useEffect,useRef,useState} from 'react';

const languages=[{code:'de',label:'Deutsch'},{code:'en',label:'English'},{code:'fr',label:'Français'},{code:'it',label:'Italiano'},{code:'es',label:'Español'},{code:'ar',label:'العربية'},{code:'ur',label:'اردو'}];
type Translator={libReady:boolean;finished:boolean;error:boolean;translate:(source:string,target:string)=>boolean;revert:()=>void};
declare global {interface Window {gtranslateSettings?:Record<string,unknown>;doGTranslate?:(pair:string)=>void;__GT?:{translator:Translator}}}
let providerPromise:Promise<void>|undefined;
function loadScript(id:string,src:string){return new Promise<void>((resolve,reject)=>{const existing=document.getElementById(id) as HTMLScriptElement|null;if(existing?.dataset.loaded==='true'){resolve();return}const script=existing||document.createElement('script');script.id=id;script.src=src;script.async=true;script.onload=()=>{script.dataset.loaded='true';resolve()};script.onerror=()=>{script.remove();reject(Error('GTranslate konnte nicht geladen werden.'))};if(!existing)document.body.appendChild(script)})}
async function provider(){
  if(!providerPromise)providerPromise=(async()=>{
    window.gtranslateSettings={default_language:'de',languages:languages.map(l=>l.code),native_language_names:true,detect_browser_language:false,wrapper_selector:'#mrd-gtranslate-provider'};
    await loadScript('mrd-gtranslate-widget','https://cdn.gtranslate.net/widgets/latest/dropdown.js');
    if(!document.querySelector('script[src="https://cdn.gtranslate.net/widgets/latest/lib.min.js"]'))await loadScript('mrd-gtranslate-engine','https://cdn.gtranslate.net/widgets/latest/lib.min.js');
    await waitFor(()=>Boolean(window.__GT?.translator.libReady));
  })();
  try{await providerPromise}catch(error){providerPromise=undefined;throw error}
}
function waitFor(condition:()=>boolean,limit=20000){return new Promise<void>((resolve,reject)=>{const start=Date.now();const check=()=>{if(condition()){resolve();return}if(Date.now()-start>limit){reject(Error('Die Übersetzung ist gerade nicht erreichbar. Bitte erneut versuchen.'));return}setTimeout(check,120)};check()})}

export default function LanguageSelector(){
  const [open,setOpen]=useState(false);const [current,setCurrent]=useState('de');const [busy,setBusy]=useState(false);const [status,setStatus]=useState('');const root=useRef<HTMLDivElement>(null);const trigger=useRef<HTMLButtonElement>(null);
  useEffect(()=>{function outside(event:PointerEvent){if(!root.current?.contains(event.target as Node))setOpen(false)}document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[]);
  useEffect(()=>{try{const stored=JSON.parse(localStorage.getItem('__GT_TRANSLATE_LANGS')||'null');if(languages.some(l=>l.code===stored?.tgtLang)&&stored.tgtLang!=='de'){setCurrent(stored.tgtLang);void provider().catch(()=>setStatus('Übersetzung nicht erreichbar. Bitte erneut auswählen.'))}}catch{}},[]);
  async function choose(code:string){setOpen(false);trigger.current?.focus();if(code===current)return;setBusy(true);setStatus('Übersetzung wird geladen …');try{await provider();const engine=window.__GT!.translator;if(code==='de')engine.revert();else{if(!engine.translate('de',code))throw Error('Übersetzung konnte nicht gestartet werden.');await waitFor(()=>engine.finished||engine.error);if(engine.error)throw Error('Übersetzung nicht erreichbar. Bitte erneut versuchen.')}setCurrent(code);document.documentElement.lang=code;setStatus('')}catch(error){setStatus(error instanceof Error?error.message:'Übersetzung nicht verfügbar.')}finally{setBusy(false)}}
  return <div ref={root} className="language-selector notranslate" translate="no" onKeyDown={event=>{if(event.key==='Escape'){setOpen(false);trigger.current?.focus()}}}>
    <div id="mrd-gtranslate-provider" hidden aria-hidden="true"/>
    <button ref={trigger} type="button" className="language-trigger" aria-label={`${current.toUpperCase()} – Sprache wählen. Aktuell: ${languages.find(l=>l.code===current)?.label}`} aria-expanded={open} aria-controls="mrd-language-options" aria-busy={busy} onClick={()=>setOpen(!open)}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6.5h14M5 17.5h14"/></svg><span>{busy?'…':current.toUpperCase()}</span><svg className="language-chevron" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg></button>
    {open&&<div className="language-options" id="mrd-language-options"><p>SPRACHE WÄHLEN</p>{languages.map(l=><button type="button" key={l.code} lang={l.code} className="language-option" aria-pressed={current===l.code} onClick={()=>void choose(l.code)} disabled={busy}><span>{l.label}</span><span>{l.code.toUpperCase()}</span></button>)}<small>Automatische Übersetzung · GTranslate</small></div>}
    {status&&<p className="translation-status" role="status">{status}</p>}
  </div>;
}
