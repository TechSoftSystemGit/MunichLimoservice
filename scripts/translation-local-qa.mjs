import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
const b=await chromium.launch({channel:'chrome',headless:true});const context=await b.newContext();const p=await context.newPage();const requested=[];
// Integration contract test only: no page text or network request leaves localhost.
await p.route('https://cdn.gtranslate.net/**',async route=>{requested.push(route.request().url());const body=route.request().url().endsWith('dropdown.js')?'window.doGTranslate=function(){};':'window.__GT={translator:{libReady:true,finished:false,error:false,translate:function(source,target){window.__mrdTranslationCall={source,target};this.finished=true;return true},revert:function(){window.__mrdReverted=true}}};';await route.fulfill({contentType:'application/javascript',body})});
try{
 await p.goto('http://localhost:3107');if(requested.length)throw Error('Translation should not load on initial visit');
 await p.getByRole('button',{name:/Sprache wählen/}).click();await p.getByRole('button',{name:'English EN',exact:true}).click();await p.waitForFunction(()=>document.documentElement.lang==='en');
 const call=await p.evaluate(()=>window.__mrdTranslationCall);if(call.source!=='de'||call.target!=='en')throw Error('Incorrect provider arguments');
 await p.getByRole('button',{name:/Sprache wählen/}).click();await p.getByRole('button',{name:'Deutsch DE',exact:true}).click();await p.waitForFunction(()=>document.documentElement.lang==='de');if(!(await p.evaluate(()=>window.__mrdReverted)))throw Error('Original-language reset missing');
 await fs.writeFile('docs/qa/interactions/translation-local.json',JSON.stringify({type:'Mocked SDK contract; no live translation or text transmission',lazyLoading:true,arguments:call,originalLanguageReset:true,externalRequestsIntercepted:requested},null,2));console.log('PASS: lazy provider loading, de-to-en SDK call and original-language reset; live service not tested.');
}finally{await b.close()}
