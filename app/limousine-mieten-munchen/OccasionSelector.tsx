'use client';

import { useState } from 'react';
import type { Occasion } from './copy';
import styles from './limousine.module.css';

const icons = {
  case: 'M4 8h16v12H4zM9 8V5h6v3M4 12h16M10 12v3h4v-3',
  spark: 'M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm7 11 .9 2.6L22 17.5l-2.1.9L19 21l-.9-2.6-2.1-.9 2.1-.9L19 14Z',
  plane: 'M3 13l7 1 6 7 2-1-3-8 6-6c2-2 0-4-2-2l-6 6-8-3-1 2 7 6-1 7',
  pin: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
};

function OccasionIcon({ type }: { type: Occasion['icon'] }) {
  return (
    <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[type]} />
    </svg>
  );
}

export default function OccasionSelector({ occasions }: { occasions: Occasion[] }) {
  const [active, setActive] = useState(occasions[0].key);
  const current = occasions.find(occasion => occasion.key === active) ?? occasions[0];

  return <div className={styles.occasions}>
    <fieldset className={styles.occasionFieldset}>
      <legend className="sr-only">Anlass für Ihre Limousinenanfrage auswählen</legend>
      <div className={styles.occasionOptions}>
        {occasions.map(occasion => <label key={occasion.key} className={styles.occasionOption}>
          <input
            className="sr-only"
            type="radio"
            name="limousine-occasion"
            value={occasion.key}
            checked={active === occasion.key}
            onChange={() => setActive(occasion.key)}
          />
          <span className={styles.occasionOptionInner}>
            <span className={styles.occasionIcon}><OccasionIcon type={occasion.icon}/></span>
            <span className={styles.occasionLabel}>{occasion.label}</span>
            <span className={styles.occasionEyebrow}>{occasion.eyebrow}</span>
            <span className={styles.occasionVehicle}>{occasion.vehicle.replace(' oder vergleichbar', '')}</span>
          </span>
        </label>)}
      </div>
    </fieldset>

    <div className={styles.occasionResult} aria-live="polite">
      <div className={styles.resultCopy}>
        <p className={styles.resultEyebrow}>EMPFOHLENE KLASSE · {current.eyebrow}</p>
        <h3>{current.title}</h3>
        <p>{current.text}</p>
      </div>
      <dl className={styles.resultSpecs}>
        <div><dt>Fahrzeug</dt><dd>{current.vehicle}</dd></div>
        <div><dt>Hinweis</dt><dd>{current.note}</dd></div>
      </dl>
      <div className={styles.resultActions}>
        <a className="button" href={'?klasse=' + encodeURIComponent(current.bookingClass) + '#anfrage'}>
          {current.label} anfragen
        </a>
        <a className="text-link" href="#flotte">Fahrzeuge ansehen</a>
      </div>
      <p className={styles.resultNote}>Die Auswahl ist eine Empfehlung. Verfügbarkeit und passende Fahrzeugklasse bestätigen wir im Angebot.</p>
    </div>
  </div>;
}
