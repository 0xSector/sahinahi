// @purpose Score rules for SahiNahi, kept pure so tests and pages share one definition:
// Sahi% = Sahi reviews / all reviews, rounded; Certified Sahi needs enough critic reviews,
// a high critic Sahi% and a solid audience Sahi%.

export const CERT = { minCriticReviews: 8, minCriticPct: 75, minAudiencePct: 70, minAudienceRatings: 20 };

export function sahiPct(sahi, total) {
  if (!total) return null;
  return Math.round((100 * sahi) / total);
}

export function isCertified({ criticSahi, criticTotal, audSahi, audTotal }) {
  const c = sahiPct(criticSahi, criticTotal);
  const a = sahiPct(audSahi, audTotal);
  return (
    criticTotal >= CERT.minCriticReviews && c !== null && c >= CERT.minCriticPct &&
    audTotal >= CERT.minAudienceRatings && a !== null && a >= CERT.minAudiencePct
  );
}

export function verdictOf(pct) {
  if (pct === null || pct === undefined) return null;
  return pct >= 60 ? 'sahi' : 'nahi';
}
