import Image from 'next/image';
import { getStrings, type Lang } from './i18n';

export default function ScoutWiseSection({lang,light}:{lang: Lang;light:boolean}) {
  const c=getStrings(lang).scoutwise;
  const tr=lang==='tr';
  return <>
    <div className="product">
      <div>
        <Image src="/scoutwise_logo.png" width={86} height={86} alt="ScoutWise"/>
        <small>{c.badge}</small>
        <h3>{c.title}</h3>
        <a className="button" href="https://www.scoutwise.ai" target="_blank" rel="noopener noreferrer">{c.cta}</a>
      </div>
      <div>
        <ul className="stats">{c.stats.map(stat=>{
          const [value,label]=stat.split(' ');
          return <li key={label}><strong>{value}</strong>{label}</li>
        })}</ul>
        <div className="features">{c.features.map(f=>
          <article key={f.title}><h4>{f.title}</h4><p>{f.text}</p></article>)}
        </div>
        <a className="inlineLink" href="https://scoutwise.ai/enterprise/usage" target="_blank" rel="noopener noreferrer">{tr?'Bireysel paketleri incele':'Explore individual packs'}</a>
      </div>
    </div>
    <h3 className="partnerTitle">{tr?'ScoutWise iş birlikleri':'ScoutWise partnerships'}</h3>
    <div className="partners">
      <article>
        <Image src={light?"/partners/HT_SPOR_LOGO_SIYAH.png":"/partners/HT_SPOR_LOGO_BEYAZ.png"} alt="HT Spor" width={116} height={56}/>
        <div><h4>HT Spor · Nokta Transfer</h4><p>{tr?'Nokta Transfer ekibi, transfer gündemindeki oyuncuları ScoutWise verileri ve analiz ekranlarıyla değerlendiriyor.':'The Nokta Transfer team uses ScoutWise data and reports to assess transfer targets on air.'}</p></div>
      </article>
      <article>
        <Image src="/partners/igdir-fk.png" alt="Iğdır FK" width={76} height={76}/>
        <div><h4>Iğdır FK</h4><p>{tr?'ScoutWise ve Iğdır FK, futbol verilerini sahadaki performansla birlikte değerlendirmek için çalışıyor.':'ScoutWise works with Iğdır FK to connect football data with performance on the pitch.'}</p></div>
      </article>
    </div>
  </>;
}
