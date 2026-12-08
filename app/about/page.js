// @purpose How scores and the Certified Sahi badge work, and what in the catalogue is sample data.
import Link from 'next/link';
import { CERT } from '../../lib/scores.mjs';
import { Certificate, Icon } from '../../components/Marks';

export const metadata = { title: 'How scores work' };

export default function About() {
  return (
    <div className="prose about">
      <p className="kicker">How it works</p>
      <h1>Two words. Two meters.</h1>
      <p className="lede">Every review on SahiNahi is one word. <strong>Sahi</strong> (सही, right) means watch it. <strong>Nahi</strong> (नहीं, no) means skip it. A title&apos;s score is the share of its reviews that say Sahi.</p>

      <div className="about-meters">
        <div className="about-meter">
          <div className="about-icons"><Icon kind="critic" verdict="sahi" size={64} /><Icon kind="critic" verdict="nahi" size={64} /></div>
          <h2>Sahi-meter</h2>
          <p>Critics. A fresh marigold at 60% Sahi or more, a wilted one below that.</p>
        </div>
        <div className="about-meter">
          <div className="about-icons"><Icon kind="janta" verdict="sahi" size={64} /><Icon kind="janta" verdict="nahi" size={64} /></div>
          <h2>Janta-meter</h2>
          <p>Audiences, जनता. A full glass of cutting chai at 60% or more, a spilled one below.</p>
        </div>
      </div>

      <h2>One account, one vote</h2>
      <p>Each account gets one rating per title. Rating again replaces your earlier verdict, so nobody can stuff the count, and you can change your mind after a rewatch.</p>

      <h2>Certified Sahi</h2>
      <div className="about-cert">
        <Certificate />
        <ul>
          <li>At least {CERT.minCriticReviews} critic reviews</li>
          <li>Sahi-meter at {CERT.minCriticPct}% or higher</li>
          <li>At least {CERT.minAudienceRatings} audience ratings</li>
          <li>Janta-meter at {CERT.minAudiencePct}% or higher</li>
        </ul>
      </div>
      <p>The certificate is worked out on every page view. If audiences turn on a title, it loses the certificate.</p>

      <h2>What is real and what is sample data</h2>
      <p>Titles, release dates, directors, cast, languages and platforms for the 22 seeded titles were checked against each title&apos;s Wikipedia article. Native-script titles come from Wikidata. Posters come from Wikipedia and cast photos from Wikimedia Commons; see <Link href="/credits">image credits</Link>.</p>
      <p>The critic reviews are <strong>sample data</strong> from fictional outlets, and each title starts with a <strong>sample</strong> audience count, so a new deployment has scores to show. Ratings from signed-in users are real and are added on top the moment they are posted.</p>
      <p><Link href="/browse" className="cta-btn cta-lg">Start browsing</Link></p>
    </div>
  );
}
