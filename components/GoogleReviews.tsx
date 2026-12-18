import {formatReviewDate, googlePlaceUrl, googleReviewSummary, googleReviews, googleWriteReviewUrl} from '@/lib/reviews';

function Stars() {
  return (
    <span className="google-reviews-stars" role="img" aria-label="5 von 5 Sternen">
      {Array.from({length: 5}).map((_, index) => (
        <svg key={index} width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"
          />
        </svg>
      ))}
    </span>
  );
}

export default function GoogleReviews() {
  return (
    <section className="section google-reviews" data-section="google-reviews" aria-labelledby="google-reviews-title">
      <div className="google-reviews-head">
        <div>
          <p className="eyebrow">GOOGLE BEWERTUNGEN</p>
          <h2 id="google-reviews-title">
            Was Fahrgäste <em>über uns sagen</em>
          </h2>
        </div>
        <div className="google-reviews-summary">
          <strong>{googleReviewSummary.rating}</strong>
          <div>
            <Stars />
            <p>
              {googleReviewSummary.count} Bewertungen auf Google · Stand {googleReviewSummary.checked}
            </p>
          </div>
        </div>
      </div>

      <div className="google-reviews-grid">
        {googleReviews.slice(0, 3).map(review => (
          <article className="google-review" key={`${review.name}-${review.date}`}>
            <div className="google-review-top">
              <Stars />
              <span>Google</span>
            </div>
            <blockquote>„{review.text}“</blockquote>
            <footer>
              <strong>{review.name}</strong>
              <time dateTime={review.date}>{formatReviewDate(review.date)}</time>
            </footer>
          </article>
        ))}
      </div>

      <div className="google-reviews-actions">
        <a className="button" href={googlePlaceUrl} target="_blank" rel="noopener noreferrer">
          Alle Bewertungen auf Google ansehen
        </a>
        <a className="text-link" href={googleWriteReviewUrl} target="_blank" rel="noopener noreferrer">
          Bewertung auf Google schreiben
        </a>
        <p>Bewertungen aus dem Google-Unternehmensprofil von Munich Limo Service.</p>
      </div>
    </section>
  );
}
