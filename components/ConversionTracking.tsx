'use client';

import {useEffect} from 'react';
import {trackEvent} from '@/lib/analytics';

export default function ConversionTracking() {
  useEffect(() => {
    const click = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href]');
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.getAttribute('href') || '';
      if (href.startsWith('tel:')) trackEvent('phone_click', {link_url: href});
      else if (href.startsWith('mailto:')) trackEvent('email_click', {link_url: href});
      else if (href.includes('wa.me/') || href.includes('api.whatsapp.com/')) trackEvent('whatsapp_click', {link_url: href});
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, []);

  return null;
}
