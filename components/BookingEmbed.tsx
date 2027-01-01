'use client';

import {useEffect, useRef, useState} from 'react';
import {business} from '@/lib/business';

export const providerSiteKey = 'b10456207da2cb6b8e871581f8dd27b2';
export type BookingEmbedType = 'booking' | 'widget';
export function getProviderUrl(type: BookingEmbedType = 'booking') {
  return `https://app.munichlimoservice.com/${type}?site_key=${providerSiteKey}`;
}
export const providerUrl = getProviderUrl('booking');

// Official iframe-resizer parent script used by the ETO booking page (v3.6.2 content script).
const resizerScriptUrl = 'https://app.munichlimoservice.com/assets/plugins/iframe-resizer/iframeResizer.min.js';
const frameId = 'eto-booking-frame';

type FrameResizer = (options: Record<string, unknown>, target: string) => void;

declare global {
  interface Window {
    iFrameResize?: FrameResizer;
  }
}

let resizerPromise: Promise<void> | null = null;

function loadResizer() {
  if (window.iFrameResize) return Promise.resolve();
  if (resizerPromise) return resizerPromise;
  resizerPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = resizerScriptUrl;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      resizerPromise = null;
      reject(new Error('ETO resizer script failed to load'));
    };
    document.head.appendChild(script);
  });
  return resizerPromise;
}

type BookingEmbedProps = {
  compact?: boolean;
  autoLoad?: boolean;
  /** Equivalent to the EasyTaxiOffice WordPress shortcode `type` attribute (e.g. `[easytaxioffice type="booking"]`). */
  type?: BookingEmbedType;
};

export default function BookingEmbed({compact = false, autoLoad = false, type = 'booking'}: BookingEmbedProps = {}) {
  const embedUrl = getProviderUrl(type);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);
  // When autoLoad is enabled (e.g. homepage), the ETO booking iframe loads automatically when the
  // visitor approaches the section, with no click required. Otherwise, consent-aware loading waits
  // until the visitor chooses to load the external booking system.
  const [consented, setConsented] = useState(autoLoad);
  const [sized, setSized] = useState(false);
  const [failed, setFailed] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active) return;
    const node = container.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      // autoLoad starts when the booking area reaches the viewport; the consent gate waits for it.
      {rootMargin: autoLoad ? '0px 0px' : '150px 0px'},
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [active, autoLoad]);

  useEffect(() => {
    if (!active || !consented) return;
    loadResizer().catch(() => {
      // Keep the responsive fixed-height fallback with normal iframe scrolling.
    });
  }, [active, consented]);

  useEffect(() => {
    if (!active || !consented || !ready) return;
    let cancelled = false;
    const markSized = () => {
      if (!cancelled) {
        setFailed(false);
        setSized(true);
      }
    };
    loadResizer()
      .then(() => {
        if (cancelled || !window.iFrameResize) return;
        window.iFrameResize(
          {
            checkOrigin: true,
            autoResize: true,
            minHeight: 180,
            heightCalculationMethod: 'bodyOffset',
            initCallback: markSized,
            resizedCallback: markSized,
          },
          `#${frameId}`,
        );
      })
      .catch(() => {
        // Keep the responsive fixed-height fallback with normal iframe scrolling.
      });
    return () => {
      cancelled = true;
    };
  }, [active, consented, ready]);

  useEffect(() => {
    if (!active || !consented || sized) return;
    const timer = window.setTimeout(() => setFailed(true), 12000);
    return () => window.clearTimeout(timer);
  }, [active, consented, sized]);

  return (
    <div ref={container} className={`booking-embed ${compact ? 'booking-embed-compact' : ''} ${sized ? 'is-sized' : ''}`.trim()}>
      <div className="booking-embed-note">
        <span>Buchungssystem von ETO · Externer Anbieter</span>
        <a href={embedUrl} target="_blank" rel="noopener noreferrer">
          In neuem Fenster öffnen
        </a>
      </div>
      <div className={`booking-embed-stage ${sized ? 'is-sized' : ''}`.trim()}>
        {!active &&
          (autoLoad ? (
            <div className="booking-embed-loading" aria-hidden="true">
              <span aria-hidden="true" />
              Buchungssystem wird geladen …
            </div>
          ) : (
            <div className="booking-embed-placeholder">Buchungssystem wird geladen, sobald Sie diesen Bereich erreichen.</div>
          ))}
        {active && !consented && (
          <div className="booking-embed-gate">
            <h3>Buchungssystem von ETO laden</h3>
            <p>
              Das Buchungssystem ist ein externer Dienst von ETO. Beim Laden werden Daten an ETO sowie an Google
              (Fonts und Maps) übertragen und Cookies von ETO gesetzt. Erst nach Ihrer Auswahl wird das System
              geladen.
            </p>
            <div className="actions">
              <button type="button" className="button" onClick={() => setConsented(true)}>
                Buchungssystem laden
              </button>
              <a className="text-link" href="/kontakt/#anfrage">
                Ohne externes System anfragen
              </a>
            </div>
            <p className="booking-embed-gate-note">
              Weitere Hinweise finden Sie in unserer <a href="/datenschutz/">Datenschutzerklärung</a>. Sie können
              Ihre Fahrt auch direkt bei ETO in einem neuen Fenster öffnen.
            </p>
          </div>
        )}
        {active && consented && (
          <>
            {!ready && !failed && (
              <div className="booking-embed-loading" aria-hidden="true">
                <span aria-hidden="true" />
                Buchungssystem wird geladen …
              </div>
            )}
            {failed && !sized && (
              <div className="booking-embed-fallback" role="status">
                <h3>Buchungssystem gerade nicht erreichbar</h3>
                <p>
                  Das Buchungssystem von ETO antwortet nicht. Sie können Ihre Fahrt direkt bei ETO in einem
                  neuen Fenster buchen oder uns ein individuelles Angebot anfragen. Telefonisch sind wir unter{' '}
                  <a href={`tel:${business.phoneInternational}`}>{business.phoneDisplay}</a> erreichbar.
                </p>
                <div className="actions">
                  <a className="button" href={embedUrl} target="_blank" rel="noopener noreferrer">
                    Direkt bei ETO öffnen
                  </a>
                  <a className="text-link" href="/kontakt/#anfrage">Individuelles Angebot anfragen</a>
                </div>
              </div>
            )}
            <iframe
              id={frameId}
              className="booking-embed-frame"
              src={embedUrl}
              title="Online-Buchung von Munich Limo Service bei ETO"
              loading={autoLoad ? 'eager' : 'lazy'}
              allow="payment; clipboard-write"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => {
                setFailed(false);
                setReady(true);
              }}
            />
          </>
        )}
      </div>
      <p className="booking-embed-privacy">
        Beim Laden werden Daten an ETO sowie an Google (Fonts, Maps) übertragen und Cookies von ETO gesetzt. Es
        gelten die Bedingungen der Anbieter. Weitere Hinweise finden Sie in unserer{' '}
        <a href="/datenschutz/">Datenschutzerklärung</a>. Falls das Formular nicht lädt:{' '}
        <a href={embedUrl} target="_blank" rel="noopener noreferrer">
          direkt bei ETO öffnen
        </a>{' '}
        oder <a href="/kontakt/#anfrage">Fahrt anfragen</a>.
      </p>
    </div>
  );
}
