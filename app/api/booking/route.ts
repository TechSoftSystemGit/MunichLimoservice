import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import path from 'node:path';
import {deliveryConfiguration,sendEmail,sendWhatsApp,validateBooking,type DeliveryStatus} from '@/lib/booking-delivery';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const attempts=new Map<string,{count:number;until:number}>();const locks=new Set<string>();
type Receipt={hash:string;email:DeliveryStatus;whatsapp:DeliveryStatus;updated:string};
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export function GET(){return json(deliveryConfiguration())}
export async function POST(request:Request){
 const origin=request.headers.get('origin');
 const host=(request.headers.get('x-forwarded-host')||request.headers.get('host')||'').split(',')[0].trim();
 const proto=(request.headers.get('x-forwarded-proto')||'').split(',')[0].trim()||new URL(request.url).protocol.replace(':','');
 const allowedOrigins=new Set<string>([new URL(request.url).origin]);
 if(process.env.NEXT_PUBLIC_SITE_URL)allowedOrigins.add(process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/,''));
 if(host)allowedOrigins.add(`${proto}://${host}`);
 if(!origin||!allowedOrigins.has(origin.replace(/\/$/,'')))return json({error:'origin'},403);
 if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'content_type'},415);
 if(+(request.headers.get('content-length')||0)>16000)return json({error:'size'},413);
 const raw=await request.text();if(Buffer.byteLength(raw)>16000)return json({error:'size'},413);
 let input;try{input=JSON.parse(raw)}catch{return json({error:'json'},400)}
 if(!input||typeof input!=='object'||input.consent!==true||input.website)return json({error:'validation'},400);
 const booking=validateBooking(input.fields);if(!booking||typeof input.id!=='string'||! /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.id))return json({error:'validation'},400);
 const config=deliveryConfiguration();if(!config.email&&!config.whatsapp)return json({error:'not_configured',email:'not_configured',whatsapp:'not_configured'},503);
 const now=Date.now();for(const [key,value]of attempts)if(value.until<now)attempts.delete(key);
 // Hostinger/reverse proxy must overwrite X-Forwarded-For; otherwise use the shared fallback limit.
 const ip=process.env.BOOKING_TRUST_PROXY==='true'?request.headers.get('x-forwarded-for')?.split(',')[0].trim()||'shared':'shared';const ipHash=createHash('sha256').update(ip).digest('hex');
 const attempt=attempts.get(ipHash)||{count:0,until:now+900000};if(attempt.count>=10||attempts.size>5000)return json({error:'rate_limit'},429);attempt.count++;attempts.set(ipHash,attempt);
 if(locks.has(input.id))return json({error:'in_progress'},409);locks.add(input.id);
 try{
  const directory=process.env.BOOKING_RECEIPTS_DIR||path.join(process.cwd(),'.data','booking-receipts');await mkdir(directory,{recursive:true,mode:0o700});
  const filename=path.join(directory,`${input.id}.json`);const hash=createHash('sha256').update(JSON.stringify(booking)).digest('hex');
  let receipt:Receipt={hash,email:'not_configured',whatsapp:'not_configured',updated:new Date().toISOString()};
  try{receipt=JSON.parse(await readFile(filename,'utf8'));if(receipt.hash!==hash)return json({error:'id_conflict'},409)}catch(error){if((error as NodeJS.ErrnoException).code!=='ENOENT')throw error}
  const save=async()=>{receipt.updated=new Date().toISOString();await writeFile(`${filename}.tmp`,JSON.stringify(receipt),{mode:0o600});await rename(`${filename}.tmp`,filename)};
  // Mark unknown before sending: a crash/timeout must not silently cause a duplicate WhatsApp message.
  for(const channel of ['email','whatsapp'] as const){if(!config[channel]||receipt[channel]==='accepted'||receipt[channel]==='unknown')continue;receipt[channel]='unknown';await save();receipt[channel]=await(channel==='email'?sendEmail(booking,input.id):sendWhatsApp(booking,input.id));await save()}
  return json({reference:input.id,email:receipt.email,whatsapp:receipt.whatsapp});
 }catch{return json({error:'temporarily_unavailable'},503)}finally{locks.delete(input.id)}
}
