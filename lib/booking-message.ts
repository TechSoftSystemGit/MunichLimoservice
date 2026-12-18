export function bookingMessage(data:FormData){
 const value=(key:string)=>String(data.get(key)||'').trim();
const lines=['*Munich Limo Service · Fahrtanfrage*','Hallo Munich Limo Service, ich möchte folgende Fahrt anfragen:','','*REISEDETAILS*'];
 for(const key of ['Service','Fleet','Abholort','Ziel','Datum','Uhrzeit','Personen','Gepäckstücke','Flugnummer','Stunden']){const text=value(key);if(text)lines.push(`${key}: ${text}`)}
 lines.push('','*KONTAKTDATEN*');
 for(const key of ['Name','Telefon','E-Mail']){const text=value(key);if(text)lines.push(`${key}: ${text}`)}
 if(value('Nachricht'))lines.push('','*WEITERE WÜNSCHE*',value('Nachricht'));
 lines.push('','Bitte bestätigen Sie Verfügbarkeit und Preis. Vielen Dank!');
 return lines.join('\n');
}
