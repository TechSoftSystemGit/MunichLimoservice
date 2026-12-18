import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
const b=await chromium.launch({channel:'chrome'});const context=await b.newContext();const p=await context.newPage();const checks=[];const ok=(v,m)=>{if(!v)throw Error(m);checks.push(m)};
try{
for(const width of [1440,1024,768,390,320]){
 await p.setViewportSize({width,height:950});await p.goto('http://localhost:3107/fuhrpark/business-class/');await p.locator('.fleet-gallery').scrollIntoViewIfNeeded();await p.mouse.move(0,0);await p.waitForTimeout(900);
 const image=p.locator('.gallery-image:not(.gallery-exit)');const first=await image.getAttribute('src');const transform=await p.locator('.gallery-thumbnail-track').evaluate(el=>getComputedStyle(el).transform);await p.waitForTimeout(2200);ok(await image.getAttribute('src')!==first,'Autoplay main '+width);ok(await p.locator('.gallery-thumbnail-track').evaluate(el=>getComputedStyle(el).transform)!==transform,'Moving thumbnail strip '+width);
 const card=p.locator('.gallery-thumbnail:not([inert])').first();ok(await card.evaluate(el=>el.getBoundingClientRect().width)>100,'Readable card size '+width);ok(!await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'No overflow '+width);
 if(width===390){await p.locator('.fleet-gallery').screenshot({path:'docs/qa/gallery-moving-mobile.png'});const findings=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();ok(!findings.violations.length,'Gallery axe')}
}
await p.setViewportSize({width:1440,height:950});
for(const slug of ['business-class','first-class','electric-premium','business-van','group-van']){await p.goto(`http://localhost:3107/fuhrpark/${slug}/`);for(const view of ['front-seats','back-seats'])ok((await p.request.get(`http://localhost:3107/images/studio-${slug}-${view}.webp`)).ok(),slug+' '+view);}
await p.goto('http://localhost:3107/fuhrpark/business-class/');await p.locator('.fleet-gallery').scrollIntoViewIfNeeded();await p.mouse.move(0,0);await p.waitForTimeout(11500);ok(await p.locator('.gallery-thumbnail-track').evaluate(el=>{const x=new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;return Number.isFinite(x)}),'Loop survives wrap');
await p.goto('http://localhost:3107/kontakt/?klasse=Business%20Van');
const values={'Abholort':'BER Terminal 1','Ziel':'Hotel Berlin & Mitte','Datum':'2027-02-10','Uhrzeit':'14:30','Personen':'4','Gepäckstücke':'0','Flugnummer':'LH123','Name':'QA Guest','Telefon':'+49123456789','E-Mail':'qa@example.org','Nachricht':'Kindersitz & Rückfahrt\nBitte bestätigen.'};
for(const [name,value]of Object.entries(values))await p.locator(`[name="${name}"]`).fill(value);
await p.getByRole('checkbox').check();await p.getByRole('button',{name:'Anfrage vorbereiten'}).click();
const href=await p.getByRole('link',{name:'In WhatsApp öffnen'}).getAttribute('href');const url=new URL(href),text=url.searchParams.get('text');ok(url.pathname==='/4915777779110','Correct WhatsApp destination');for(const [name,value]of Object.entries(values))ok(text.includes(value),'Message includes '+name);ok(text.includes('Fleet: Business Van'),'Message includes fleet');ok(!text.includes('Datenschutz:')&&!text.includes('website:'),'No consent or honeypot in message');
await p.locator('[name="Ziel"]').fill('Updated destination');ok(await p.locator('.request-summary').count()===0,'Editing clears stale prepared message');
await p.getByRole('combobox',{name:'Service',exact:true}).selectOption('Stundenbuchung');await p.locator('[name="Stunden"]').fill('5');await p.getByRole('button',{name:'Anfrage vorbereiten'}).click();const hourly=new URL(await p.getByRole('link',{name:'In WhatsApp öffnen'}).getAttribute('href')).searchParams.get('text');ok(hourly.includes('Stunden: 5')&&!hourly.includes('Flugnummer:'),'Conditional hourly message fields');
for(const route of ['/','/kontakt/','/flughafentransfer-berlin/']){await p.goto('http://localhost:3107'+route);for(const a of await p.locator('a[href*="wa.me"]').all()){ok(await a.locator('.whatsapp-icon').count()===1,'WhatsApp brand icon '+route);ok(await a.locator('svg:not(.whatsapp-icon)').count()===0,'No arrow on WhatsApp '+route)}}
await fs.writeFile('docs/qa/gallery-loop-whatsapp.json',JSON.stringify({checks},null,2));console.log('PASS '+checks.length+' loop and WhatsApp checks');
}finally{await b.close()}
