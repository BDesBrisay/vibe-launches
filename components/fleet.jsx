import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  InstrumentMap,
  LcarsStrip,
  LcarsSurface,
  Panel,
  Readout,
  ReadoutGrid,
  RegisterHeader,
  StationRail,
} from 'asteria-lcars-classic';
import { fetchStars, rankProjects } from './fleet-order.js';
import { drawSector, sectorPosition } from './sector-chart.js';

const tones = ['amber', 'violet', 'cyan', 'coral'];
const toneAt = (index) => tones[index % tones.length];
const pad = (number) => String(number).padStart(2, '0');
const starLabel = (count) => `${count} ${count === 1 ? 'star' : 'stars'}`;

export function stardate(date) {
  const year = date.getUTCFullYear();
  const day = (date - Date.UTC(year, 0, 1)) / 864e5;
  return `${year}.${String(Math.floor(day) + 1).padStart(3, '0')}`;
}

export function Fleet({ projects, stars: builtStars, date }) {
  const [stars, setStars] = useState(builtStars);
  const [today, setToday] = useState(date);
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    setToday(stardate(new Date()));
    // The page already shows the counts from the last build, so a failed refresh changes nothing.
    fetchStars().then((live) => setStars((built) => ({ ...built, ...live })), () => {});
  }, []);

  const ranked = useMemo(() => rankProjects(projects, stars), [projects, stars]);
  const activeIndex = Math.max(0, ranked.findIndex((project) => project.id === picked));
  const active = ranked[activeIndex];
  const total = ranked.reduce((sum, project) => sum + project.stars, 0);
  const starKey = ranked.map((project) => project.stars).join();
  const draw = useCallback(
    (context, width, height) => drawSector(context, width, height, starKey.split(',').map(Number), activeIndex),
    [starKey, activeIndex],
  );

  return (
    <LcarsSurface appearance="bridge" className="fleet">
      <RegisterHeader
        identifier="LCARS"
        title="Bryce DesBrisay"
        entries={[
          { label: 'Projects', value: String(ranked.length) },
          { label: 'GitHub stars', value: String(total) },
          { label: 'Stardate', value: today },
        ]}
      />
      <div className="fleet-frame">
        <StationRail
          active={active.id}
          onSelect={setPicked}
          stations={ranked.map((project, index) => ({
            id: project.id,
            label: project.name,
            icon: <small aria-hidden="true">{pad(index + 1)}</small>,
            tone: toneAt(index),
          }))}
          footer={<><i data-tone="violet" /><i data-tone="coral" /><i data-tone="cyan" /><i data-tone="amber" /></>}
        />
        <main>
          <LcarsStrip
            className="fleet-band"
            segments={[{ tone: 'amber', weight: 12 }, { tone: 'violet', weight: 3 }, { tone: 'coral', weight: 2 }, { tone: 'cyan' }]}
          />
          <div className="fleet-title">
            <p>Apps, tools and games I’ve built. Pick one and try it.</p>
            <h1>Vibe Projects</h1>
          </div>

          <section className="viewer" aria-label="Main viewer" data-tone={toneAt(activeIndex)}>
            <div className="screen">
              {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => (
                <i key={corner} className="lcars-classic-corner" data-corner={corner} aria-hidden="true" />
              ))}
              <a href={active.href} tabIndex={-1} aria-hidden="true">
                <img key={active.id} src={`assets/${active.image}.webp`} alt="" width="1200" height="627" />
              </a>
            </div>
            <div className="brief" aria-live="polite">
              <p className="kind">{active.label}</p>
              <h2>{active.name}</h2>
              <p>{active.description}</p>
              <ReadoutGrid>
                <Readout label="GitHub stars" value={active.stars} tone={toneAt(activeIndex)} />
                <Readout label="Rank" value={pad(activeIndex + 1)} unit={`of ${ranked.length}`} tone="violet" />
              </ReadoutGrid>
              <div className="orders">
                <a className="lcars-classic-button" data-variant="solid" data-tone="amber" href={active.href}>{active.cta}</a>
                <a className="lcars-classic-button" data-tone="violet" href={active.source}>View source</a>
              </div>
            </div>
          </section>

          <div className="lower">
            <Panel title="All projects" tone="amber" className="registry">
              <ol>
                {ranked.map((project, index) => (
                  <li key={project.id} data-tone={toneAt(index)}>
                    <a href={project.href}>
                      <span className="rank" aria-hidden="true">{pad(index + 1)}</span>
                      <span className="entry"><strong>{project.name}</strong><span>{project.short}</span></span>
                      <span className="stars" aria-label={starLabel(project.stars)}><span aria-hidden="true">★ {project.stars}</span></span>
                    </a>
                  </li>
                ))}
              </ol>
            </Panel>
            <Panel title="Star chart" tone="cyan" className="chart">
              <div className="scope">
                <InstrumentMap
                  label="Star chart. Projects with more GitHub stars sit closer to the centre."
                  aspectRatio={1}
                  draw={draw}
                  value={active.id}
                  onSelect={setPicked}
                  points={ranked.map((project, index) => ({
                    id: project.id,
                    label: project.name,
                    tone: toneAt(index),
                    ...sectorPosition(index, ranked.length),
                  }))}
                />
                <i className="sweep" aria-hidden="true" />
              </div>
              <p className="lock" data-tone={toneAt(activeIndex)}>
                <strong>{active.name}</strong> <span>{starLabel(active.stars)}</span>
              </p>
              <p className="note">More stars, closer to the core.</p>
            </Panel>
          </div>
        </main>
      </div>
      <footer className="fleet-foot">
        <i aria-hidden="true" />
        <nav aria-label="Elsewhere">
          <a href="https://bdesbrisay.github.io/projects/">Project archive</a>
          <a href="https://github.com/BDesBrisay">GitHub</a>
          <a href="asteria-lcars/">Built with Asteria LCARS</a>
        </nav>
        <LcarsStrip segments={[{ tone: 'violet', weight: 9 }, { tone: 'cyan', weight: 3 }, { tone: 'amber', weight: 2 }, { tone: 'coral' }]} />
      </footer>
    </LcarsSurface>
  );
}
