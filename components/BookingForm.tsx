'use client';
import WhatsAppIcon from './WhatsAppIcon';
import {useEffect, useRef, useState, type FormEvent} from 'react';
import {business} from '@/lib/business';
import {bookingMessage} from '@/lib/booking-message';
import {trackEvent} from '@/lib/analytics';

const options = [
  'Flughafentransfer',
  'Chauffeurservice',
  'Stundenbuchung',
  'Businessfahrt',
  'City-to-City',
  'Event / VIP',
  'Roadshow',
  'Gruppentransfer',
  'Hoteltransfer',
  'Messe',
  'Hochzeit',
] as const;

const fleetOptions = [
  'Business Class',
  'First Class',
  'Electric Premium',
  'Business Van',
  'Group Van',
] as const;

type SubmitState =
  | {status: 'idle'}
  | {status: 'success'; reference: string}
  | {status: 'unknown'; reference: string; whatsappUrl: string}
  | {status: 'error'; code: string; whatsappUrl: string};

function buildWhatsAppHref(data: FormData) {
  const text = bookingMessage(data);
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
}

export default function BookingForm({
  initialService = options[0],
}: {
  initialService?: (typeof options)[number];
} = {}) {
  const formRef = useRef<HTMLFormElement>(null);
  const requestId = useRef('');
  const [sending, setSending] = useState(false);
  const [service, setService] = useState<string>(initialService);
  const [vehicleClass, setVehicleClass] = useState('');
  const [extrasOpen, setExtrasOpen] = useState(false);
  const [state, setState] = useState<SubmitState>({status: 'idle'});

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('klasse');
    if (requested && (fleetOptions as readonly string[]).includes(requested)) {
      setVehicleClass(requested);
      setExtrasOpen(true);
    }
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return;

    const whatsappHref = buildWhatsAppHref(data);
    setSending(true);
    setState({status: 'idle'});
    requestId.current ||= crypto.randomUUID();
    const currentRef = requestId.current;

    try {
      const response = await fetch('/api/booking/', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          id: currentRef,
          consent: data.get('Datenschutz') !== null,
          website: data.get('website'),
          fields: Object.fromEntries(
            [...data.entries()].filter(([key]) => !['Datenschutz', 'website'].includes(key)),
          ),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.email === 'accepted' || result.whatsapp === 'accepted')) {
        trackEvent(
          'generate_lead',
          {channel: result.email === 'accepted' ? 'email' : 'whatsapp'},
          currentRef,
        );
        form.reset();
        setService(initialService);
        setVehicleClass('');
        requestId.current = '';
        setState({status: 'success', reference: currentRef});
      } else if (response.ok && (result.email === 'unknown' || result.whatsapp === 'unknown')) {
        setState({status: 'unknown', reference: currentRef, whatsappUrl: whatsappHref});
      } else {
        setState({
          status: 'error',
          code: typeof result.error === 'string' ? result.error : 'temporarily_unavailable',
          whatsappUrl: whatsappHref,
        });
      }
    } catch {
      setState({status: 'error', code: 'network', whatsappUrl: whatsappHref});
    } finally {
      setSending(false);
    }
    requestAnimationFrame(() => document.getElementById('request-summary')?.focus());
  }

  function sendViaWhatsApp() {
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get('website')) return;
    const whatsappHref = buildWhatsAppHref(data);
    trackEvent('whatsapp_click', {source: 'booking_form'});
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  }

  function openExtrasForInvalidField(field: HTMLInputElement) {
    if (!extrasOpen) {
      setExtrasOpen(true);
      requestAnimationFrame(() => field.focus());
    }
  }

  const errorText =
    state.status === 'error'
      ? state.code === 'validation'
        ? 'Bitte prüfen Sie Ihre Angaben (Datum, Uhrzeit, Telefonnummer und E-Mail-Adresse) und versuchen Sie es erneut.'
        : state.code === 'rate_limit'
          ? 'Es wurden zu viele Anfragen in kurzer Zeit gesendet. Bitte warten Sie einen Moment oder nutzen Sie WhatsApp.'
          : 'Ihre Anfrage konnte gerade nicht per E-Mail übermittelt werden. Bitte versuchen Sie es erneut oder senden Sie Ihre Angaben direkt per WhatsApp.'
      : '';

  return (
    <form
      ref={formRef}
      className="booking-form"
      onSubmit={submit}
      aria-busy={sending}
      onChange={() => {
        if (sending) return;
        if (state.status !== 'idle') setState({status: 'idle'});
        requestId.current = '';
      }}
      id="anfrage"
    >
      <div className="form-head">
        <div>
          <p className="eyebrow">INDIVIDUELLES ANGEBOT</p>
          <h2>
            Anfrage <em>vorbereiten.</em>
          </h2>
        </div>
        <span>Unverbindliches Angebot</span>
      </div>

      {vehicleClass && (
        <div className="selected-class">
          Gewünschte Fahrzeugklasse: <strong>{vehicleClass}</strong>
        </div>
      )}

      <fieldset className="booking-fields" disabled={sending}>
        <p className="form-step-label" id="booking-step-1">
          Schritt 1 · Ihre Fahrt
        </p>
        <div className="form-grid" role="group" aria-labelledby="booking-step-1">
          <label>
            Service
            <select
              name="Service"
              value={service}
              onChange={e => setService(e.target.value)}
            >
              {options.map(o => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </label>
          <label>
            Abholort
            <input
              name="Abholort"
              placeholder="Adresse, Hotel oder Flughafen"
              autoComplete="off"
              required
              maxLength={300}
            />
          </label>
          <label>
            Ziel
            <input
              name="Ziel"
              placeholder={service === 'Stundenbuchung' ? 'Optional bei Stundenbuchung' : 'Wohin möchten Sie fahren?'}
              autoComplete="off"
              required={service !== 'Stundenbuchung'}
              maxLength={300}
            />
          </label>
          <label>
            Datum
            <input
              name="Datum"
              type="date"
              required
              min={new Date().toLocaleDateString('en-CA')}
            />
          </label>
          <label>
            Uhrzeit
            <input name="Uhrzeit" type="time" required />
          </label>
          {service === 'Flughafentransfer' && (
            <label>
              Flugnummer
              <input name="Flugnummer" placeholder="z. B. LH 192" autoComplete="off" maxLength={30} />
            </label>
          )}
          {service === 'Stundenbuchung' && (
            <label>
              Gewünschte Stunden
              <input name="Stunden" type="number" inputMode="numeric" min="1" max="72" required />
            </label>
          )}
          <label>
            Ihr Name
            <input name="Name" autoComplete="name" required maxLength={150} />
          </label>
          <label>
            Telefon
            <input name="Telefon" type="tel" autoComplete="tel" required maxLength={50} />
          </label>
          <label className="wide">
            E-Mail
            <input name="E-Mail" type="email" autoComplete="email" required maxLength={200} />
          </label>
        </div>
      </fieldset>

      <div className="form-extra">
        <button
          type="button"
          className="form-extra-toggle"
          aria-expanded={extrasOpen}
          aria-controls="booking-extras"
          onClick={() => setExtrasOpen(open => !open)}
        >
          <span>
            Weitere Angaben
            <small>Fahrzeugklasse, Personen, Gepäck und Nachricht · optional</small>
          </span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </button>
        <fieldset
          className="booking-fields form-extra-panel"
          id="booking-extras"
          hidden={!extrasOpen}
          disabled={sending}
        >
          <p className="form-step-label" id="booking-step-2">
            Schritt 2 · Weitere Angaben
          </p>
          <div className="form-grid" role="group" aria-labelledby="booking-step-2">
            <label className="wide">
              Fahrzeugklasse
              <select
                name="Fleet"
                value={vehicleClass}
                onChange={e => setVehicleClass(e.target.value)}
              >
                <option value="">Keine Präferenz</option>
                {fleetOptions.map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </label>
            <label>
              Personen
              <input
                name="Personen"
                type="number"
                inputMode="numeric"
                min="1"
                max="200"
                defaultValue="1"
                required
                onInvalid={event => openExtrasForInvalidField(event.currentTarget)}
              />
            </label>
            <label>
              Gepäckstücke
              <input
                name="Gepäckstücke"
                type="number"
                inputMode="numeric"
                min="0"
                max="200"
                defaultValue="0"
                required
                onInvalid={event => openExtrasForInvalidField(event.currentTarget)}
              />
            </label>
            <label className="wide">
              Ihre Nachricht <span>(optional)</span>
              <textarea
                name="Nachricht"
                placeholder="Weitere Stopps, Fahrzeugwunsch oder besondere Anforderungen"
                rows={3}
                maxLength={2000}
              />
            </label>
          </div>
        </fieldset>
      </div>

      <label className="honeypot" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="consent">
        <input type="checkbox" name="Datenschutz" required />{' '}
        <span>
          Ich habe die <a href="/datenschutz/">Datenschutzhinweise</a> gelesen. Mit dem Absenden darf
          Munich Limo Service meine Angaben zur Bearbeitung der Anfrage per E-Mail und WhatsApp
          verarbeiten.
        </span>
      </label>

      <div className="form-bottom">
        <p>
          Ihre Anfrage ist unverbindlich. Wir bestätigen Verfügbarkeit und Preis persönlich – per
          E-Mail oder auf Wunsch direkt über WhatsApp.
        </p>
        <div className="form-actions">
          <button className="button button-brass" type="submit" disabled={sending}>
            {sending ? 'Wird gesendet …' : 'Anfrage senden'}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 2 9 6 9-6" />
            </svg>
          </button>
          <button
            type="button"
            className="button button-whatsapp"
            disabled={sending}
            onClick={sendViaWhatsApp}
          >
            Per WhatsApp senden <WhatsAppIcon />
          </button>
        </div>
      </div>

      {state.status === 'success' && (
        <div
          className="request-summary is-success"
          id="request-summary"
          tabIndex={-1}
          role="status"
        >
          <h3>Vielen Dank! Ihre Anfrage wurde gesendet.</h3>
          <p>
            Wir haben Ihre Fahrtanfrage per E-Mail erhalten und melden uns schnellstmöglich
            persönlich bei Ihnen. Eine Fahrt gilt erst nach persönlicher Bestätigung als gebucht.
          </p>
          <p className="request-reference">Referenz: {state.reference}</p>
        </div>
      )}

      {state.status === 'unknown' && (
        <div
          className="request-summary is-error"
          id="request-summary"
          tabIndex={-1}
          role="status"
        >
          <h3>Versandbestätigung ausstehend.</h3>
          <p>
            Bitte prüfen Sie kurz telefonisch unter{' '}
            <a href={`tel:${business.phoneInternational}`}>{business.phoneDisplay}</a>, bevor Sie
            die Anfrage erneut absenden, oder senden Sie die Angaben direkt per WhatsApp.
          </p>
          <div className="actions">
            <a
              className="button button-whatsapp"
              href={state.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Per WhatsApp senden <WhatsAppIcon />
            </a>
          </div>
        </div>
      )}

      {state.status === 'error' && (
        <div
          className="request-summary is-error"
          id="request-summary"
          tabIndex={-1}
          role="alert"
        >
          <h3>Anfrage konnte nicht gesendet werden.</h3>
          <p>{errorText}</p>
          <div className="actions">
            <a
              className="button button-whatsapp"
              href={state.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Per WhatsApp senden <WhatsAppIcon />
            </a>
            <a className="text-link" href={`tel:${business.phoneInternational}`}>
              {business.phoneDisplay} anrufen
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
