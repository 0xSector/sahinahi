// @purpose How scores and the Certified Sahi badge work, and what in the catalogue is sample data.
import Link from 'next/link';
import { CERT } from '../../lib/scores.mjs';
import { CertifiedStamp, Marigold, Wilted } from '../../components/Marks';

export const metadata = { title: 'How scores work' };

export default function About() {
  return (
    <div className="about prose">
      <h1>How scores work</h1>
      <p className="lede">Every review on SahiNahi is one of two words. <strong>Sahi</strong> (सही, right) means the reviewer recommends it. <strong>Nahi</strong> (नहीं, no) means they do not. A title&apos;s score is the percentage of its reviews that say Sahi.</p>

      <div className="about-marks">
        <div><Marigold size={48} /><p><strong>60% Sahi or more</strong> shows the fresh marigold.</p></div>
        <div><Wilted size={48} /><p><strong>Under 60%</strong> shows the wilted one.</p></div>
      </div>

      <h2>Two scores, kept apart</h2>
      <p><strong>Critic Sahi%</strong> counts reviews from critics. <strong>Audience Sahi%</strong> counts ratings from people with a SahiNahi account. Each account gets one rating per title; rating again replaces your earlier verdict, so nobody can stuff the count.</p>

      <h2>Certified Sahi</h2>
      <div className="about-cert">
        <CertifiedStamp />
        <ul>
          <li>At least {CERT.minCriticReviews} critic reviews</li>
          <li>Critic Sahi% of {CERT.minCriticPct} or higher</li>
          <li>At least {CERT.minAudienceRatings} audience ratings</li>
          <li>Audience Sahi% of {CERT.minAudiencePct} or higher</li>
        </ul>
      </div>
      <p>The badge is computed on every page view. If audiences turn on a title, it loses the badge.</p>

      <h2>What is real and what is sample data</h2>
      <p>Titles, release dates, directors, cast, languages and platforms for the 22 seeded titles were checked against each title&apos;s Wikipedia article. Poster art is drawn in code for this site; no studio artwork is used.</p>
      <p>The critic reviews are <strong>sample data</strong> from fictional outlets, and each title starts with a <strong>sample</strong> audience count, so a new deployment has scores to show. Ratings from signed-in users are real and are added on top of those counts the moment they are posted.</p>
      <p><Link href="/browse" className="btn">Browse titles</Link></p>
    </div>
  );
}
