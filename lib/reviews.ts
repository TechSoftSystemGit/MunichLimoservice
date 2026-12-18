export const googlePlaceId = 'ChIJBePyaD1znkcR4upqlRtUG0Y';
export const googlePlaceUrl = `https://www.google.com/maps/place/?q=place_id:${googlePlaceId}`;
export const googleWriteReviewUrl = `https://search.google.com/local/writereview?placeid=${googlePlaceId}`;
export const googleDirectionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Carl-Zeiss-Ring%2015a%2C%2085737%20Ismaning%2C%20Deutschland&destination_place_id=' +
  googlePlaceId;

/**
 * Reviews already published by Munich Limo Service through Trustindex on the
 * production website. They come from the verified Google Business Profile
 * (place ID above). Update this snapshot only from an authorised Google or
 * Trustindex source; do not add invented reviews or ratings.
 */
export const googleReviewSummary = {
  rating: '5,0',
  count: 12,
  checked: '4. November 2026',
};

export const googleReviews = [
  {
    name: 'Harald Ostler',
    date: '2025-07-30',
    text: 'Top Service vielen Dank',
  },
  {
    name: 'Joyce Mcswan',
    date: '2025-06-07',
    text: 'Reliable service and great at communicating. Easy to book and use. Thanks! I would highly recommend!',
  },
  {
    name: 'Maryam Akram',
    date: '2025-02-27',
    text: 'We booked a private transfer from Munich to a ski resort in Garmisch-Partenkirchen, and it was the best travel decision! The chauffeur was friendly and helped with our luggage and ski gear.',
  },
  {
    name: 'Khizar Ali',
    date: '2024-11-21',
    text: 'I take a ride with Munich Limo Service. Excellent service! They provided a smooth and luxurious ride experience. The chauffeur was punctual, professional, and friendly. The vehicle was spotless and very comfortable. Booking was simple, and communication was seamless. Highly recommend for anyone looking for reliable, high-quality transportation in Munich. I will use them again!',
  },
];

export function formatReviewDate(value: string) {
  const date = new Date(`${value}T12:00:00Z`);
  return new Intl.DateTimeFormat('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
