import type {ReactNode} from 'react';
import BookingEmbed from './BookingEmbed';

type Props = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead: string;
  tone?: 'light' | 'sage' | 'paper' | 'forest';
};

export default function BookingQuick({id, eyebrow = 'ONLINE BUCHUNG', title, lead, tone = 'light'}: Props) {
  return (
    <section
      className={`section booking-quick booking-quick-${tone}`}
      data-section="online-booking"
      aria-labelledby={id}
    >
      <div className="booking-quick-head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={id}>{title}</h2>
        </div>
        <div className="booking-quick-aside">
          <p>{lead}</p>
          <p className="booking-quick-help">
            Lieber persönlich? <a href="/kontakt/#anfrage">Fahrt anfragen</a> oder{' '}
            <a href="/book-online/">alle Buchungsschritte ansehen</a>.
          </p>
        </div>
      </div>
      <BookingEmbed compact/>
    </section>
  );
}
