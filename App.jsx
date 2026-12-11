import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3,
  Heart, MapPin, Menu, Search, ShieldCheck, SlidersHorizontal, Sparkles,
  Star, Upload, X
} from 'lucide-react';

const salons = [
  {
    id: 1, name: 'Maison Nails Paris', area: 'Le Marais, Paris', distance: '1.2 km',
    price: 55, rating: 4.9, reviews: 128, match: 96, specialty: 'Nail art',
    technique: 'Gel', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'Thoughtful nail artistry, delicate details and a personalised experience in the heart of Paris.',
    address: '18 Rue de Bretagne, 75003 Paris',
    services: [{name:'Gel manicure',price:45},{name:'Custom nail art',price:55},{name:'Gel extensions',price:65}],
    feedback: [
      {name:'Camille R.',date:'2 weeks ago',text:'Exactly what I asked for! The nail artist recreated my inspiration beautifully. Very professional and welcoming.'},
      {name:'Sarah M.',date:'1 month ago',text:'Beautiful work and excellent attention to detail. My nails lasted for weeks!'}
    ]
  },
  {
    id: 2, name: 'Studio Manucure', area: 'Saint-Germain, Paris', distance: '2.4 km',
    price: 48, rating: 4.8, reviews: 94, match: 93, specialty: 'Minimalist', technique: 'Semi-permanent',
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=1000&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'A calm, contemporary studio specialising in clean finishes and understated nail designs.',
    address: '7 Rue de Seine, 75006 Paris',
    services: [{name:'Semi-permanent',price:38},{name:'Nail art',price:48},{name:'Manicure',price:30}],
    feedback: [
      {name:'Julie P.',date:'1 week ago',text:'Lovely studio, very precise work and a great result.'},
      {name:'Nina B.',date:'3 weeks ago',text:'The team really listened to what I wanted. I will come back!'}
    ]
  },
  {
    id: 3, name: 'Nail Atelier', area: 'République, Paris', distance: '3.1 km',
    price: 60, rating: 4.9, reviews: 76, match: 91, specialty: 'Nail art',
    technique: 'Gel', image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1000&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'Creative nail artists bringing expressive ideas to life with care and precision.',
    address: '42 Rue du Faubourg du Temple, 75011 Paris',
    services: [{name:'Gel manicure',price:50},{name:'Artistic design',price:60},{name:'Extensions',price:75}],
    feedback: [
      {name:'Léa D.',date:'5 days ago',text:'Such talented artists. The details are incredible.'},
      {name:'Emma T.',date:'2 months ago',text:'Great experience from start to finish.'}
    ]
  },
  {
    id: 4, name: 'The Nail Room', area: 'Bastille, Paris', distance: '4.3 km',
    price: 42, rating: 4.7, reviews: 61, match: 88, specialty: 'Classic', technique: 'Semi-permanent',
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=1000&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'A friendly neighbourhood nail studio offering beautiful, wearable designs.',
    address: '11 Rue de la Roquette, 75011 Paris',
    services: [{name:'Classic manicure',price:30},{name:'Semi-permanent',price:42},{name:'Nail art add-on',price:12}],
    feedback: [
      {name:'Anaïs L.',date:'1 month ago',text:'Really good value and a lovely result.'},
      {name:'Maya K.',date:'2 months ago',text:'Easy to book and very welcoming.'}
    ]
  }
];

function Logo({ onClick }) {
  return <button className="logo" onClick={onClick} aria-label="INSPO home">inspo<span>.</span></button>;
}

function Header({ onHome, onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="topbar">
    <div className="nav-wrap">
      <Logo onClick={onHome} />
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <button onClick={() => { onSearch(); setMenuOpen(false); }}>Explore artists</button>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
        <a href="#for-artists" onClick={() => setMenuOpen(false)}>For nail artists</a>
      </nav>
      <button className="nav-cta" onClick={onSearch}>Find my artist <ArrowUpRight size={15}/></button>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        {menuOpen ? <X/> : <Menu/>}
      </button>
    </div>
  </header>;
}

function SalonCard({ salon, onOpen, saved, onSave }) {
  return <article className="salon-card">
    <div className="card-image-wrap" onClick={() => onOpen(salon)} role="button" tabIndex="0">
      <img className="card-image" src={salon.image} alt={`Nail design at ${salon.name}`} />
      <span className="match-pill"><Sparkles size={12}/> {salon.match}% match</span>
      <button className={saved ? 'save-btn saved' : 'save-btn'} onClick={e => {e.stopPropagation(); onSave(salon.id);}} aria-label="Save salon">
        <Heart size={17} fill={saved ? 'currentColor' : 'none'}/>
      </button>
    </div>
    <div className="card-body">
      <div className="card-heading">
        <h3>{salon.name}</h3>
        <span className="rating"><Star size={13} fill="currentColor"/> {salon.rating}</span>
      </div>
      <p className="muted small"><MapPin size={13}/> {salon.area} <span className="dot">·</span> {salon.distance}</p>
      <div className="card-bottom"><span>From <strong>€{salon.price}</strong></span><span className="review-count">{salon.reviews} reviews</span></div>
      <button className="text-link" onClick={() => onOpen(salon)}>View salon <ArrowRight size={14}/></button>
    </div>
  </article>;
}

function SalonProfile({ salon, onBack }) {
  const [activeImage, setActiveImage] = useState(0);
  return <main className="profile-page page-shell">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Back to results</button>
    <div className="profile-head">
      <div><p className="eyebrow">SALON PROFILE</p><h1>{salon.name}</h1>
        <p className="muted"><MapPin size={15}/> {salon.address}</p>
        <div className="profile-rating"><Star size={16} fill="currentColor"/> <strong>{salon.rating}/5</strong> <span>({salon.reviews} reviews)</span></div>
      </div>
      <button className="button button-dark" onClick={() => alert('Booking demo: connect this salon to its booking link in the next development stage.')}>Book now <ArrowUpRight size={16}/></button>
    </div>
    <div className="gallery-grid">
      <img className="gallery-main" src={salon.gallery[activeImage]} alt="Nail design portfolio"/>
      <div className="gallery-thumbs">{salon.gallery.map((img,i)=><button key={img+i} className={activeImage===i?'thumb active':'thumb'} onClick={()=>setActiveImage(i)}><img src={img} alt={`Portfolio design ${i+1}`}/></button>)}</div>
    </div>
    <div className="profile-columns">
      <section>
        <p className="eyebrow">ABOUT THE STUDIO</p><h2>Beautiful nails, made personal.</h2><p className="body-copy">{salon.description}</p>
        <div className="info-chips"><span><MapPin size={14}/>{salon.area}</span><span><ShieldCheck size={14}/>Verified-style demo profile</span></div>
        <div className="section-title"><div><p className="eyebrow">WHAT THEY OFFER</p><h2>Services & prices</h2></div></div>
        <div className="service-list">{salon.services.map(s=><div className="service-row" key={s.name}><span>{s.name}</span><strong>€{s.price}</strong></div>)}</div>
      </section>
      <aside className="reviews-panel">
        <p className="eyebrow">COMMUNITY FEEDBACK</p><h2>Reviews</h2>
        <div className="review-summary"><strong>{salon.rating}</strong><span><span className="stars">★★★★★</span><small>{salon.reviews} customer reviews</small></span></div>
        {salon.feedback.map((r,i)=><div className="review" key={i}><div className="review-top"><strong>{r.name}</strong><span className="stars">★★★★★</span></div><small>{r.date}</small><p>{r.text}</p></div>)}
      </aside>
    </div>
    <div className="profile-book-mobile"><button className="button button-dark" onClick={() => alert('Booking demo: add the salon booking URL when connecting real salons.')}>Book now <ArrowUpRight size={16}/></button></div>
  </main>;
}

function App() {
  const [page, setPage] = useState('home');
  const [selectedSalon, setSelectedSalon] = useState(null);
  const [photo, setPhoto] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [city, setCity] = useState('Paris');
  const [maxPrice, setMaxPrice] = useState('60');
  const [style, setStyle] = useState('Any style');
  const [technique, setTechnique] = useState('Any technique');
  const [searched, setSearched] = useState(false);
  const [saved, setSaved] = useState([]);
  const fileRef = useRef(null);

  const results = useMemo(() => salons.filter(s =>
    s.price <= Number(maxPrice || 1000) &&
    (style === 'Any style' || s.specialty.toLowerCase() === style.toLowerCase()) &&
    (technique === 'Any technique' || s.technique.toLowerCase() === technique.toLowerCase())
  ), [maxPrice, style, technique]);

  function openSearch() {
    setPage('search');
    setTimeout(() => document.getElementById('search-panel')?.scrollIntoView({behavior:'smooth'}), 50);
  }
  function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Please choose an image file.'); return; }
    if (file.size > 8 * 1024 * 1024) { alert('Please choose an image smaller than 8 MB.'); return; }
    const reader = new FileReader();
    reader.onload = () => { setPhoto(reader.result); setPhotoName(file.name); };
    reader.readAsDataURL(file);
  }
  function runSearch() { setSearched(true); setPage('results'); }
  function openSalon(salon) { setSelectedSalon(salon); setPage('profile'); window.scrollTo({top:0,behavior:'smooth'}); }
  function goHome() { setPage('home'); setSearched(false); window.scrollTo({top:0,behavior:'smooth'}); }
  function toggleSaved(id) { setSaved(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id]); }

  return <div className="app">
    <Header onHome={goHome} onSearch={openSearch}/>
    {page === 'home' && <>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span> THE NEW WAY TO FIND YOUR NAIL ARTIST</p>
            <h1>You found your dream nails.<br/><em>We'll find the artist.</em></h1>
            <p className="hero-description">Your saved inspiration deserves more than endless scrolling. Discover nail artists nearby who can bring your favourite designs to life.</p>
            <div className="hero-actions"><button className="button button-dark" onClick={openSearch}>Find my nail artist <ArrowUpRight size={17}/></button><a className="under-link" href="#how-it-works">Discover how it works <ArrowRight size={15}/></a></div>
            <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span></div><p><strong>Made for your next nail moment.</strong><br/>Inspiration to appointment, all in one place.</p></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame"><img src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=90" alt="Elegant nude manicure inspiration"/></div>
            <div className="floating-note note-top"><Sparkles size={14}/><span>Made to match your inspo</span></div>
            <div className="floating-note note-bottom"><span className="note-star">✦</span><span><strong>96% visual match</strong><small>Maison Nails Paris</small></span></div>
            <span className="visual-caption">YOUR NEXT SET STARTS HERE — 01/04</span>
          </div>
        </section>
        <section className="trust-strip"><span>LESS SCROLLING, MORE LOVING YOUR NAILS</span><span>✳</span><span>DISCOVER · MATCH · REVIEW · BOOK</span></section>
        <section className="how-section" id="how-it-works">
          <div className="section-intro"><p className="eyebrow">A BETTER WAY TO BOOK</p><h2>From saved photo<br/><em>to your next set.</em></h2><p>Three simple steps to find the right nail artist for the design you love.</p></div>
          <div className="steps-grid">
            <div className="step"><span className="step-number">01</span><div className="step-icon"><Upload/></div><h3>Upload your inspo</h3><p>Start with a nail design you've saved and loved.</p></div>
            <div className="step"><span className="step-number">02</span><div className="step-icon"><Sparkles/></div><h3>Find your match</h3><p>Explore artists whose work is close to your inspiration.</p></div>
            <div className="step"><span className="step-number">03</span><div className="step-icon"><Heart/></div><h3>Choose with confidence</h3><p>Compare portfolios, prices and real customer reviews.</p></div>
          </div>
        </section>
        <section className="artist-banner" id="for-artists"><div><p className="eyebrow">FOR NAIL ARTISTS & SALONS</p><h2>Let the right clients<br/><em>find your work.</em></h2><p>Showcase your portfolio and connect with people who already love your style.</p></div><button className="button button-light" onClick={()=>alert('Artist registration will be added in a future version.')}>I'm a nail artist <ArrowUpRight size={16}/></button></section>
      </main>
      <Footer/>
    </>}
    {page === 'search' && <main className="search-page page-shell" id="search-panel">
      <button className="back-link" onClick={goHome}><ArrowLeft size={16}/> Back to home</button>
      <div className="page-heading"><p className="eyebrow">LET'S FIND YOUR MATCH</p><h1>Your inspiration,<br/><em>your artist.</em></h1><p>Upload a design you love and tell us what you're looking for.</p></div>
      <div className="search-layout">
        <section className="search-form-card">
          <div className="form-section-title"><span className="number-badge">01</span><div><h2>Upload your inspiration</h2><p>Choose a photo of the nails you love.</p></div></div>
          <button className={photo?'upload-zone has-photo':'upload-zone'} onClick={()=>fileRef.current?.click()}>
            {photo ? <><img src={photo} alt="Your uploaded inspiration"/><span className="upload-overlay"><Check size={16}/> Photo uploaded · Change photo</span></> : <><span className="upload-icon"><Upload/></span><strong>Drop your inspiration here</strong><span>or browse your photos</span><small>JPG, PNG or WEBP · Max 8 MB</small></>}
          </button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleUpload}/>
          {photoName && <p className="file-name">{photoName}</p>}
          <div className="form-divider"/>
          <div className="form-section-title"><span className="number-badge">02</span><div><h2>Refine your search</h2><p>Set your preferences to find the right salon.</p></div></div>
          <div className="filters-grid">
            <label>City<input value={city} onChange={e=>setCity(e.target.value)} placeholder="e.g. Paris"/></label>
            <label>Maximum price<select value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}><option value="40">€40</option><option value="50">€50</option><option value="60">€60</option><option value="75">€75</option><option value="100">€100</option></select></label>
            <label>Nail style<select value={style} onChange={e=>setStyle(e.target.value)}><option>Any style</option><option>Nail art</option><option>Minimalist</option><option>Classic</option></select></label>
            <label>Technique<select value={technique} onChange={e=>setTechnique(e.target.value)}><option>Any technique</option><option>Gel</option><option>Semi-permanent</option></select></label>
          </div>
          <button className="button button-dark search-submit" onClick={runSearch}><Search size={17}/> Find my match <ArrowRight size={16}/></button>
          <p className="privacy-note"><ShieldCheck size={13}/> Your photo is only used for this demo search.</p>
        </section>
        <aside className="search-aside"><div className="aside-image"><img src="https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=85" alt="Nail art detail"/></div><div className="aside-copy"><Sparkles size={17}/><h3>Your inspo, understood.</h3><p>INSPO is designed to help you move beyond hashtags and endless scrolling to discover work that matches the look you love.</p></div></aside>
      </div>
    </main>}
    {page === 'results' && <main className="results-page page-shell">
      <button className="back-link" onClick={()=>setPage('search')}><ArrowLeft size={16}/> Edit search</button>
      <div className="results-heading"><div><p className="eyebrow">YOUR INSPO, FOUND</p><h1>Meet your matches.</h1><p className="muted">Showing {results.length} salons {city ? `in ${city}` : ''} · Sorted by visual similarity</p></div><div className="results-sort"><SlidersHorizontal size={15}/> Best match <ChevronDown size={14}/></div></div>
      {photo && <div className="uploaded-summary"><img src={photo} alt="Your inspiration"/><span><small>YOUR INSPIRATION</small><strong>{photoName}</strong></span><span className="summary-check"><Check size={15}/> Uploaded</span></div>}
      {results.length ? <div className="salon-grid">{results.map(s=><SalonCard key={s.id} salon={s} onOpen={openSalon} saved={saved.includes(s.id)} onSave={toggleSaved}/>)}</div> : <div className="empty-state"><Search size={28}/><h2>No exact matches yet</h2><p>Try increasing your budget or selecting a different style.</p><button className="button button-dark" onClick={()=>setPage('search')}>Adjust filters</button></div>}
      <p className="demo-disclaimer"><Sparkles size={13}/> Demo results: salon profiles, match scores and reviews are illustrative sample data, not verified businesses or AI-generated matches.</p>
    </main>}
    {page === 'profile' && selectedSalon && <SalonProfile salon={selectedSalon} onBack={()=>setPage('results')}/>}
    <Footer/>
  </div>;
}

function Footer() {
  return <footer className="footer"><div className="footer-main"><Logo onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}/><p>Your inspiration. Your perfect nail artist.</p><span>DISCOVER · MATCH · REVIEW · BOOK</span></div><div className="footer-bottom"><span>© 2026 INSPO. A better way to find your nail artist.</span><span>Made with care for your next nail moment.</span></div></footer>;
}

export default App;
