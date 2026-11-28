import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const wedding = {
  date: new Date('2027-04-04T09:30:00+05:30'),
  bride: {
    name: 'Anusree',
    nameMl: 'അനുശ്രീ മോഹൻ',
    father: 'Mohanan A P',
    fatherMl: 'മോഹനൻ എ പി',
    mother: 'Bindu Mohan',
    motherMl: 'ബിന്ദു മോഹ',
    house: 'Asariparambil House',
    houseMl: 'ആശാരിപറമ്പിൽ ഹൗസ്',
    address: <>Vallikkad, P.O. Vazhikkadavu,<br/> Malappuram - 679333</>,
    addressMl: <>വള്ളിക്കാട്, പി.ഒ. വഴിക്കടവ്,<br/> മലപ്പുറം - 679333</>,
  },
  groom: {
    name: 'Sreeraj',
    nameMl: 'ശ്രീരാജ് കെ',
    father: 'Sureshan K',
    fatherMl: 'കണ്ണപുരക്കാരൻ സുരേശ',
    mother: 'Valsala P P',
    motherMl: 'വത്സല പി പി',
    house: 'Kannapurakkaran House',
    houseMl: 'കണ്ണപുരക്കാരൻ ഹൗസ്',
    address: <>Vankulathu Vayal, P.O. Azhikode,<br/> Kannur - 670009</>,
    addressMl: <>വൻകുളത്ത് വയൽ, പി.ഒ. അഴീക്കോട്,<br/> കണ്ണൂർ - 670009</>,
  },
  wedding: {
    mapUrl: 'https://goo.gl/maps/zvmKd468vD7VrdoZA?g_st=ac',
    venue: "Bride's Residence",
    venueMl: 'വധൂഗൃഹം',
    location: 'Vazhikkadavu',
    locationMl: 'വഴിക്കടവ്',
  },
  reception: {
    mapUrl: 'https://maps.app.goo.gl/VRp4pXDLXrNSUv7e8',
    venue: "Groom's Residence",
    venueMl: 'വരന്റെ വീട്',
  },
  engagementUrl: 'https://album-umber-alpha.vercel.app/',
};

const translations = {
  en: {
    nav: ['Home', 'Our story', 'Invitation', 'Details', 'Gallery'],
    navLabel: 'Main navigation',
    language: 'മലയാളം',
    languageLabel: 'Read this invitation in Malayalam',
    hero: {
      eyebrow: 'Together with our families',
      title: 'Anusree         ♡        Sreeraj',
      subheading: 'We are getting married!',
      message: 'Join us as we begin our forever.',
      date: 'Sunday, 4 April 2027',
      scroll: 'Discover our invitation',
      imageAlt: 'Anusree and Sreeraj together',
    },
    countdown: {
      eyebrow: 'A day to remember',
      title: 'Until we tie “the knot”',
      units: ['Days', 'Hours', 'Minutes', 'Seconds'],
      complete: 'Today is the day. We cannot wait to celebrate with you!',
    },
    story: {
      eyebrow: 'A little about us',
      title: 'Our Story',
      intro: 'With the love of our families around us, we are looking forward to the moments that will make this day ours.',
      items: [
        { title: 'Our journey', text: 'Two families, two lives, and a beautiful new chapter beginning together.', imageAlt: 'Anusree and Sreeraj sharing a moment' },
        { title: 'Engagement day', text: 'A joyful promise, celebrated with the people closest to our hearts.', imageAlt: 'A portrait of Anusree and Sreeraj' },
        { title: 'Wedding day', text: 'With our families’ blessings, we begin our life together on 4 April 2027.', imageAlt: 'Anusree and Sreeraj on their wedding invitation' },
      ],
      engagementLink: 'See our engagement album',
    },
    invitation: {
      eyebrow: 'With the blessings of our families',
      title: 'A heartfelt invitation',
      message: 'With the blessings of our families, we cordially invite you to celebrate the wedding of Anusree & Sreeraj.',
      dateLabel: 'The wedding day',
      timeLabel: 'Muhurtham',
      venueLabel: 'Venue',
      date: 'Sunday, 4 April 2027',
      time: 'Between 9:30 & 9:50 AM',
      venue: "Bride's Residence",
      place: "Anu's Home",
      address: 'Asariparambil House, Vallikkad, P.O. Vazhikkadavu, Malappuram - 679333',
      directions: 'Get directions',
      share: 'Share the invitation',
      receptionTitle: "Groom's reception",
      receptionDate: 'Sunday, 4 April 2027',
      receptionTime: '6:00 PM – 10:00 PM',
      receptionVenue: "At the groom's residence",
      receptionAddress: 'Kannapurakkaran House, Vankulathu Vayal, P.O. Azhikode, Kannur - 670009',
    },
    gallery: {
      eyebrow: 'The two of us',
      title: 'A few favourite moments',
      imageAlt: 'Anusree and Sreeraj — a favourite moment',
      close: 'Close photo',
      previous: 'Previous photo',
      next: 'Next photo',
      counter: 'Photo',
    },
    closing: {
      message: 'Your presence and blessings will make our special day even more memorable.',
      signoff: 'With love,',
      names: '♡ANUSREERAJ♡',
      backToTop: 'Back to top',
    },
    music: 'Play wedding music',
    pauseMusic: 'Pause wedding music',
    musicUnavailable: 'Wedding music could not be played.',
    footer: 'Made with love for our families and friends.',
  },
  ml: {
    nav: ['A♡S', 'ഞങ്ങളുടെ കഥ', 'ക്ഷണം', 'വിവരങ്ങൾ', 'ചിത്രങ്ങൾ'],
    navLabel: 'പ്രധാന വഴികാട്ടി',
    language: 'English',
    languageLabel: 'Read this invitation in English',
    hero: {
      eyebrow: 'കുടുംബാംഗങ്ങളുടെ അനുഗ്രഹത്തോടെ',
      title: 'അനുശ്രീ ♡♡ ശ്രീരാജ്',
      subheading: 'ഞങ്ങൾ വിവാഹിതരാകുന്നു!',
      message: <>ഞങ്ങളുടെ പുതിയ ജീവിതയാത്രയിൽ <br/> പങ്കുചേരാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു.</>,
      date: '2027 ഏപ്രിൽ 4, ഞായറാഴ്ച',
      scroll: 'ക്ഷണക്കത്തിലേക്ക്',
      imageAlt: 'ഒരുമിച്ചുള്ള അനുശ്രീയും ശ്രീരാജും',
    },
    countdown: {
      eyebrow: 'കാത്തിരിക്കുന്ന സുദിനം',
      title: 'താലികെട്ട്',
      units: ['ദിവസം', 'മണിക്കൂർ', 'മിനിറ്റ്', 'സെക്കൻഡ്'],
      complete: 'ഇന്നാണ് ആ സുദിനം. നിങ്ങളോടൊപ്പം ആഘോഷിക്കാൻ കാത്തിരിക്കുന്നു!',
    },
    story: {
      eyebrow: 'ഞങ്ങളെക്കുറിച്ച്',
      title: 'ഞങ്ങളുടെ പ്രണയകഥ',
      intro: 'കുടുംബങ്ങളുടെ സ്നേഹത്തിനും അനുഗ്രഹത്തിനും ഒപ്പം, ഈ ദിനത്തെ ഞങ്ങളുടേതാക്കുന്ന മനോഹര നിമിഷങ്ങൾക്കായി കാത്തിരിക്കുന്നു.',
      items: [
        { title: 'ഞങ്ങളുടെ യാത്ര', text: <>രണ്ട് കുടുംബങ്ങൾ, രണ്ട് ജീവിതങ്ങൾ;<br /> ഒരുമിച്ച് തുടങ്ങുന്ന മനോഹരമായൊരു<br /> പുതിയ അധ്യായം.</>, imageAlt: 'ഒരുമിച്ചുള്ള അനുശ്രീയുടെയും ശ്രീരാജിന്റെയും നിമിഷം' },
        { title: 'നിശ്ചയദിനം', text: 'ഹൃദയത്തോട് ചേർന്നവരോടൊപ്പം ആഘോഷിച്ച സന്തോഷത്തിന്റെ വാഗ്ദാനം.', imageAlt: 'അനുശ്രീയുടെയും ശ്രീരാജിന്റെയും ചിത്രം' },
        { title: 'വിവാഹദിനം', text: <>കുടുംബങ്ങളുടെ അനുഗ്രഹത്തോടെ,<br /> 2027 ഏപ്രിൽ 4-ന് ഞങ്ങൾ ഒന്നിച്ചുള്ള ജീവിതം തുടങ്ങുന്നു.</>, imageAlt: 'വിവാഹക്ഷണക്കത്തിലെ അനുശ്രീയും ശ്രീരാജും' },
      ],
      engagementLink: 'നിശ്ചയത്തിന്റെ ചിത്രങ്ങൾ കാണാം',
    },
    invitation: {
      eyebrow: 'കുടുംബാംഗങ്ങളുടെ അനുഗ്രഹത്തോടെ',
      title: 'സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു',
      message: <>കുടുംബാംഗങ്ങളുടെ അനുഗ്രഹത്തോടെ,<br/> ഞങ്ങളുടെ വിവാഹ മംഗളവേളയിൽ പങ്കുചേർന്ന്<br /> അനുഗ്രഹിക്കണമെന്ന് സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു.</>,
      dateLabel: 'വിവാഹദിനം',
      timeLabel: 'മുഹൂർത്തം',
      venueLabel: 'വേദി',
      date: '2027 ഏപ്രിൽ 4, ഞായറാഴ്ച',
      time: 'രാവിലെ 9.30 നും 9.50 നും മധ്യേ',
      venue: 'വധൂഗൃഹം',
      place: '',
      address: <>ആശാരിപറമ്പിൽ ഹൗസ്,<br /> വള്ളിക്കാട്, പി.ഒ. വഴിക്കടവ്,<br /> മലപ്പുറം - 679333</>,
      directions: 'വഴി കാണുക',
      share: 'ക്ഷണക്കത്ത് പങ്കുവെക്കാം',
      receptionTitle: 'വരന്റെ വീട്ടിലെ സൽക്കാരം',
      receptionDate: '2027 ഏപ്രിൽ 4, ഞായറാഴ്ച',
      receptionTime: 'വൈകിട്ട് 6 മുതൽ രാത്രി 10 വരെ',
      receptionVenue: 'വരന്റെ വീട്ടിൽ',
      receptionAddress: 'കണ്ണപുരക്കാരൻ ഹൗസ്, വൻകുളത്ത് വയൽ, പി.ഒ. അഴീക്കോട്, കണ്ണൂർ - 670009',
    },
    gallery: {
      eyebrow: 'ഞങ്ങൾ രണ്ടുപേർ',
      title: 'പ്രിയപ്പെട്ട ചില നിമിഷങ്ങൾ',
      imageAlt: 'അനുശ്രീയും ശ്രീരാജും — പ്രിയപ്പെട്ടൊരു നിമിഷം',
      close: 'ചിത്രം അടയ്ക്കുക',
      previous: 'മുൻപത്തെ ചിത്രം',
      next: 'അടുത്ത ചിത്രം',
      counter: 'ചിത്രം',
    },
    closing: {
      message: 'നിങ്ങളുടെ സാന്നിധ്യവും അനുഗ്രഹവും ഞങ്ങളുടെ ഈ വിശേഷദിനത്തെ കൂടുതൽ മനോഹരമാക്കും.',
      signoff: 'സ്നേഹത്തോടെ,',
      names: '♡അനുശ്രീരാജ്♡',
      backToTop: 'മുകളിലേക്ക്',
    },
    music: 'വിവാഹസംഗീതം പ്ലേ ചെയ്യുക',
    pauseMusic: 'വിവാഹസംഗീതം നിർത്തുക',
    musicUnavailable: 'വിവാഹസംഗീതം പ്ലേ ചെയ്യാനായില്ല.',
    footer: 'കുടുംബാംഗങ്ങൾക്കും സുഹൃത്തുക്കൾക്കുമായി സ്നേഹത്തോടെ.',
  },
};

const photos = [
  '/assets/couple-main.jpg',
  '/assets/couple-1.jpg',
  '/assets/couple-2.jpg',
  '/assets/couple-3.jpg',
  '/assets/couple-4.jpg',
  '/assets/couple-5.jpg',
  '/assets/couple-6.jpg',
];
const languageKey = 'wedding-lang';

function getInitialLanguage() {
  try {
    return localStorage.getItem(languageKey) === 'ml' ? 'ml' : 'en';
  } catch {
    return 'en';
  }
}

function SectionHeading({ eyebrow, children, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{children}</h2>
      <span className="heading-rule" aria-hidden="true"><i />✳<i /></span>
    </div>
  );
}

function Countdown({ t }) {
  const [remaining, setRemaining] = useState(() => Math.max(0, wedding.date.getTime() - Date.now()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(Math.max(0, wedding.date.getTime() - Date.now()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const totalSeconds = Math.floor(remaining / 1000);
  const values = [
    Math.floor(totalSeconds / 86400),
    Math.floor((totalSeconds % 86400) / 3600),
    Math.floor((totalSeconds % 3600) / 60),
    totalSeconds % 60,
  ];

  return (
    <section className="countdown-section" aria-labelledby="countdown-title">
      <div className="countdown-inner">
        <SectionHeading eyebrow={t.countdown.eyebrow}>
          <span id="countdown-title">{t.countdown.title}</span>
        </SectionHeading>
        {remaining === 0 ? (
          <p className="countdown-complete">{t.countdown.complete}</p>
        ) : (
          <div className="countdown-grid" role="timer" aria-label={`${values[0]} ${t.countdown.units[0]}, ${values[1]} ${t.countdown.units[1]}, ${values[2]} ${t.countdown.units[2]}, ${values[3]} ${t.countdown.units[3]}`}>
            {values.map((value, index) => (
              <div className="countdown-unit" key={t.countdown.units[index]}>
                <span className="countdown-number">{String(value).padStart(2, '0')}</span>
                <span className="countdown-label">{t.countdown.units[index]}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Navigation({ lang, t, onLanguageChange }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={`${wedding.bride.name} and ${wedding.groom.name} — Home`}>
        <span className="brand-mark">A<span>&</span>S</span>
        <span className="brand-date">04 · 04 · 2027</span>
      </a>
      <nav className="main-nav" aria-label={t.navLabel}>
        {t.nav.map((label, index) => (
          <a href={`#${['home', 'story', 'invitation', 'details', 'gallery'][index]}`} key={label}>{label}</a>
        ))}
      </nav>
      <button
        className="language-toggle"
        type="button"
        onClick={() => onLanguageChange(lang === 'en' ? 'ml' : 'en')}
        aria-label={t.languageLabel}
        lang={lang === 'en' ? 'ml' : 'en'}
      >
        {t.language}
      </button>
    </header>
  );
}

function Story({ t }) {
  return (
    <section className="story-section content-section" id="story">
      <div className="section-wrap">
        <SectionHeading eyebrow={t.story.eyebrow}>{t.story.title}</SectionHeading>
        <p className="section-intro">{t.story.intro}</p>
        <div className="story-grid">
          {t.story.items.map((item, index) => (
            <article className={`story-card story-card-${index + 1}`} key={item.title}>
              <div className="story-image">
                <img src={photos[index + 1]} alt={item.imageAlt} loading="lazy" decoding="async" />
                <span className="story-number">0{index + 1}</span>
              </div>
              <div className="story-copy">
                <span className="story-marker" aria-hidden="true">✳</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {index === 1 && (
                  <a className="text-link" href={wedding.engagementUrl} target="_blank" rel="noopener noreferrer">
                    {t.story.engagementLink}<span aria-hidden="true"> ↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function InvitationCard({ t }) {
  const shareText = `${t.hero.title} — ${t.invitation.date}, ${t.invitation.time}. ${t.invitation.venue}, ${t.invitation.place}.`;
  return (
    <section className="invitation-section content-section" id="invitation">
      <div className="invitation-frame">
        <div className="invitation-card">
          <span className="invitation-ornament" aria-hidden="true">❧</span>
          <SectionHeading eyebrow={t.invitation.eyebrow}>{t.invitation.title}</SectionHeading>
          <p className="invitation-message">{t.invitation.message}</p>
          <div className="invitation-names">
            <span>{wedding.bride.name}</span><i>♡</i><span>{wedding.groom.name}</span>
          </div>
          <div className="invitation-date">
            <span>{t.invitation.dateLabel}</span>
            <strong>{t.invitation.date}</strong>
          </div>
          <div className="invitation-details">
            <div><span>{t.invitation.timeLabel}</span><strong>{t.invitation.time}</strong></div>
            <div><span>{t.invitation.venueLabel}</span><strong>{t.invitation.venue}</strong><small>{t.invitation.place}</small></div>
          </div>
          <a className="button button-dark" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">↗</span>{t.invitation.share}
          </a>
          <span className="invitation-ornament invitation-ornament-bottom" aria-hidden="true">❧</span>
        </div>
      </div>
    </section>
  );
}

function EventCard({ title, date, time, venue, address, mapUrl, directions, primary = false }) {
  return (
    <article className={`event-card${primary ? ' event-card-primary' : ''}`}>
      <span className="event-symbol" aria-hidden="true">{primary ? '✳' : '❧'}</span>
      <p className="event-date">{date}</p>
      <h3>{title}</h3>
      <p className="event-time">{time}</p>
      <p className="event-venue">{venue}</p>
      <p className="event-address">{address}</p>
      <a className="text-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
        {directions}<span aria-hidden="true"> ↗</span>
      </a>
    </article>
  );
}

function WeddingDetails({ t, lang }) {
  const bride = wedding.bride;
  const groom = wedding.groom;
  return (
    <section className="details-section content-section" id="details">
      <div className="section-wrap">
        <SectionHeading eyebrow={t.invitation.dateLabel}>{t.nav[3]}</SectionHeading>
        <p className="section-intro details-date">{t.invitation.date}</p>
        <div className="event-grid">
          <EventCard
            primary
            title={t.invitation.venue}
            date={t.invitation.date}
            time={t.invitation.time}
            venue={t.invitation.place}
            address={
              <>
                {lang === 'en' ? bride.house : bride.houseMl},<br />
                {lang === 'en' ? bride.address : bride.addressMl}
              </>
            }
            mapUrl={wedding.wedding.mapUrl}
            directions={t.invitation.directions}
          />
          <EventCard
            title={t.invitation.receptionTitle}
            date={t.invitation.receptionDate}
            time={t.invitation.receptionTime}
            venue={t.invitation.receptionVenue}
            address={
              <>
                {lang === 'en' ? groom.house : groom.houseMl},<br />
                {lang === 'en' ? groom.address : groom.addressMl}
              </>
            }
            mapUrl={wedding.reception.mapUrl}
            directions={t.invitation.directions}
          />
        </div>
      </div>
    </section>
  );
}

function Gallery({ t }) {
  const [selected, setSelected] = useState(null);
  const closeButton = useRef(null);

  useEffect(() => {
    if (selected === null) return undefined;
    closeButton.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') setSelected((current) => (current + 1) % photos.length);
      if (event.key === 'ArrowLeft') setSelected((current) => (current - 1 + photos.length) % photos.length);
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('lightbox-open');
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('lightbox-open');
    };
  }, [selected]);

  return (
    <section className="gallery-section content-section" id="gallery">
      <div className="section-wrap">
        <SectionHeading eyebrow={t.gallery.eyebrow}>{t.gallery.title}</SectionHeading>
        <div className="gallery-grid">
          {photos.map((src, index) => (
            <button className={`gallery-image gallery-image-${index + 1}`} type="button" key={src} onClick={() => setSelected(index)} aria-label={`${t.gallery.imageAlt} ${index + 1}`}>
              <img src={src} alt={t.gallery.imageAlt} loading="lazy" decoding="async" />
              <span className="gallery-zoom" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </div>
      {selected !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={t.gallery.imageAlt} onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <button className="lightbox-close" type="button" ref={closeButton} onClick={() => setSelected(null)} aria-label={t.gallery.close}>×</button>
          <button className="lightbox-arrow lightbox-previous" type="button" onClick={() => setSelected((selected - 1 + photos.length) % photos.length)} aria-label={t.gallery.previous}>‹</button>
          <figure>
            <img src={photos[selected]} alt={t.gallery.imageAlt} />
            <figcaption>{t.gallery.counter} {selected + 1} / {photos.length}</figcaption>
          </figure>
          <button className="lightbox-arrow lightbox-next" type="button" onClick={() => setSelected((selected + 1) % photos.length)} aria-label={t.gallery.next}>›</button>
        </div>
      )}
    </section>
  );
}

function MusicControl({ t }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  async function toggleMusic() {
    if (!audio.current) return;
    if (playing) {
      audio.current.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.current.play();
      setPlaying(true);
      setUnavailable(false);
    } catch {
      setUnavailable(true);
    }
  }

  return (
    <div className="music-control-wrap">
      <audio ref={audio} src="/assets/background-music.mp3" preload="none" loop onEnded={() => setPlaying(false)} />
      {unavailable && <span className="music-error" role="status">{t.musicUnavailable}</span>}
      <button className="music-button" type="button" onClick={toggleMusic} aria-label={playing ? t.pauseMusic : t.music} aria-pressed={playing}>
        <span aria-hidden="true">{playing ? 'Ⅱ' : '♫'}</span>
      </button>
    </div>
  );
}

function App() {
  const [lang, setLang] = useState(getInitialLanguage);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === 'en'
      ? 'Anusree ❤️ Sreeraj — Wedding Invitation'
      : 'അനുശ്രീ ❤️ ശ്രീരാജ് — വിവാഹക്ഷണം';
    const description = lang === 'en'
      ? 'Together with our families, join Anusree and Sreeraj as they celebrate their wedding on 4 April 2027 in Vazhikkadavu, Kerala.'
      : 'കുടുംബാംഗങ്ങളുടെ അനുഗ്രഹത്തോടെ, 2027 ഏപ്രിൽ 4-ന് വഴിക്കടവിൽ നടക്കുന്ന അനുശ്രീയുടെയും ശ്രീരാജിന്റെയും വിവാഹത്തിൽ പങ്കുചേരൂ.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  }, [lang]);

  function changeLanguage(nextLanguage) {
    setLang(nextLanguage);
    try {
      localStorage.setItem(languageKey, nextLanguage);
    } catch {
      // The selected language still applies for this visit if storage is unavailable.
    }
  }

  return (
    <>
      <Navigation lang={lang} t={t} onLanguageChange={changeLanguage} />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-photo">
            <img src="/assets/couple-main.jpg" alt={t.hero.imageAlt} fetchPriority="high" />
          </div>
          <div className="hero-wash" aria-hidden="true" />
          <div className="hero-botanical hero-botanical-left" aria-hidden="true">❧</div>
          <div className="hero-botanical hero-botanical-right" aria-hidden="true">❧</div>
          <div className="hero-copy">
            <span className="hero-eyebrow">{t.hero.eyebrow}</span>
            <span className="hero-flourish" aria-hidden="true">✳</span>
            <h1>{t.hero.title}</h1>
            <p className="hero-subheading">{t.hero.subheading}</p>
            <span className="hero-divider" aria-hidden="true"><i />♡<i /></span>
            <p className="hero-message">{t.hero.message}</p>
            <p className="hero-date">{t.hero.date}</p>
            <a className="hero-scroll" href="#story" aria-label={t.hero.scroll}><span aria-hidden="true">↓</span></a>
          </div>
          <span className="hero-index" aria-hidden="true">A · S&nbsp;&nbsp; / &nbsp;&nbsp;2027</span>
        </section>

        <Countdown t={t} />
        <Story t={t} />
        <InvitationCard t={t} />
        <WeddingDetails t={t} lang={lang} />
        <Gallery t={t} />

        <footer className="closing-section">
          <span className="closing-flourish" aria-hidden="true">✳</span>
          <p className="closing-message">{t.closing.message}</p>
          <p className="closing-signoff">{t.closing.signoff}</p>
          <p className="closing-names">{t.closing.names}</p>
          <a className="back-to-top" href="#home">{t.closing.backToTop}<span aria-hidden="true"> ↑</span></a>
          <span className="footer-note">{t.footer}</span>
        </footer>
      </main>
      <MusicControl t={t} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
