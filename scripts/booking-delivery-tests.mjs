import ts from 'typescript';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
const require=createRequire(import.meta.url),cache=new Map();
function load(file){file=path.resolve(file);if(cache.has(file))return cache.get(file).exports;const m={exports:{}};cache.set(file,m);const source=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;new Function('require','module','exports',source)(name=>name==='@/lib/booking-delivery'?load('lib/booking-delivery.ts'):name.startsWith('.')?load(path.resolve(path.dirname(file),name+'.ts')):require(name),m,m.exports);return m.exports}
const delivery=load('lib/booking-delivery.ts'),route=load('app/api/booking/route.ts');const checks=[];const ok=(v,m)=>{if(!v)throw Error(m);checks.push(m)};
const booking={Service:'Flughafentransfer',Fleet:'Business Van',Abholort:'BER & Terminal <1>',Ziel:'Hotel Mitte',Datum:'2027-12-10',Uhrzeit:'14:30',Personen:'4','Gepäckstücke':'0',Flugnummer:'LH123',Stunden:'',Name:'Sample Guest',Telefon:'+49123456789','E-Mail':'sample@example.org',Nachricht:'Kindersitz & Rückfahrt\n<script>alert(1)</script>'};
for(const key of ['SMTP_HOST','SMTP_PORT','SMTP_SECURE','SMTP_USER','SMTP_PASS','RESEND_API_KEY','BOOKING_EMAIL_FROM','BOOKING_EMAIL_TO','TWILIO_ACCOUNT_SID','TWILIO_AUTH_TOKEN','TWILIO_WHATSAPP_FROM','TWILIO_WHATSAPP_CONTENT_SID'])process.env[key]='';
const make=(fields=booking,id=randomUUID())=>new Request('http://localhost:3107/api/booking/',{method:'POST',headers:{Origin:'http://localhost:3107','Content-Type':'application/json'},body:JSON.stringify({id,fields,consent:true,website:''})});
ok((await route.POST(make())).status===503,'No credentials: no false success');ok(delivery.validateBooking(booking),'Valid booking');ok(!delivery.validateBooking({...booking,Personen:'-1'}),'Reject invalid passenger count');ok(!delivery.validateBooking({...booking,'E-Mail':'bad'}),'Reject invalid email');ok(!delivery.validateBooking({...booking,Datum:'2027-02-30'}),'Reject impossible date');ok(!delivery.validateBooking({...booking,Nachricht:'x'.repeat(2001)}),'Reject oversized notes');
const html=delivery.emailLayout(booking,'preview-reference');ok(!html.includes('<script>')&&html.includes('&lt;script&gt;'),'HTML escaping');for(const [key,value]of Object.entries(booking))if(value)ok(delivery.plainBooking(booking).includes(value),'Complete plaintext '+key);ok(Object.keys(delivery.whatsappVariables(booking,'reference')).length===15,'Fifteen template variables');ok(delivery.whatsappVariables(booking,'reference')['9']==='0','Zero luggage preserved');
fs.writeFileSync('docs/qa/booking-email-preview.html',delivery.emailLayout({...booking,Abholort:'Flughafen BER · Terminal 1',Nachricht:'Bitte einen Kindersitz bereitstellen.\nZusätzlicher Stopp am Hotel.'},'MRD-DEMO-001'));
process.env.RESEND_API_KEY='test-no-network';process.env.BOOKING_EMAIL_FROM='MRD Drive <test@example.org>';process.env.BOOKING_EMAIL_TO='inbox@example.org';process.env.TWILIO_ACCOUNT_SID='ACtest';process.env.TWILIO_AUTH_TOKEN='test-no-network';process.env.TWILIO_WHATSAPP_FROM='+49111111111';process.env.TWILIO_WHATSAPP_CONTENT_SID='HXtest';process.env.BOOKING_RECEIPTS_DIR=path.resolve('.tools/booking-test-receipts',randomUUID());process.env.NEXT_PUBLIC_SITE_URL='http://localhost:3107';
const calls=[];let failEmail=false,unknownWhatsApp=false;
const originalFetch=globalThis.fetch;
globalThis.fetch=async(url,options)=>{calls.push({url,options});if(String(url).includes('resend'))return Response.json(failEmail?{error:'test'}:{id:'email-id'},{status:failEmail?422:200});if(unknownWhatsApp)throw Error('mock timeout');return Response.json({sid:'SMtest'})};
try{
const id=randomUUID();let response=await route.POST(make(booking,id));let body=await response.json();ok(body.email==='accepted'&&body.whatsapp==='accepted','Both APIs accept');ok(calls.length===2,'Exactly two calls');const email=JSON.parse(calls[0].options.body);ok(email.to[0]==='inbox@example.org'&&email.reply_to===booking['E-Mail'],'Fixed recipient and visitor reply-to');ok(email.html.includes('Gepäckstücke')&&email.html.includes('>0</td>'),'HTML includes zero baggage');const wa=new URLSearchParams(calls[1].options.body);ok(wa.get('To')==='whatsapp:+4915777779110','Fixed WhatsApp business recipient');ok(JSON.parse(wa.get('ContentVariables'))['15'].includes('Kindersitz & Rückfahrt'),'WhatsApp includes complete notes');
await route.POST(make(booking,id));ok(calls.length===2,'Retry skips accepted channels');ok((await route.POST(make({...booking,Name:'Changed'},id))).status===409,'Reference bound to original payload');
failEmail=true;const partial=randomUUID();body=await(await route.POST(make(booking,partial))).json();ok(body.email==='failed'&&body.whatsapp==='accepted','Partial result is explicit');const before=calls.length;failEmail=false;body=await(await route.POST(make(booking,partial))).json();ok(body.email==='accepted'&&calls.length===before+1,'Retry only failed channel');
unknownWhatsApp=true;const uncertain=randomUUID();body=await(await route.POST(make(booking,uncertain))).json();ok(body.whatsapp==='unknown','Timeout stays unknown');const count=calls.length;await route.POST(make(booking,uncertain));ok(calls.length===count,'No duplicate after uncertain send');
const other=make();other.headers.set('Origin','https://untrusted.example');ok((await route.POST(other)).status===403,'Reject foreign origin');
for(const file of fs.readdirSync(process.env.BOOKING_RECEIPTS_DIR)){const receipt=fs.readFileSync(path.join(process.env.BOOKING_RECEIPTS_DIR,file),'utf8');ok(!receipt.includes('Sample Guest')&&!receipt.includes('sample@example.org'),'Receipt contains no cleartext booking');}
}finally{globalThis.fetch=originalFetch}
// Mocked SMTP checks (Hostinger SMTP path)
process.env.RESEND_API_KEY='';process.env.SMTP_HOST='smtp.hostinger.com';process.env.SMTP_PORT='465';process.env.SMTP_SECURE='true';process.env.SMTP_USER='info@munichlimoservice.com';process.env.SMTP_PASS='test-no-network';process.env.BOOKING_EMAIL_FROM='Munich Limo Service <info@munichlimoservice.com>';process.env.BOOKING_EMAIL_TO='info@munichlimoservice.com';
ok(delivery.deliveryConfiguration().email,'SMTP activates email channel');
const smtpSent=[];
const smtpOk=await delivery.sendEmail(booking,'smtp-ref-1',fetch,{sendMail:async(msg)=>{smtpSent.push(msg);return {messageId:'<smtp-test@hostinger>',accepted:['info@munichlimoservice.com']};}});
ok(smtpOk==='accepted'&&smtpSent.length===1,'SMTP accepts and sends once');
ok(smtpSent[0].to==='info@munichlimoservice.com'&&smtpSent[0].replyTo===booking['E-Mail'],'SMTP fixed recipient and visitor replyTo');
const smtpAuthErr=await delivery.sendEmail(booking,'smtp-ref-2',fetch,{sendMail:async()=>{const err=Object.assign(new Error('Invalid login'),{code:'EAUTH',responseCode:535});throw err;}});
ok(smtpAuthErr==='failed','SMTP auth failure maps to failed');
const smtpTimeout=await delivery.sendEmail(booking,'smtp-ref-3',fetch,{sendMail:async()=>{throw new Error('ETIMEDOUT');}});
ok(smtpTimeout==='unknown','SMTP timeout maps to unknown');
fs.writeFileSync('docs/qa/booking-delivery-tests.json',JSON.stringify({checks},null,2));console.log('PASS '+checks.length+' server delivery checks; all provider calls mocked.');

