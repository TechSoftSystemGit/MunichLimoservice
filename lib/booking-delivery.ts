import nodemailer from 'nodemailer';
import {business} from './business';
import {bookingMessage} from './booking-message';
export const bookingFields=['Service','Fleet','Abholort','Ziel','Datum','Uhrzeit','Personen','Gepäckstücke','Flugnummer','Stunden','Name','Telefon','E-Mail','Nachricht'] as const;
export type Booking=Record<(typeof bookingFields)[number],string>;
export type DeliveryStatus='not_configured'|'accepted'|'failed'|'unknown';
export function smtpConfigured(){return Boolean(process.env.SMTP_HOST&&process.env.SMTP_USER&&process.env.SMTP_PASS&&(process.env.BOOKING_EMAIL_FROM||process.env.SMTP_USER)&&(process.env.BOOKING_EMAIL_TO||process.env.SMTP_USER))}
export function resendConfigured(){return Boolean(process.env.RESEND_API_KEY&&process.env.BOOKING_EMAIL_FROM&&process.env.BOOKING_EMAIL_TO)}
export function deliveryConfiguration(){return {
 email:smtpConfigured()||resendConfigured(),
 whatsapp:Boolean(process.env.TWILIO_ACCOUNT_SID&&process.env.TWILIO_AUTH_TOKEN&&process.env.TWILIO_WHATSAPP_FROM&&process.env.TWILIO_WHATSAPP_CONTENT_SID),
}}
export function createSmtpTransport(){
 const port=Number(process.env.SMTP_PORT||465);
 const secure=process.env.SMTP_SECURE?process.env.SMTP_SECURE==='true':port===465;
 return nodemailer.createTransport({
  host:process.env.SMTP_HOST,
  port:Number.isFinite(port)?port:465,
  secure,
  auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS},
  connectionTimeout:10000,
  greetingTimeout:10000,
  socketTimeout:12000,
 });
}
export function validateBooking(input:unknown):Booking|null{
 if(!input||typeof input!=='object'||Array.isArray(input))return null;
 const raw=input as Record<string,unknown>;const result={} as Booking;
 for(const key of bookingFields){if(raw[key]!==undefined&&typeof raw[key]!=='string')return null;const value=String(raw[key]??'').trim();const limit=key==='Nachricht'?2000:['Abholort','Ziel'].includes(key)?300:200;if(value.length>limit||/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(value))return null;result[key]=value;}
 if(!['Flughafentransfer','Chauffeurservice','Stundenbuchung','Businessfahrt','City-to-City','Event / VIP','Roadshow','Gruppentransfer','Hoteltransfer','Messe','Hochzeit'].includes(result.Service))return null;
 if(result.Fleet&&!['Business Class','First Class','Electric Premium','Business Van','Group Van'].includes(result.Fleet))return null;
 for(const key of ['Abholort','Datum','Uhrzeit','Name','Telefon','E-Mail'] as const)if(!result[key])return null;
 if(result.Service!=='Stundenbuchung'&&!result.Ziel)return null;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(result.Datum)||!Number.isFinite(Date.parse(result.Datum))||new Date(result.Datum).toISOString().slice(0,10)!==result.Datum||Date.parse(result.Datum)<Date.now()-172800000)return null;
 if(!/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(result.Uhrzeit)||!/^\d+$/.test(result.Personen)||+result.Personen<1||+result.Personen>200||!/^\d+$/.test(result['Gepäckstücke'])||+result['Gepäckstücke']>200)return null;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result['E-Mail'])||!/^\+?[\d ()/.-]{6,50}$/.test(result.Telefon))return null;
 if(result.Service==='Stundenbuchung'){if(!/^\d+$/.test(result.Stunden)||+result.Stunden<1||+result.Stunden>72)return null;result.Flugnummer='';}else result.Stunden='';
 if(result.Service!=='Flughafentransfer')result.Flugnummer='';
 return result;
}
const escape=(value:string)=>value.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function emailLayout(booking:Booking,reference:string){
 const section=(title:string,keys:readonly string[])=>`<h2 style="font-size:16px;color:#243c30;margin:28px 0 12px">${title}</h2><table role="presentation" style="width:100%;border-collapse:collapse">${keys.filter(key=>booking[key as keyof Booking]).map(key=>`<tr><th scope="row" style="padding:12px;border-bottom:1px solid #dce3d6;text-align:left;vertical-align:top;width:34%;font-size:13px;color:#52604c">${escape(key)}</th><td style="padding:12px;border-bottom:1px solid #dce3d6;font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere">${escape(booking[key as keyof Booking])}</td></tr>`).join('')}</table>`;
 return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:24px 12px;background:#eef0eb;font-family:Arial,sans-serif;color:#17241d"><table role="presentation" style="max-width:640px;width:100%;margin:auto;border-spacing:0"><tr><td style="background:#14251f;color:white;padding:28px;border-radius:14px 14px 0 0"><div style="font-size:22px;letter-spacing:2px">MUNICH LIMO SERVICE</div><h1 style="font-size:26px;margin:20px 0 10px">Neue Fahrtanfrage</h1><p style="font-size:12px;color:#dcc8a3;margin:0">Referenz ${escape(reference)}</p></td></tr><tr><td style="background:white;padding:16px 24px 28px;border-radius:0 0 14px 14px">${section('Reisedetails',bookingFields.slice(0,10))}${section('Kontaktdaten',['Name','Telefon','E-Mail'])}${section('Weitere Wünsche',['Nachricht'])}<p style="font-size:12px;color:#596750;line-height:1.6;margin-top:26px">Unverbindliche Anfrage über die Munich Limo Service Website. Bitte Verfügbarkeit und Preis persönlich bestätigen.</p></td></tr></table></body></html>`;
}
export function plainBooking(booking:Booking){const data=new FormData();for(const key of bookingFields)data.set(key,booking[key]);return bookingMessage(data)}
export function whatsappVariables(booking:Booking,reference:string){const values=[reference,...bookingFields.map(key=>booking[key]||'—')];return Object.fromEntries(values.map((value,index)=>[String(index+1),value.replace(/[\r\n\t]+/g,' ').replace(/ {2,}/g,' ')]))}
export async function sendEmail(booking:Booking,reference:string,fetcher:typeof fetch=fetch,transport?:Pick<ReturnType<typeof createSmtpTransport>,'sendMail'>):Promise<DeliveryStatus>{
 if(!deliveryConfiguration().email)return 'not_configured';
 const subject=`Munich Limo Service · Fahrtanfrage ${reference} · ${booking.Datum}`;
 const html=emailLayout(booking,reference);
 const text=`Referenz: ${reference}\n\n${plainBooking(booking)}`;
 if(smtpConfigured()){
  const mailer=transport||createSmtpTransport();
  try{
   const info=await mailer.sendMail({
    from:process.env.BOOKING_EMAIL_FROM||process.env.SMTP_USER,
    to:process.env.BOOKING_EMAIL_TO||process.env.SMTP_USER,
    replyTo:booking['E-Mail'],
    subject,
    html,
    text,
    headers:{'X-Booking-Reference':reference},
   });
   return info.messageId&&(!Array.isArray(info.accepted)||info.accepted.length>0)?'accepted':'unknown';
  }catch(error){
   const err=error as {code?:string;responseCode?:number};
   if(err?.code==='EAUTH'||(typeof err?.responseCode==='number'&&err.responseCode>=500&&err.responseCode<600))return 'failed';
   return 'unknown';
  }
 }
 try{const response=await fetcher('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(12000),headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':`booking-${reference}`},body:JSON.stringify({from:process.env.BOOKING_EMAIL_FROM,to:[process.env.BOOKING_EMAIL_TO],reply_to:booking['E-Mail'],subject,html,text})});if(!response.ok)return response.status>=500?'unknown':'failed';const data=await response.json();return data.id?'accepted':'unknown';}catch{return 'unknown'}
}
export async function sendWhatsApp(booking:Booking,reference:string,fetcher:typeof fetch=fetch):Promise<DeliveryStatus>{
 if(!deliveryConfiguration().whatsapp)return 'not_configured';
 const params=new URLSearchParams({To:`whatsapp:+${business.whatsapp}`,From:`whatsapp:${process.env.TWILIO_WHATSAPP_FROM}`,ContentSid:process.env.TWILIO_WHATSAPP_CONTENT_SID!,ContentVariables:JSON.stringify(whatsappVariables(booking,reference))});
 if(process.env.TWILIO_MESSAGING_SERVICE_SID)params.set('MessagingServiceSid',process.env.TWILIO_MESSAGING_SERVICE_SID);
 try{const response=await fetcher(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`,{method:'POST',signal:AbortSignal.timeout(12000),headers:{Authorization:`Basic ${Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64')}`,'Content-Type':'application/x-www-form-urlencoded'},body:params.toString()});if(!response.ok)return response.status>=500?'unknown':'failed';const data=await response.json();return data.sid?'accepted':'unknown';}catch{return 'unknown'}
}
