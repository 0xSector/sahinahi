// @purpose Seed catalogue for SahiNahi: 22 real Indian films and OTT series (facts checked
// against each title's English Wikipedia infobox and lead, 2026-12-08), plus SAMPLE critic
// verdicts and SAMPLE audience counts so a fresh deploy shows working scores. The sample
// reviews come from fictional outlets and are labelled as demo data everywhere they appear.

export const TITLES = [
  {
    slug: '12th-fail', name: '12th Fail', kind: 'film', language: 'Hindi', alsoLanguages: [],
    genres: ['Biography', 'Drama'], releaseDate: '2023-10-27', runtimeMin: 146,
    director: 'Vidhu Vinod Chopra', cast: ['Vikrant Massey', 'Medha Shankr', 'Anant Joshi', 'Anshumaan Pushkar', 'Priyanshu Chatterjee'],
    logline: 'A boy from a Chambal village who failed his twelfth-grade exams sets out to crack the civil services.',
    critic: [9, 1], audience: [46, 4], trend: 52,
    quotes: [
      ['sahi', 'The Interval Desk', 'Earnest without going soft. Massey plays defeat and stubbornness in the same breath.'],
      ['sahi', 'Balcony Seat', 'An underdog story that remembers how expensive hope is for a poor family.'],
      ['nahi', 'Second Half', 'The last act leans hard on speeches the film had already earned quietly.'],
    ],
  },
  {
    slug: 'laapataa-ladies', name: 'Laapataa Ladies', kind: 'film', language: 'Hindi', alsoLanguages: [],
    genres: ['Comedy', 'Drama'], releaseDate: '2024-03-01', runtimeMin: 124,
    director: 'Kiran Rao', cast: ['Sparsh Shrivastava', 'Nitanshi Goel', 'Pratibha Ranta', 'Chhaya Kadam', 'Ravi Kishan'],
    logline: 'Two veiled brides get swapped on a crowded train, and one small town has to sort out the mess.',
    critic: [10, 1], audience: [41, 5], trend: 47,
    quotes: [
      ['sahi', 'Matinee Notes', 'Light on its feet and sharp underneath. Every side character gets a laugh and a point.'],
      ['sahi', 'Single Screen Review', 'Chhaya Kadam walks away with the film, and the film knows it.'],
      ['sahi', 'The Front Bench', 'A comedy of errors that turns into a quiet argument about who gets to choose.'],
    ],
  },
  {
    slug: 'stree-2', name: 'Stree 2', kind: 'film', language: 'Hindi', alsoLanguages: [],
    genres: ['Comedy', 'Horror'], releaseDate: '2024-08-15', runtimeMin: 143,
    director: 'Amar Kaushik', cast: ['Shraddha Kapoor', 'Rajkummar Rao', 'Pankaj Tripathi', 'Abhishek Banerjee', 'Aparshakti Khurana', 'Tamannaah Bhatia'],
    logline: 'Chanderi\'s old gang regroups when a headless terror starts carrying off the town\'s women.',
    critic: [7, 3], audience: [38, 10], trend: 61,
    quotes: [
      ['sahi', 'Late Show Ledger', 'The banter is the engine, and this cast can run it all night.'],
      ['nahi', 'The Interval Desk', 'More cameo than film by the end. The scares thin out as the universe-building thickens.'],
      ['sahi', 'Balcony Seat', 'Rajkummar Rao and Abhishek Banerjee keep the jokes landing even when the plot wobbles.'],
    ],
  },
  {
    slug: 'adipurush', name: 'Adipurush', kind: 'film', language: 'Hindi', alsoLanguages: ['Telugu'],
    genres: ['Mythology', 'Action'], releaseDate: '2023-06-16', runtimeMin: 179,
    director: 'Om Raut', cast: ['Prabhas', 'Saif Ali Khan', 'Kriti Sanon', 'Sunny Singh', 'Devdatta Nage'],
    logline: 'A retelling of the Ramayana built around a large visual-effects battle for Lanka.',
    critic: [1, 9], audience: [9, 31], trend: 18,
    quotes: [
      ['nahi', 'Second Half', 'An epic that everyone already knows, told with effects that never let you feel it.'],
      ['nahi', 'Hyderabad Frame', 'Three hours of grey spectacle. The dialogue breaks the spell every time it returns.'],
      ['sahi', 'OTT Weekly', 'The scale is real, and a few battle images will stay with younger viewers.'],
    ],
  },
  {
    slug: 'animal', name: 'Animal', kind: 'film', language: 'Hindi', alsoLanguages: [],
    genres: ['Action', 'Drama'], releaseDate: '2023-12-01', runtimeMin: 204,
    director: 'Sandeep Reddy Vanga', cast: ['Ranbir Kapoor', 'Anil Kapoor', 'Bobby Deol', 'Rashmika Mandanna', 'Tripti Dimri'],
    logline: 'A son\'s obsession with his distant industrialist father turns into a bloody war on the family\'s enemies.',
    critic: [4, 7], audience: [35, 15], trend: 38,
    quotes: [
      ['nahi', 'The Front Bench', 'Technically loud and morally muddled; the film mistakes cruelty for depth.'],
      ['sahi', 'Late Show Ledger', 'Ranbir Kapoor commits all the way. Whatever you make of it, you will not forget it.'],
      ['nahi', 'Matinee Notes', 'Three and a half hours, and the women are still written as furniture.'],
    ],
  },
  {
    slug: 'jailer', name: 'Jailer', kind: 'film', language: 'Tamil', alsoLanguages: [],
    genres: ['Action', 'Comedy'], releaseDate: '2023-08-10', runtimeMin: 165,
    director: 'Nelson Dilipkumar', cast: ['Rajinikanth', 'Ramya Krishnan', 'Vinayakan', 'Tamannaah Bhatia', 'Yogi Babu'],
    logline: 'A retired jailer living a quiet family life goes after the idol-smuggling gang that came for his son.',
    critic: [7, 3], audience: [40, 8], trend: 34,
    quotes: [
      ['sahi', 'Chennai Rushes', 'Built for the whistles. Rajinikanth\'s stillness does more than any punchline.'],
      ['sahi', 'Single Screen Review', 'Vinayakan makes a villain worth the hero\'s time.'],
      ['nahi', 'Second Half', 'The second half trades Nelson\'s deadpan for a checklist of cameos.'],
    ],
  },
  {
    slug: 'vikram', name: 'Vikram', kind: 'film', language: 'Tamil', alsoLanguages: [],
    genres: ['Action', 'Thriller'], releaseDate: '2022-06-03', runtimeMin: 174,
    director: 'Lokesh Kanagaraj', cast: ['Kamal Haasan', 'Vijay Sethupathi', 'Fahadh Faasil'],
    logline: 'A special agent hunts a masked gang killing off a drug syndicate\'s pursuers, and finds an old ghost behind it.',
    critic: [9, 2], audience: [44, 6], trend: 29,
    quotes: [
      ['sahi', 'Chennai Rushes', 'Three heavyweights, and Lokesh gives each one a room to own.'],
      ['sahi', 'The Interval Desk', 'The interval block alone is worth the ticket.'],
      ['nahi', 'OTT Weekly', 'Busy to the point of noise when it reaches the finale.'],
    ],
  },
  {
    slug: 'maharaja', name: 'Maharaja', kind: 'film', language: 'Tamil', alsoLanguages: [],
    genres: ['Thriller', 'Action'], releaseDate: '2024-06-14', runtimeMin: 140,
    director: 'Nithilan Saminathan', cast: ['Vijay Sethupathi', 'Anurag Kashyap', 'Sachana Namidass', 'Mamta Mohandas', 'Abhirami'],
    logline: 'A barber walks into a police station to report a stolen dustbin. The police soon realise it is not about the bin.',
    critic: [10, 1], audience: [43, 4], trend: 41,
    quotes: [
      ['sahi', 'Chennai Rushes', 'A puzzle box with a broken heart at the centre. The editing is the star.'],
      ['sahi', 'Matinee Notes', 'Vijay Sethupathi\'s fiftieth film plays like a career summary in one quiet face.'],
      ['sahi', 'The Front Bench', 'The reveal hits hard because the film never cheats to get there.'],
    ],
  },
  {
    slug: 'rrr', name: 'RRR', kind: 'film', language: 'Telugu', alsoLanguages: [],
    genres: ['Action', 'Drama', 'Period'], releaseDate: '2022-03-25', runtimeMin: 182,
    director: 'S. S. Rajamouli', cast: ['N. T. Rama Rao Jr.', 'Ram Charan', 'Ajay Devgn', 'Alia Bhatt', 'Shriya Saran', 'Samuthirakani'],
    logline: 'Two revolutionaries on opposite sides of the Raj become friends in 1920s Delhi, before they learn who the other is.',
    critic: [10, 1], audience: [47, 5], trend: 44,
    quotes: [
      ['sahi', 'Hyderabad Frame', 'Maximalism with a plan. Every set piece tops the last and still serves the friendship.'],
      ['sahi', 'Balcony Seat', 'Naatu Naatu is the dance number of the decade, and it is also a fight scene.'],
      ['sahi', 'The Interval Desk', 'The rare blockbuster where the bromance is the special effect.'],
    ],
  },
  {
    slug: 'kalki-2898-ad', name: 'Kalki 2898 AD', kind: 'film', language: 'Telugu', alsoLanguages: [],
    genres: ['Sci-Fi', 'Mythology'], releaseDate: '2024-06-27', runtimeMin: 181,
    director: 'Nag Ashwin', cast: ['Amitabh Bachchan', 'Kamal Haasan', 'Prabhas', 'Deepika Padukone', 'Shobana', 'Disha Patani'],
    logline: 'In a ruined future Kashi, a bounty hunter, an immortal warrior and a pregnant woman collide over a prophecy.',
    critic: [6, 4], audience: [30, 14], trend: 36,
    quotes: [
      ['sahi', 'Hyderabad Frame', 'A world with genuine texture. Bachchan as Ashwatthama is the reason to go.'],
      ['nahi', 'Second Half', 'Two films stitched together; the first half idles while the lore loads.'],
      ['sahi', 'Late Show Ledger', 'The final forty minutes deliver the mythology-meets-Mad-Max promise.'],
    ],
  },
  {
    slug: 'manjummel-boys', name: 'Manjummel Boys', kind: 'film', language: 'Malayalam', alsoLanguages: [],
    genres: ['Thriller', 'Survival'], releaseDate: '2024-02-22', runtimeMin: 135,
    director: 'Chidambaram', cast: ['Soubin Shahir', 'Sreenath Bhasi', 'Deepak Parambol', 'Balu Varghese', 'Ganapathi S. Poduval'],
    logline: 'A group of friends on a Kodaikanal trip has to pull one of their own out of a cave pit nobody has come back from.',
    critic: [10, 1], audience: [42, 4], trend: 39,
    quotes: [
      ['sahi', 'Reel Talk Kochi', 'The cave is terrifying and the friendship is the rope. Tight, physical, moving.'],
      ['sahi', 'Single Screen Review', 'Sound design that makes the theatre feel too small.'],
      ['sahi', 'The Front Bench', 'Soubin Shahir plays the friend who will not leave. You believe every second.'],
    ],
  },
  {
    slug: 'aavesham', name: 'Aavesham', kind: 'film', language: 'Malayalam', alsoLanguages: [],
    genres: ['Action', 'Comedy'], releaseDate: '2024-04-11', runtimeMin: 159,
    director: 'Jithu Madhavan', cast: ['Fahadh Faasil', 'Hipzster', 'Mithun Jai Sankar', 'Roshan Shanavas', 'Sajin Gopu'],
    logline: 'Three Bengaluru engineering students hire a local gangster to settle a ragging score, and cannot get rid of him.',
    critic: [8, 2], audience: [39, 8], trend: 33,
    quotes: [
      ['sahi', 'Reel Talk Kochi', 'Fahadh Faasil as Ranga is pure electricity in a white shirt.'],
      ['sahi', 'Bengaluru Box Office Notes', 'Loud, loving and very funny about how young men borrow their courage.'],
      ['nahi', 'Matinee Notes', 'Stretches its best joke well past the point it lands.'],
    ],
  },
  {
    slug: 'kantara', name: 'Kantara', kind: 'film', language: 'Kannada', alsoLanguages: [],
    genres: ['Mythology', 'Action', 'Drama'], releaseDate: '2022-09-30', runtimeMin: 148,
    director: 'Rishab Shetty', cast: ['Rishab Shetty', 'Sapthami Gowda', 'Kishore', 'Achyuth Kumar'],
    logline: 'A coastal Karnataka village, its forest god and a forest officer clash over land a king once gave away.',
    critic: [8, 2], audience: [45, 5], trend: 31,
    quotes: [
      ['sahi', 'Bengaluru Box Office Notes', 'The climax is a trance. Rishab Shetty directs and performs it like a man possessed.'],
      ['sahi', 'Balcony Seat', 'Rooted in a culture most films only decorate with.'],
      ['nahi', 'Second Half', 'The middle stretch meanders before the folklore finally takes over.'],
    ],
  },
  {
    slug: 'kgf-chapter-2', name: 'K.G.F: Chapter 2', kind: 'film', language: 'Kannada', alsoLanguages: [],
    genres: ['Action', 'Period'], releaseDate: '2022-04-14', runtimeMin: 168,
    director: 'Prashanth Neel', cast: ['Yash', 'Sanjay Dutt', 'Raveena Tandon', 'Srinidhi Shetty', 'Prakash Raj'],
    logline: 'Rocky rules the Kolar Gold Fields and now has a rival warlord and the Indian government to deal with.',
    critic: [6, 4], audience: [41, 9], trend: 27,
    quotes: [
      ['sahi', 'Bengaluru Box Office Notes', 'Mass cinema at full volume. Yash owns every slow-motion step.'],
      ['nahi', 'The Interval Desk', 'All trailer, no breath. The cutting never lets a scene finish.'],
      ['sahi', 'Late Show Ledger', 'Sanjay Dutt\'s Adheera gives the swagger something to push against.'],
    ],
  },
  {
    slug: 'aparajito', name: 'Aparajito', kind: 'film', language: 'Bengali', alsoLanguages: [],
    genres: ['Biography', 'Drama'], releaseDate: '2022-05-13', runtimeMin: 138,
    director: 'Anik Dutta', cast: ['Jeetu Kamal'],
    logline: 'A black-and-white tribute that follows a young filmmaker making his first film against every practical odd.',
    critic: [7, 2], audience: [18, 4], trend: 14,
    quotes: [
      ['sahi', 'Kolkata Cine Diary', 'A love letter that knows its source by heart. Jeetu Kamal\'s transformation is uncanny.'],
      ['sahi', 'Single Screen Review', 'The monochrome frames feel lived in, not borrowed.'],
      ['nahi', 'OTT Weekly', 'Reverent to a fault; it rarely risks anything of its own.'],
    ],
  },
  {
    slug: 'baipan-bhari-deva', name: 'Baipan Bhari Deva', kind: 'film', language: 'Marathi', alsoLanguages: [],
    genres: ['Drama', 'Comedy'], releaseDate: '2023-06-30', runtimeMin: 137,
    director: 'Kedar Shinde', cast: ['Rohini Hattangadi', 'Vandana Gupte', 'Sukanya Kulkarni', 'Suchitra Bandekar', 'Deepa Parab', 'Shilpa Navalkar'],
    logline: 'Six estranged sisters in their middle years reunite to enter a mangalagaur dance competition.',
    critic: [6, 3], audience: [28, 5], trend: 16,
    quotes: [
      ['sahi', 'Pune Picture House', 'Six seasoned actors who clearly enjoy one another. The audience joins in.'],
      ['nahi', 'Matinee Notes', 'Big heart, broad strokes. The drama is resolved by song more than story.'],
      ['sahi', 'The Front Bench', 'A rare mainstream film about women over fifty that lets them be loud.'],
    ],
  },
  {
    slug: 'panchayat', name: 'Panchayat', kind: 'series', language: 'Hindi', alsoLanguages: [],
    genres: ['Comedy', 'Drama'], releaseDate: '2020-04-03', seasons: 5, platform: 'Prime Video',
    director: 'Deepak Kumar Mishra', cast: ['Jitendra Kumar', 'Raghubir Yadav', 'Neena Gupta', 'Faisal Malik', 'Chandan Roy', 'Sanvikaa'],
    logline: 'An engineering graduate takes the only job he can get, secretary of a village panchayat in Phulera.',
    critic: [9, 1], audience: [48, 3], trend: 49,
    quotes: [
      ['sahi', 'OTT Weekly', 'Gentle, specific and very funny. Phulera feels like a place you have visited.'],
      ['sahi', 'The Interval Desk', 'Raghubir Yadav and Neena Gupta could carry a season on glances alone.'],
      ['nahi', 'Second Half', 'Later seasons trade the small-joke charm for village politics on repeat.'],
    ],
  },
  {
    slug: 'scam-1992', name: 'Scam 1992: The Harshad Mehta Story', kind: 'series', language: 'Hindi', alsoLanguages: [],
    genres: ['Biography', 'Thriller'], releaseDate: '2020-10-09', seasons: 1, platform: 'SonyLIV',
    director: 'Hansal Mehta', cast: ['Pratik Gandhi', 'Shreya Dhanwanthary', 'Hemant Kher', 'Satish Kaushik'],
    logline: 'The rise and fall of the Bombay stockbroker who rode, and then broke, the 1992 market.',
    critic: [10, 0], audience: [50, 2], trend: 35,
    quotes: [
      ['sahi', 'OTT Weekly', 'Pratik Gandhi makes ambition look like a superpower and a disease at once.'],
      ['sahi', 'Matinee Notes', 'Makes ready-forward deals and bank receipts as gripping as a heist.'],
      ['sahi', 'The Front Bench', 'The theme music alone has earned a permanent place on Indian phones.'],
    ],
  },
  {
    slug: 'the-family-man', name: 'The Family Man', kind: 'series', language: 'Hindi', alsoLanguages: [],
    genres: ['Thriller', 'Action'], releaseDate: '2019-09-20', seasons: 3, platform: 'Prime Video',
    director: 'Raj & DK', cast: ['Manoj Bajpayee', 'Priyamani', 'Sharib Hashmi', 'Ashlesha Thakur', 'Vedant Sinha'],
    logline: 'A middle-class father hides a second life as an intelligence officer from the family he keeps letting down.',
    critic: [9, 1], audience: [44, 6], trend: 42,
    quotes: [
      ['sahi', 'OTT Weekly', 'The spy plot is good; the parent-teacher meetings are better.'],
      ['sahi', 'Late Show Ledger', 'Manoj Bajpayee plays exhaustion like a weapon.'],
      ['nahi', 'Second Half', 'Each season widens the map and loses a little of the kitchen-table bite.'],
    ],
  },
  {
    slug: 'kerala-crime-files', name: 'Kerala Crime Files', kind: 'series', language: 'Malayalam', alsoLanguages: [],
    genres: ['Crime', 'Drama'], releaseDate: '2023-06-23', seasons: 2, platform: 'JioHotstar',
    director: 'Ahammed Khabeer', cast: ['Aju Varghese', 'Lal'],
    logline: 'Police in Kochi chase a killer whose only trace is a false address left at a lodge.',
    critic: [6, 3], audience: [20, 8], trend: 19,
    quotes: [
      ['sahi', 'Reel Talk Kochi', 'Procedural in the best sense: the legwork is the drama.'],
      ['nahi', 'OTT Weekly', 'Short episodes, thin suspects. The ending arrives before the tension does.'],
      ['sahi', 'Single Screen Review', 'Aju Varghese, cast against type, anchors it with real weariness.'],
    ],
  },
  {
    slug: 'suzhal-the-vortex', name: 'Suzhal: The Vortex', kind: 'series', language: 'Tamil', alsoLanguages: [],
    genres: ['Crime', 'Thriller'], releaseDate: '2022-06-17', seasons: 2, platform: 'Prime Video',
    director: 'Bramma G', cast: ['Kathir', 'Aishwarya Rajesh'],
    logline: 'A factory fire and a missing girl pull a small town apart during its biggest annual festival.',
    critic: [7, 2], audience: [26, 7], trend: 22,
    quotes: [
      ['sahi', 'Chennai Rushes', 'The festival backdrop turns every reveal into a procession.'],
      ['sahi', 'OTT Weekly', 'Aishwarya Rajesh gives the mystery its moral weight.'],
      ['nahi', 'The Interval Desk', 'Eight episodes for a story that wanted six.'],
    ],
  },
  {
    slug: 'heeramandi', name: 'Heeramandi: The Diamond Bazaar', kind: 'series', language: 'Hindi', alsoLanguages: [],
    genres: ['Period', 'Drama'], releaseDate: '2024-05-01', seasons: 1, platform: 'Netflix',
    director: 'Sanjay Leela Bhansali', cast: ['Manisha Koirala', 'Sonakshi Sinha', 'Aditi Rao Hydari', 'Richa Chadha', 'Sanjeeda Sheikh', 'Sharmin Segal'],
    logline: 'Courtesans in pre-independence Lahore fight one another for power, then join the fight against the Raj.',
    critic: [4, 6], audience: [22, 20], trend: 25,
    quotes: [
      ['sahi', 'Late Show Ledger', 'Every frame is a painting. Manisha Koirala rules it.'],
      ['nahi', 'The Front Bench', 'Gorgeous and inert; the sets get more interiority than the women.'],
      ['nahi', 'Matinee Notes', 'The freedom-struggle turn arrives late and plays like another costume change.'],
    ],
  },
];

// Fictional outlets used only for sample verdicts beyond the hand-written quotes above.
export const SAMPLE_OUTLETS = [
  'The Interval Desk', 'Matinee Notes', 'Balcony Seat', 'Single Screen Review', 'The Front Bench',
  'Late Show Ledger', 'Second Half', 'OTT Weekly', 'Reel Talk Kochi', 'Hyderabad Frame',
  'Chennai Rushes', 'Kolkata Cine Diary', 'Pune Picture House', 'Bengaluru Box Office Notes',
];

const SAHI_LINES = [
  'Earns its running time and then some.',
  'Confident filmmaking with a pulse.',
  'The performances carry it home.',
  'Crafted with real care for its world.',
  'A crowd-pleaser that does not talk down to the crowd.',
  'Sharp choices, rich detail, no wasted scenes.',
  'Knows exactly what it wants to be, and gets there.',
  'The kind of craft that rewards a second watch.',
  'Funny, tense or moving when it needs to be; sometimes all three.',
  'Worth clearing an evening for.',
];
const NAHI_LINES = [
  'Big moments, little feeling.',
  'Overlong and underwritten.',
  'Style wins, story loses.',
  'Loud where it should be sure.',
  'The good scenes cannot rescue the stretch between them.',
  'A strong premise, spent too early.',
  'Plays it safe at every turn that mattered.',
  'The craft is there; the conviction is not.',
  'Tries to be everything and lands as nothing in particular.',
  'You can feel the runtime in every scene.',
];

// Expand each title's [sahi, nahi] critic tally into rows: the hand-written quotes first,
// then deterministic sample lines from distinct fictional outlets until the tally is met.
export function criticRows(t) {
  const [wantSahi, wantNahi] = t.critic;
  const rows = [];
  const used = new Set();
  let s = 0, n = 0;
  for (const [verdict, outlet, quote] of t.quotes) {
    if (verdict === 'sahi' && s >= wantSahi) continue;
    if (verdict === 'nahi' && n >= wantNahi) continue;
    rows.push({ outlet, verdict, quote });
    used.add(outlet);
    verdict === 'sahi' ? s++ : n++;
  }
  let seed = [...t.slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const next = () => (seed = (seed * 1103515245 + 12345) >>> 0);
  const outlets = SAMPLE_OUTLETS.filter((o) => !used.has(o));
  const shuffled = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = next() % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pool = { sahi: shuffled(SAHI_LINES), nahi: shuffled(NAHI_LINES) };
  while (s < wantSahi || n < wantNahi) {
    const verdict = s < wantSahi && (n >= wantNahi || next() % (wantSahi + wantNahi) < wantSahi) ? 'sahi' : 'nahi';
    const outlet = outlets.splice(next() % outlets.length, 1)[0];
    rows.push({ outlet, verdict, quote: pool[verdict].shift() });
    verdict === 'sahi' ? s++ : n++;
  }
  return rows;
}
