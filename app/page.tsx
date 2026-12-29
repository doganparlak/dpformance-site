'use client';

import Image from 'next/image';
import WorksSection from './WorksSection';
import ScoutWiseSection from './ScoutWiseSection';
import { useState, useEffect } from 'react';
import { DEFAULT_LANG, LANG_STORAGE_KEY, getStrings, isLang, type Lang } from './i18n';

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const [light,setLight]=useState(false);
  const chooseTheme=(value:boolean)=>{
    setLight(value);
    localStorage.setItem('dp_theme',value?'light':'dark');
  };
  const [menu,setMenu]=useState(false);
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const t = getStrings(lang);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(LANG_STORAGE_KEY) : null;
    const initial = isLang(saved) ? saved : DEFAULT_LANG;

    setLight(localStorage.getItem('dp_theme')==='light');
    setLang(initial);
    document.documentElement.lang = initial;
  }, []);

  const switchLang = (next: Lang) => {
    setLang(next);
    localStorage.setItem(LANG_STORAGE_KEY, next);
    document.documentElement.lang = next;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const tr=lang==='tr';
  const links=[
    ['about-us',t.nav.about],['founder',t.nav.founder],['consultancy',t.nav.consultancy],
    ['selected-works',t.nav.works],['scoutwise','ScoutWise'],['contact',t.nav.contact]
  ];
  useEffect(()=>{
    document.title=t.meta.title;
    const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)};
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[t]);
  return <div className={light?"site light":"site"}>
    <header>
      <svg aria-hidden width="0" height="0" style={{position:'absolute'}}>
        <defs>
          {/* Keep the original artwork in one coordinate system, including the DP overlap. */}
          {['light','dark'].map(theme=>(
          <filter key={theme} id={`brand-${theme}`} colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" result="ink" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 -1.32 1.2 0"/>
            <feColorMatrix in="ink" result="letters" values={theme==="light"
              ? "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3 0 3 1 0"
              : "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -3 0 3 1 0"}/>
            <feComposite in="letters" in2="ink" operator="atop"/>
          </filter>))}
        </defs>
      </svg>
      <div className="wrap bar">
      <a className="brand" href="#about-us" onClick={()=>setMenu(false)}><Image src="/logo-dpformance-transparent.png" alt="DPformance" width={1024} height={1024} unoptimized priority /></a>
      <nav id="navigation" className={menu?'open':''}>{links.map(([id,label])=>
        <a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <div className="themes" role="group" aria-label={tr?'Tema':'Theme'}>
        <button aria-pressed={light} onClick={()=>chooseTheme(true)}>{tr?'Açık':'Light'}</button>
        <button aria-pressed={!light} onClick={()=>chooseTheme(false)}>{tr?'Koyu':'Dark'}</button>
      </div>
      <div className="language" role="group" aria-label={t.langToggle.aria}>
        <button type="button" aria-label="Türkçe" aria-pressed={tr} onClick={()=>switchLang('tr')}>TR</button>
        <span aria-hidden="true">/</span>
        <button type="button" aria-label="English" aria-pressed={!tr} onClick={()=>switchLang('en')}>EN</button>
      </div>
      <button className="menu" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?(tr?'Kapat':'Close'):(tr?'Menü':'Menu')}</button>
    </div></header>
    <main onClick={()=>setMenu(false)}>
      <section id="about-us" className="wrap hero">
        <div><small>{tr?'Futbol analitiği ve danışmanlık':'Football analytics & consultancy'}</small>
          <h1>{tr?'Futbolun':'Football'}<br/><em>{tr?'verisi.':'intelligence.'}</em></h1>
          <p>{tr?'DPformance, kulüplerin ve teknik ekiplerin oyuncu seçiminde, performans değerlendirmesinde ve maç hazırlığında futbol verilerinden yararlanmasını sağlar.':'DPformance helps clubs and coaching teams use football data to recruit players, evaluate performance and prepare for matches.'}</p>
          <div className="actions"><a className="button" href="#consultancy">{t.nav.consultancy}</a><a className="inlineLink" href="#selected-works">{t.nav.works}</a></div>
        </div>
        <Pitch/>
      </section>
      <section id="founder"><div className="wrap split">
        <div>
          <small>01 / {t.nav.founder}</small>
          <h2>{tr?'Doğan':'Dogan'} Parlak</h2>
          <p>{t.founder.role}</p>
        </div>
        <div className="founderDetails">
          <article>
            <h3>{t.founder.education}</h3>
            <p>{t.founder.degree}</p>
            <p className="focus">{t.founder.focus}</p>
          </article>
          <article>
            <h3>{t.founder.experience}</h3>
            <p>{t.founder.background}</p>
          </article>
        </div>
      </div></section>
      <section id="consultancy"><div className="wrap">
        <div className="split"><h2><small>02</small>{t.consultancy.title}</h2>
          <div><p className="lead">{t.consultancy.intro1}</p><p>{t.consultancy.intro2}</p></div></div>
        <div className="services">{Object.values(t.consultancy.cards).map((card,i)=>
          <article key={card.title}><small>0{i+1}</small><h3>{card.title}</h3><p>{card.desc}</p></article>)}</div>
        <a className="inlineLink" href="#contact">{t.nav.contact}</a>
      </div></section>
      <section id="selected-works"><div className="wrap"><h2><small>03</small>{t.works.title}</h2><WorksSection lang={lang}/></div></section>
      <section id="scoutwise"><div className="wrap"><h2><small>04</small>Scout<span>Wise</span></h2><ScoutWiseSection lang={lang} light={light}/></div></section>
      <section id="contact"><div className="wrap split">
        <div><h2><small>05</small>{t.contact.title}</h2><p>{t.contact.subtitle}</p>
        </div>
        <form onSubmit={handleSubmit}>
          {(['name','email','phone'] as const).map(key=><label key={key}>{t.contact.form[key]}
            <input name={key} type={key==='phone'?'tel':key==='email'?'email':'text'} required={key!=='phone'} value={formData[key]} onChange={handleChange}/>
          </label>)}
          <label>{t.contact.form.message}<textarea rows={4} name="message" required value={formData.message} onChange={handleChange}/></label>
          <button className="button" disabled={status==='sending'}>{status==='sending'?t.contact.form.sending:t.contact.form.send}</button>
          <div role="status">{(status==='success'||status==='error')&&t.contact.form[status]}</div>
        </form>
      </div></section>
    </main>
    <footer className="wrap"><span>© {new Date().getFullYear()} DPformance. {t.footer.rights}</span><a href="#about-us">{t.footer.backTop}</a></footer>
  </div>;
}

function Pitch(){
  const points=[[67,189],[142,65],[153,153],[149,247],[124,314],[222,213],[274,98],[322,268],[401,62],[418,189],[442,312]];
  return <figure>
    <svg aria-hidden viewBox="0 0 540 380" fill="none">
      <defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H18V18" stroke="currentColor" opacity=".13"/></pattern></defs>
      <rect width="540" height="380" fill="url(#grid)"/>
      <g stroke="#778087"><rect x="18" y="28" width="504" height="324"/><path d="M270 28V352M18 93H97V287H18M522 93H443V287H522M18 145H45V235H18M522 145H495V235H522M97 157Q127 190 97 223M443 157Q413 190 443 223"/>
        <circle cx="270" cy="190" r="44"/></g>
      <g fill="#ff453d" fillOpacity=".1" stroke="#ff554d" strokeWidth="1.3">
        <path d="M67 189L142 65L274 98L401 62L418 189L442 312L322 268L124 314Z"/>
        <path fill="none" d="M67 189L153 153L142 65M67 189L149 247L124 314M153 153L274 98L222 213L149 247L322 268L274 98L418 189L322 268L222 213L153 153L149 247M222 213L418 189"/>
      </g>
      <path stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" d="M124 314L222 213L274 98L418 189L491 112"/>
      {points.map(([x,y])=><g key={x}><circle cx={x} cy={y} r="11" fill="#ff453d" fillOpacity=".25"/><circle cx={x} cy={y} r="5" fill="#ff574e" stroke="#17191b"/></g>)}
    </svg>
  </figure>
}
