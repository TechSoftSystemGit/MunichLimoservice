export const business = {
  name: 'Munich Limo Service', phoneDisplay: '+49 1577 7779110', phoneInternational: '+4915777779110',
  whatsapp: '4915777779110', phoneConfirmed: true, city: 'Munich', country: 'Germany',
  email: '', address: '', hours: '', legalEntity: '', siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || '',
};
export const ready = process.env.SITE_READY === 'true' && Boolean(business.siteUrl);
export const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent('Hallo Munich Limo Service, ich möchte eine Fahrt anfragen.')}`;
