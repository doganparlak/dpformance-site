import { useState } from 'react';
import { getStrings, type Lang } from './i18n';

export default function WorksSection({ lang }: { lang: Lang }) {
  const w = getStrings(lang).works;
  const [filter, setFilter] = useState('all');
  const { uefa, fifa, academic, independent } = w.items;
  const rows = [
    { group: 'uefa', item: uefa.operations },
    { group: 'uefa', item: uefa.workload },
    { group: 'uefa', item: uefa.tech },
    { group: 'fifa', item: fifa.efi },
    { group: 'academic', item: academic.shapeGraphs, href: 'https://www.nature.com/articles/s44260-025-00047-x', label: w.readMore },
    { group: 'academic', item: academic.clustering },
    { group: 'independent', item: independent.cornerKicks },
  ] as const;
  const groups = { all: lang === 'tr' ? 'Tümü' : 'All', ...w.tabs };
  return <>
    <p className="lead">{w.subtitle}</p>
    <div className="filters" role="group" aria-label={w.title}>
      {Object.entries(groups).map(([key, label]) =>
        <button key={key} aria-pressed={key===filter} onClick={()=>setFilter(key)}>{label}</button>)}
    </div>
    <div aria-live="polite">
      {rows.filter(r=>filter==='all'||filter===r.group).map(row=>
        <article className="work" key={row.item.title}>
          <small>{w.tabs[row.group]}</small>
          <div><h3>{row.item.title}</h3><p>{row.item.p1}</p></div>
          {'duration' in row.item && <small>{row.item.duration}</small>}
          {'href' in row && <a className="inlineLink" href={row.href} target="_blank" rel="noopener noreferrer">{row.label}</a>}
        </article>)}
    </div>
  </>;
}
