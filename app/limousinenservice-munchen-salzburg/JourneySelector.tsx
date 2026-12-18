'use client';

import { useState } from 'react';
import styles from './salzburg.module.css';

const options = [
  {
    value: 'muenchen-salzburg',
    label: 'München → Salzburg',
    detail: 'Private Fahrt über die Grenze',
  },
  {
    value: 'salzburg-muenchen',
    label: 'Salzburg → München',
    detail: 'Rückfahrt oder Anreise',
  },
  {
    value: 'flughafen',
    label: 'Flughafenabholung',
    detail: 'MUC, SZG oder Hauptbahnhof',
  },
  {
    value: 'geschaeft',
    label: 'Geschäftsreise',
    detail: 'Termine, Messe oder Hotel',
  },
  {
    value: 'privat',
    label: 'Private Reise',
    detail: 'Familie, Hochzeit oder Tagesausflug',
  },
] as const;

export default function JourneySelector() {
  const [selected, setSelected] = useState<(typeof options)[number]>(options[0]);

  return (
    <div className={styles.journeySelector}>
      <fieldset className={styles.journeyFieldset}>
        <legend className="sr-only">Reiseart für Ihre Anfrage auswählen</legend>
        <div className={styles.journeyOptions}>
          {options.map(option => (
            <label key={option.value} className={styles.journeyOption}>
              <input
                type="radio"
                name="salzburg-reise"
                value={option.value}
                checked={selected.value === option.value}
                onChange={() => setSelected(option)}
              />
              <span className={styles.optionMark} aria-hidden="true" />
              <span className={styles.optionText}>
                <strong>{option.label}</strong>
                <small>{option.detail}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.journeySummary} role="status" aria-live="polite">
        <p className={styles.summaryLabel}>Ihre Auswahl</p>
        <p className={styles.summaryValue}>{selected.label}</p>
        <p className={styles.summaryNote}>
          Bitte ergänzen Sie Abholort und Ziel im Formular. Den Service können Sie dort anpassen.
        </p>
        <a className={styles.summaryLink} href="#anfrage">
          Zum Anfrageformular
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M4 12h15m-6-6 6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
