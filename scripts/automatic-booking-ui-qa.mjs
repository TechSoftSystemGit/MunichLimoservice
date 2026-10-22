import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
const b=await chromium.launch({channel:'chrome'});const context=await b.newContext();const p=await context.newPage();const checks=[];const ok=(v,m)=>{if(!v)throw Error(m);checks.push(m)};let payload;let result={email:'accepted',whatsapp:'accepted',reference:'test-reference'};
try{
await p.route('**/api/booking/',async route=>{if(route.request().method()==='GET')return route.fulfill({json:{email:true,whatsapp:true}});payload=route.request().postDataJSON();await new Promise(r=>setTimeout(r,600));return route.fulfill({json:result})});
await p.goto('http://localhost:3107/kontakt/?klasse=Business%20Van');
const values={Abholort:'BER Terminal 1',Ziel:'Berlin Hotel',Datum:'2027-12-10',Uhrzeit:'15:00',Personen:'3','Gepäckstücke':'0',Flugnummer:'LH100',Name:'QA Guest',Telefon:'+49123456789','E-Mail':'qa@example.org',Nachricht:'Two stops & child seat'};
for(const [key,value]of Object.entries(values))await p.locator(`[name="${key}"]`).fill(value);await p.getByRole('checkbox').check();await p.getByRole('button',{name:'Anfrage senden'}).click();ok(await p.getByRole('button',{name:'Wird übermittelt…'}).isDisabled(),'Pending submission disabled');await p.getByText('Ihre Anfrage wurde zum Versand übernommen.').waitFor();
for(const [key,value]of Object.entries(values))ok(payload.fields[key]===value,'Server payload '+key);ok(payload.fields.Fleet==='Business Van'&&payload.consent===true,'Fleet and consent sent');ok(await p.getByRole('link',{name:'In WhatsApp öffnen'}).count()===0,'No duplicate manual send after acceptance');ok(await p.locator('.delivery-status').innerText().then(t=>t.includes('E-Mail')&&t.includes('WhatsApp')),'Both channel states visible');
const firstId=payload.id;await p.locator('[name="Ziel"]').fill('Second hotel');ok(await p.locator('.request-summary').count()===0,'Editing clears prior success');result={email:'accepted',whatsapp:'failed',reference:'test-reference'};await p.getByRole('button',{name:'Anfrage senden'}).click();await p.getByRole('link',{name:'In WhatsApp öffnen'}).waitFor();ok(payload.id!==firstId,'Changed payload receives new reference');ok((await p.locator('.delivery-status').innerText()).includes('Direktversand derzeit nicht möglich'),'Partial failure shown');
const findings=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();ok(!findings.violations.length,'Automatic form accessibility');
await p.setViewportSize({width:390,height:900});ok(!await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'Mobile form fits');await p.locator('.request-summary').screenshot({path:'docs/qa/automatic-booking-status-mobile.png'});
const email=await fs.readFile('docs/qa/booking-email-preview.html','utf8');await p.setViewportSize({width:760,height:1050});await p.setContent(email);await p.screenshot({path:'docs/qa/booking-email-preview.png',fullPage:true});
await fs.writeFile('docs/qa/automatic-booking-ui.json',JSON.stringify({checks},null,2));console.log('PASS '+checks.length+' automatic form checks; no real messages sent.');
}finally{await b.close()}
