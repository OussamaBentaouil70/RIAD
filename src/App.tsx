import { useState, useEffect } from 'react';
import ReservationForm from './components/ReservationForm';
import ExperienceModal, { type Experience } from './components/ExperienceModal';
import { waLink } from './lib/whatsapp';

import desertProposalImg from '../assets/Marrakech Proposals/Beyond Celebrations/Proposal subpage/Copy of Desert Proposal.webp';
import rooftopProposalImg from '../assets/Marrakech Proposals/Beyond Celebrations/Proposal subpage/Copy of Rooftop proposal.webp';
import poolsideProposalImg from '../assets/Marrakech Proposals/Beyond Celebrations/Proposal subpage/Copy of Poolside Proposal.webp';
import hotAirBalloonProposalImg from '../assets/Marrakech Proposals/Beyond Celebrations/Proposal subpage/Copy of Hot air balloon Proposal.webp';
import beachProposalImg from '../assets/Marrakech Proposals/Beyond Celebrations/Proposal subpage/Copy of Beach Proposal.webp';
import customProposalImg from '../assets/Marrakech Proposals/Beyond Celebrations/Proposal subpage/Copy of Custom proposal.webp';
import aboutMeImg from '../assets/Marrakech Proposals/Who We Are/About me.webp';
import elopementImg from '../assets/Marrakech Proposals/Featured Work/Intimate Elopements.webp';
import destinationWeddingImg from '../assets/Marrakech Proposals/Featured Work/Destination Weddings.webp';

const START_MESSAGE = "Hi Erica! I'd love to start planning a proposal in Marrakech.";
const WRAP = 'max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14';

/* ─── Cloth parts ─── */
function Seam({ weave = false, alt = false }: { weave?: boolean; alt?: boolean }) {
  return (
    <div aria-hidden="true">
      <div className={`band ${alt ? 'band--alt' : ''} ${weave ? 'weave-in' : ''}`} />
      <div className={`sequins ${weave ? 'weave-in weave-in--late' : ''}`} />
    </div>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <span className="caption">
      <span className="caption__dot" aria-hidden="true" />
      {children}
    </span>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.862 11.862 0 005.682 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function WhatsAppLink({ message, children }: { message?: string; children: React.ReactNode }) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener" className="link-thread inline-flex items-center gap-2 text-[15px]">
      <WhatsAppIcon className="w-[18px] h-[18px] text-plum" />
      {children}
    </a>
  );
}

/* ─── HEADER ─── */
const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Proposals', href: '#proposals' },
  { label: 'Our Commitment', href: '#commitment' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Beyond Proposals', href: '#beyond' },
  { label: 'FAQ', href: '#faq' },
];

function Header({ onMobileOpen }: { onMobileOpen: () => void }) {
  return (
    <header className="sticky top-0 z-40 wool shadow-[0_8px_20px_-16px_rgba(106,33,57,0.5)]">
      <div className="band band--thin" aria-hidden="true" />
      <div className={`${WRAP} h-[68px] md:h-[76px] flex items-center justify-between gap-6`}>
        <a href="#hero" className="flex flex-col leading-none">
          <span className="caps text-[15px] md:text-[17px] text-berry">Marrakech Proposal</span>
          <span className="hidden sm:block text-[12px] text-muted mt-1.5">Luxury proposal planning in Marrakech</span>
        </a>
        <nav className="hidden xl:flex items-center gap-7 text-[14.5px]" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <a key={item.label} href={item.href} className="text-berry hover:underline decoration-band decoration-2">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={waLink(START_MESSAGE)} target="_blank" rel="noopener" className="btn-primary !py-2.5 !px-5 !text-[14px]">
            <WhatsAppIcon className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp Erica</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
          <button onClick={onMobileOpen} className="xl:hidden w-11 h-11 flex flex-col items-center justify-center gap-[6px] rounded-full hover:bg-white/40" aria-label="Open menu">
            <span className="block w-6 h-[2px] bg-berry rounded" />
            <span className="block w-6 h-[2px] bg-berry rounded" />
            <span className="block w-6 h-[2px] bg-berry rounded" />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ─── MOBILE MENU ─── */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className={`fixed inset-0 z-[60] transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} aria-hidden={!open}>
      <div className="absolute inset-0 bg-berry/40" onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-full max-w-[400px] wool-light shadow-[0_18px_40px_-18px_rgba(106,33,57,0.35)] transition-transform duration-500 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <Seam />
          <div className="px-7 py-5 flex items-center justify-between">
            <span className="caps text-[16px] text-berry">Marrakech Proposal</span>
            <button onClick={onClose} className="w-11 h-11 flex items-center justify-center rounded-full text-berry hover:bg-white/60" aria-label="Close menu">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 px-7 py-6 space-y-5" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <a key={item.label} href={item.href} onClick={onClose} tabIndex={open ? 0 : -1} className="block display text-[30px] text-berry hover:text-madder">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="px-7 py-8">
            <a href={waLink(START_MESSAGE)} target="_blank" rel="noopener" tabIndex={open ? 0 : -1} className="btn-primary w-full">
              <WhatsAppIcon className="w-5 h-5" />
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 1. HERO: the cloth is woven in, the photo hangs, the form waits beside it ─── */
function HeroSection() {
  return (
    <section id="hero" className="wool">
      <Seam weave />
      <div className={`${WRAP} pt-10 md:pt-14 pb-20 md:pb-24 grid gap-12 lg:gap-14 lg:grid-cols-[minmax(0,1fr)_420px] items-start`}>
        <div>
          <h1 className="display text-berry text-[40px] sm:text-[52px] lg:text-[60px] max-w-[760px]">
            Every love story deserves an unforgettable setting
          </h1>
          <p className="mt-6 text-[17px] md:text-[18px] text-muted measure">
            From planning to the perfect click, we take care of every detail to make your proposal unforgettable — personalized photography, video, and decor in one of the most breathtaking cities in the world.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <WhatsAppLink message={START_MESSAGE}>Or message Erica on WhatsApp</WhatsAppLink>
            <a href="#proposals" className="link-thread text-[15px]">See Featured Work</a>
          </div>

          <figure className="panel panel--hung hang-in mt-10 mb-8">
            <img
              src={desertProposalImg}
              alt="Romantic proposal setup at sunset in the Agafay Desert near Marrakech, styled by Erica"
              className="block w-full aspect-[16/10] lg:aspect-[16/9] object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className="absolute left-4 top-4">
              <Caption>Agafay Desert · at sunset</Caption>
            </figcaption>
          </figure>
        </div>

        <div className="panel panel-top p-6 sm:p-8 lg:sticky lg:top-[104px]">
          <h2 className="display text-[28px] text-berry">Request a Reservation</h2>
          <p className="text-[14.5px] text-muted mt-1 mb-6">Tell us your idea and how to reach you.</p>
          <ReservationForm />
        </div>
      </div>
    </section>
  );
}

/* ─── 2. MEET ERICA ─── */
function AboutSection() {
  return (
    <section id="about" className="wool-light">
      <Seam alt />
      <div className={`${WRAP} py-20 md:py-28 grid gap-14 lg:grid-cols-12 items-center`}>
        <figure className="lg:col-span-5 panel panel--hung mb-6">
          <img src={aboutMeImg} alt="Erica, luxury proposal planner in Marrakech" className="block w-full aspect-[4/5] object-cover" loading="lazy" />
        </figure>
        <div className="lg:col-span-7 lg:pl-8">
          <h2 className="display text-[40px] md:text-[52px] text-berry">Meet Erica</h2>
          <div className="mt-7 space-y-5 text-[17px] leading-relaxed text-berry/90 measure">
            <p>I&rsquo;m Erica, a luxury proposal &amp; wedding planner based in Marrakech, passionate about creating elegant and unforgettable experiences inspired by the beauty of Morocco.</p>
            <p>With over 10 years of experience in luxury events, I specialize in romantic proposals, elopements, and intimate celebrations thoughtfully designed around each couple&rsquo;s vision. From the Agafay Desert to private riads and rooftops, every detail is carefully curated to create authentic, emotional, and timeless moments.</p>
            <p>Together with my team, we combine creativity, organization, and attention to detail to transform your special occasion into a truly memorable experience.</p>
          </div>
          <div className="mt-8">
            <WhatsAppLink message="Hi Erica! I'd love to talk about planning our proposal.">Say hello on WhatsApp</WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── 3. SIGNATURE PROPOSALS: six panels hung on one line ─── */
type Proposal = Experience & { short: string; aspect: string };

const PROPOSALS: Proposal[] = [
  {
    title: 'Desert Proposal',
    img: desertProposalImg,
    short: 'Candlelight and breathtaking sunset views in the Agafay Desert.',
    aspect: 'aspect-[3/2]',
    desc: 'A romantic luxury proposal experience in the Agafay Desert, surrounded by breathtaking landscapes and sunset views.',
    longDesc: 'A magical sunset experience in the Agafay Desert — candlelight, breathtaking landscapes, and a romantic atmosphere designed for an unforgettable "Yes".',
    highlights: ['Luxury desert setup + styling', 'Candles, flowers + ambient lighting', 'Coordination + surprise planning'],
  },
  {
    title: 'Rooftop Proposal',
    img: rooftopProposalImg,
    short: 'Panoramic views above the vibrant city of Marrakech.',
    aspect: 'aspect-[3/2]',
    desc: 'Celebrate your proposal above the vibrant city of Marrakech with panoramic views and a romantic atmosphere.',
    longDesc: 'An intimate proposal above the rooftops of Marrakech with panoramic views, refined décor, and a romantic atmosphere under the stars.',
    highlights: ['Private rooftop venue selection', 'Floral styling + candlelit ambiance', 'Full setup + discreet coordination'],
  },
  {
    title: 'Poolside Proposal',
    img: poolsideProposalImg,
    short: 'Soft lighting and floral styling by a private pool.',
    aspect: 'aspect-[4/5]',
    desc: 'A sophisticated poolside marriage proposal designed in a luxury villa or riad in Marrakech.',
    longDesc: 'An elegant poolside proposal in a luxury villa or riad combining soft lighting, romantic décor, and timeless sophistication.',
    highlights: ['Luxury villa/riad sourcing', 'Poolside styling + floral décor', 'Planning + on-site coordination'],
  },
  {
    title: 'Hot Air Balloon Proposal',
    img: hotAirBalloonProposalImg,
    short: 'A sunrise engagement above breathtaking landscapes.',
    aspect: 'aspect-[4/3]',
    desc: 'A once-in-a-lifetime engagement experience above the breathtaking landscapes of Marrakech at sunrise.',
    longDesc: 'A once-in-a-lifetime sunrise proposal experience above the breathtaking landscapes of Marrakech and the Atlas Mountains.',
    highlights: ['Balloon experience coordination', 'Romantic setup + celebration details', 'Transportation + surprise assistance'],
  },
  {
    title: 'Beach Proposal',
    img: beachProposalImg,
    short: 'Sunset views by the ocean in Agadir or Essaouira.',
    aspect: 'aspect-[4/5]',
    desc: 'A dreamy beach proposal with elegant décor, candles, flowers, and sunset views by the ocean.',
    longDesc: 'A dreamy seaside proposal with sunset views, elegant styling, candles, and a romantic atmosphere by the ocean.',
    highlights: ['Beach setup + romantic décor', 'Sunset ambiance + floral styling', 'Full planning + coordination'],
  },
  {
    title: 'Custom Proposal',
    img: customProposalImg,
    short: 'Designed entirely around your story.',
    aspect: 'aspect-[4/5]',
    desc: 'A fully personalized marriage proposal experience tailored to your vision, story, and style.',
    longDesc: 'A fully personalized proposal experience tailored to your story, vision, and dream setting anywhere in Marrakech.',
    highlights: ['Bespoke concept creation', 'Venue sourcing + creative direction', 'Complete planning + logistics'],
  },
];

function ProposalPanel({ p, onOpen }: { p: Proposal; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="group panel panel--hung w-full text-left mb-12"
      aria-label={`${p.title}: see details`}
    >
      <div className={`relative overflow-hidden ${p.aspect}`}>
        <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" loading="lazy" />
      </div>
      <div className="px-5 pt-4 pb-5">
        <h3 className="display text-[24px] text-berry group-hover:underline decoration-band decoration-2 underline-offset-4">{p.title}</h3>
        <p className="mt-1.5 text-[15px] text-muted">{p.short}</p>
      </div>
    </button>
  );
}

function ProposalsSection({ onReserve }: { onReserve: (title: string) => void }) {
  const [selected, setSelected] = useState<Experience | null>(null);
  const columns = [
    [PROPOSALS[0], PROPOSALS[4]],
    [PROPOSALS[2], PROPOSALS[1]],
    [PROPOSALS[3], PROPOSALS[5]],
  ];

  return (
    <section id="proposals" className="wool">
      <Seam />
      <div className={`${WRAP} py-20 md:py-28`}>
        <div className="grid gap-6 lg:grid-cols-12 items-end mb-14">
          <h2 className="lg:col-span-6 display text-[40px] md:text-[56px] text-berry">Signature proposals in Marrakech</h2>
          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-[17px] text-muted measure">
              Desert sunsets, rooftops, poolside settings, hot air balloons, beaches, and fully custom concepts — each proposal experience thoughtfully designed to create an unforgettable moment in Marrakech.
            </p>
            <p className="mt-3 text-[15px] text-berry font-medium">Click any moment to see it up close.</p>
          </div>
        </div>

        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {columns.map((col, ci) => (
            <div key={ci} className={ci === 1 ? 'lg:pt-16' : ci === 2 ? 'lg:pt-6' : ''}>
              {col.map((p) => <ProposalPanel key={p.title} p={p} onOpen={() => setSelected(p)} />)}
            </div>
          ))}
        </div>
      </div>

      <ExperienceModal
        item={selected}
        onClose={() => setSelected(null)}
        onReserve={(title) => {
          setSelected(null);
          onReserve(title);
        }}
      />
    </section>
  );
}

/* ─── 4. OUR COMMITMENT ─── */
function CommitmentSection() {
  const items = [
    { title: 'Tailored Romantic Design', desc: 'Every proposal is created around your love story, personality, style, and the emotion you want to create.' },
    { title: 'Iconic Marrakech Locations', desc: 'From Agafay Desert sunsets to private riads, rooftops, gardens, and luxury venues, we select the perfect setting for your moment.' },
    { title: 'Discreet Planning', desc: 'We handle the setup, timing, logistics, suppliers, and surprise details so everything feels effortless and natural.' },
    { title: 'Emotion with Elegance', desc: 'Romantic, refined, and unforgettable experiences designed with Moroccan beauty, warmth, and soul.' },
  ];

  return (
    <section id="commitment" className="wool-light">
      <Seam alt />
      <div className={`${WRAP} py-20 md:py-28 grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <h2 className="display text-[40px] md:text-[56px] text-berry lg:sticky lg:top-[120px]">The Marrakech Proposal Promise</h2>
        </div>
        <ul className="lg:col-span-7 divide-y divide-band/30 border-y border-band/30">
          {items.map((a) => (
            <li key={a.title} className="py-8 grid grid-cols-[36px_1fr] gap-5">
              <span className="mt-3 w-9 band band--thin" aria-hidden="true" />
              <div>
                <h3 className="display text-[26px] text-berry">{a.title}</h3>
                <p className="mt-2 text-[16.5px] text-muted measure">{a.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── 5. HOW IT WORKS: four steps along one woven warp ─── */
function HowItWorksSection() {
  const steps = [
    { title: 'The Consultation', desc: 'We learn about your relationship and your proposal goals, and create a tailored proposal plan with all the special elements you will love.' },
    { title: 'The Design', desc: 'Our team gets to work planning your proposal. We send you a detailed itinerary with everything you need to know, along with helpful hints on how to ask the most important question.' },
    { title: 'Secure', desc: 'Your date is confirmed once a 50% non-refundable deposit is received. We do not hold dates without a deposit — the scope, timeline, and payment schedule are confirmed in writing.' },
    { title: 'The Proposal', desc: "On the day, we'll be busy working with the venue and every supplier to create a magical setup your partner will love. You arrive, propose, and spend the evening celebrating." },
  ];

  return (
    <section id="how-it-works" className="wool">
      <Seam />
      <div className={`${WRAP} py-20 md:py-28`}>
        <h2 className="display text-[40px] md:text-[56px] text-berry max-w-[820px]">Unforgettable Proposal Experiences in Marrakech</h2>
        <ol className="mt-14 relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span className="hidden lg:block absolute left-0 right-0 top-[22px] band band--thin" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="relative z-10 flex w-11 h-11 items-center justify-center rounded-full bg-card display text-[20px] text-berry shadow-[0_6px_14px_-6px_rgba(106,33,57,0.45)] ring-2 ring-sequin">
                {i + 1}
              </span>
              <h3 className="display text-[25px] text-berry mt-5">{s.title}</h3>
              <p className="mt-2 text-[16px] text-muted">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─── 6. BEYOND THE YES ─── */
function BeyondSection() {
  const items = [
    { title: 'Intimate Elopements', img: elopementImg },
    { title: 'Destination Weddings', img: destinationWeddingImg },
  ];
  return (
    <section id="beyond" className="wool-light">
      <Seam alt />
      <div className={`${WRAP} py-20 md:py-28`}>
        <div className="grid gap-6 lg:grid-cols-12 items-end mb-12">
          <h2 className="lg:col-span-6 display text-[40px] md:text-[56px] text-berry">Romantic Experiences Beyond the &ldquo;Yes&rdquo;</h2>
          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-[17px] text-muted measure">Beyond marriage proposals, we design intimate elopements, destination weddings, and other romantic celebrations throughout Marrakech and Morocco.</p>
            <div className="mt-4">
              <WhatsAppLink message="Hi Erica! I'd love to hear about elopements and weddings in Marrakech.">Ask Erica about a celebration</WhatsAppLink>
            </div>
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {items.map((it) => (
            <figure key={it.title} className="panel panel--hung mb-8">
              <div className="relative">
                <img src={it.img} alt={it.title} className="block w-full aspect-[3/2] object-cover" loading="lazy" />
              </div>
              <figcaption className="px-5 py-4 display text-[24px] text-berry">{it.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 7. CLIENT STORIES: the one drenched madder field ─── */
function TestimonialsSection() {
  const stories = [
    { quote: 'Marrakech Proposal were perfect with their communication, presentation, and design for my secret proposal to my fiancée. This was actually a dream for my fiancée to receive her proposal in Marrakech and the dream was fulfilled. I want to thank Erica, Mohamed, and the rest of the team for the perfection!', name: 'Nathaniel' },
    { quote: "I can't believe how amazing my proposal was, all thanks to Marrakech Proposal! They took care of everything, and the result was beyond what I imagined. Thank you!", name: 'Alejandro' },
    { quote: 'I wanted to do my proposal in Marrakech and I was so confused until I found Marrakech Proposal, that amazing team that helped me from A to Z. Everything went so smoothly with them — I recommend them to everyone who wants to propose in Marrakech.', name: 'Julien' },
  ];
  const [first, ...rest] = stories;

  return (
    <section id="stories" className="wool-madder text-white">
      <Seam />
      <div className={`${WRAP} py-20 md:py-28`}>
        <h2 className="display text-[40px] md:text-[56px]">Words From Our Couples</h2>
        <figure className="mt-12 max-w-[980px]">
          <blockquote className="display text-[24px] md:text-[32px] leading-[1.35]">&ldquo;{first.quote}&rdquo;</blockquote>
          <figcaption className="mt-5 caps text-[14px] text-white/90">{first.name}</figcaption>
        </figure>
        <div className="mt-14 grid gap-10 md:grid-cols-2 border-t border-white/30 pt-10">
          {rest.map((s) => (
            <figure key={s.name}>
              <blockquote className="text-[17.5px] leading-relaxed">&ldquo;{s.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 caps text-[13px] text-white/90">{s.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 8. FAQ ─── */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: 'How far in advance should we book?', a: "We recommend reaching out at least 4–6 weeks before your planned proposal date, though we understand love doesn't always wait — get in touch and we'll do our best to accommodate shorter timelines." },
    { q: "What's included in a proposal package?", a: 'Every package is fully bespoke, but typically includes venue sourcing, styling and decor, flowers, candles, music, photography or videography, and on-the-day coordination so you can simply focus on the moment.' },
    { q: 'Can you plan a proposal if we’re traveling to Marrakech?', a: 'Absolutely — many of our couples plan their proposal from abroad. We handle every detail locally and coordinate closely with you online, so everything is ready when you arrive.' },
    { q: 'Do you offer photography and videography?', a: 'Yes. We work with a trusted network of photographers and videographers across Marrakech and Morocco to discreetly capture the moment, so you have it to treasure forever.' },
    { q: 'What happens if the weather doesn’t cooperate?', a: 'We always prepare a beautiful backup plan for outdoor settings, and monitor the forecast closely in the days leading up to your proposal so we can adapt without losing the magic.' },
    { q: 'Do you plan celebrations beyond proposals?', a: 'Yes — beyond marriage proposals, we design intimate elopements, destination weddings, and other romantic celebrations throughout Marrakech and Morocco.' },
  ];

  return (
    <section id="faq" className="wool-light">
      <Seam alt />
      <div className={`${WRAP} py-20 md:py-28 grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <h2 className="display text-[40px] md:text-[56px] text-berry">Common Inquiries</h2>
          <p className="mt-6 text-[16px] text-muted">Didn&rsquo;t find your answer?</p>
          <div className="mt-2">
            <WhatsAppLink message="Hi Erica! I have a question about planning a proposal in Marrakech.">Message on WhatsApp</WhatsAppLink>
          </div>
        </div>
        <div className="lg:col-span-8 border-t border-band/40">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.q} className="border-b border-band/40">
                <h3>
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`faq-${i}`}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left"
                  >
                    <span className="display text-[21px] md:text-[23px] text-berry">{faq.q}</span>
                    <span className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-card text-berry transition-transform duration-300 ${open ? 'rotate-45' : ''}`} aria-hidden="true">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeWidth={2} d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" hidden={!open} className="pb-7 pr-14 text-[16.5px] text-muted measure">
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── 9. FINAL CALL: the action gets its own framed panel ─── */
function CTASection({ prefillMessage }: { prefillMessage?: string }) {
  return (
    <section id="contact" className="wool">
      <Seam />
      <div className={`${WRAP} py-20 md:py-28`}>
        <div className="panel panel-top panel--hung mb-8 grid lg:grid-cols-2">
          <div className="p-8 md:p-12 lg:p-14 wool-light">
            <h2 className="display text-[38px] md:text-[50px] text-berry">Let&rsquo;s Create an Unforgettable &ldquo;Yes&rdquo; Together</h2>
            <p className="mt-6 text-[17px] text-muted measure">
              Whether it&rsquo;s a desert sunset proposal in Agafay, a private rooftop moment above the medina, or a fully custom surprise, share your vision with us — we&rsquo;ll bring every detail to life in Marrakech.
            </p>
            <a href={waLink("Hi Erica! We'd love to start planning our proposal in Marrakech.")} target="_blank" rel="noopener" className="btn-primary mt-9">
              <WhatsAppIcon className="w-5 h-5" />
              Message Erica on WhatsApp
            </a>
          </div>
          <div className="p-8 md:p-12 lg:p-14">
            <h3 className="display text-[28px] text-berry mb-6">Request a Reservation</h3>
            <ReservationForm prefillMessage={prefillMessage} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer id="footer" className="wool-light">
      <Seam />
      <div className={`${WRAP} py-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10`}>
        <div>
          <div className="caps text-[18px] text-berry">Marrakech Proposal</div>
          <p className="mt-1 text-[13px] text-muted">Morocco</p>
          <p className="mt-4 text-[14.5px] text-muted max-w-[420px]">
            Luxury proposal &amp; romantic event planning in Marrakech, Morocco. We create bespoke marriage proposals, intimate celebrations, and unforgettable experiences with elegance and intention.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[14px]" aria-label="Footer">
          <a href={waLink()} target="_blank" rel="noopener" className="link-thread">WhatsApp</a>
          <a href="#" className="link-thread">Instagram</a>
          <a href="#" className="link-thread">Privacy</a>
          <a href="#" className="link-thread">Terms</a>
        </nav>
        <div className="text-[13px] text-muted">
          &copy; {new Date().getFullYear()} Marrakech Proposal.<br />Romance, Elevated.
        </div>
      </div>
    </footer>
  );
}

/* ─── WhatsApp, always within reach ─── */
function WhatsAppSticky() {
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <a
      href={waLink(START_MESSAGE)}
      target="_blank"
      rel="noopener"
      className={`fixed bottom-5 right-5 z-[50] w-14 h-14 ${pastHero ? 'flex' : 'hidden lg:flex'} bg-plum text-white rounded-full items-center justify-center shadow-[0_12px_28px_-10px_rgba(106,33,57,0.7)] ring-4 ring-sequin hover:bg-berry transition-colors`}
      aria-label="Message Erica on WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}

/* ─── APP ─── */
export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [interestedIn, setInterestedIn] = useState<string | undefined>();

  const handleReserve = (title: string) => {
    setInterestedIn(`I'm interested in: ${title}. `);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Header onMobileOpen={() => setMobileOpen(true)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <main>
        <HeroSection />
        <AboutSection />
        <ProposalsSection onReserve={handleReserve} />
        <CommitmentSection />
        <HowItWorksSection />
        <BeyondSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection prefillMessage={interestedIn} />
      </main>

      <Footer />
      <WhatsAppSticky />
    </>
  );
}
