'use client';

import { useState } from 'react';
import styles from './hourly.module.css';

const stops = [
  { id: 'flughafen', label: 'Flughafen', detail: 'Ankunft oder Abflug' },
  { id: 'hotel', label: 'Hotel', detail: 'Check-in oder Abholung' },
  { id: 'termin', label: 'Geschäftstermin', detail: 'Büro, Messe oder Kundengespräch' },
  { id: 'sightseeing', label: 'Sightseeing', detail: 'Stadtbesuch mit mehreren Stopps' },
  { id: 'veranstaltung', label: 'Veranstaltung', detail: 'Abendessen, Empfang oder Feier' },
] as const;

const frames = [
  { id: 'kurz', label: 'Wenige Stunden' },
  { id: 'halb', label: 'Halber Tag' },
  { id: 'tag', label: 'Ganzer Tag' },
  { id: 'offen', label: 'Noch offen' },
] as const;

export default function JourneyPlanner() {
  const [selected, setSelected] = useState<string[]>([]);
  const [frame, setFrame] = useState<string>('offen');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const frameLabel = frames.find(item => item.id === frame)?.label ?? 'Noch offen';
  const stationLabel = selected.length
    ? selected.map(id => stops.find(item => item.id === id)?.label).filter(Boolean).join(' · ')
    : 'Noch keine Station ausgewählt';
  const summary = `Geplante Stationen: ${stationLabel}. Zeitrahmen: ${frameLabel}. Service: Stundenbuchung.`;

  function toggleStop(id: string) {
    setCopyState('idle');
    setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  }

  return <div className={styles.planner}>
    <div className={styles.plannerHead}>
      <p className="eyebrow">IHRE REISEVORBEREITUNG</p>
      <h3>Was liegt auf Ihrem Weg?</h3>
      <p>Wählen Sie die Stationen und den Zeitrahmen. Ihre Auswahl ist eine Notiz für die Anfrage; verbindlich wird erst das abgestimmte Angebot.</p>
    </div>

    <fieldset className={styles.plannerFieldset}>
      <legend>Geplante Stationen</legend>
      <div className={styles.stopGrid}>
        {stops.map(stop => <label key={stop.id} className={styles.stopOption}>
          <input type="checkbox" checked={selected.includes(stop.id)} onChange={() => toggleStop(stop.id)}/>
          <span><strong>{stop.label}</strong><small>{stop.detail}</small></span>
        </label>)}
      </div>
    </fieldset>

    <fieldset className={styles.plannerFieldset}>
      <legend>Zeitrahmen</legend>
      <div className={styles.frameRow}>
        {frames.map(item => <label key={item.id} className={styles.frameOption}>
          <input type="radio" name="zeitrahmen" value={item.id} checked={frame === item.id} onChange={() => { setFrame(item.id); setCopyState('idle'); }}/>
          <span>{item.label}</span>
        </label>)}
      </div>
    </fieldset>

    <div className={styles.summary} aria-live="polite">
      <span>Ihre Auswahl</span>
      <p>{summary}</p>
    </div>

    <div className={styles.plannerActions}>
      <a className="button" href="#anfrage" onClick={copySummary}>
        Auswahl kopieren &amp; anfragen
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>
      </a>
      <p role="status">
        {copyState === 'copied' && 'Auswahl kopiert. Fügen Sie sie im Nachrichtenfeld ein.'}
        {copyState === 'failed' && 'Bitte tragen Sie Ihre Auswahl im Nachrichtenfeld ein.'}
        {copyState === 'idle' && 'Der Service „Stundenbuchung“ ist im Formular vorausgewählt.'}
      </p>
    </div>
  </div>;
}
