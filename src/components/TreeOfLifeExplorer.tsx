import { useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { APP_IMAGES } from '../data/assets';
import { getRouteHref, shouldInterceptNavigationClick } from '../lib/routing';
import type { LocaleBundle, RouteId } from '../types';

interface TreeOfLifeExplorerProps {
  t: LocaleBundle;
  onNavigate: (route: RouteId) => void;
}

export function TreeOfLifeExplorer({ t, onNavigate }: TreeOfLifeExplorerProps) {
  const tr = t.tree;
  const [selected, setSelected] = useState<{ branchIdx: number; leafIdx: number } | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const selectedBranch = selected !== null ? tr.branches[selected.branchIdx] : null;
  const selectedLeaf =
    selected !== null && selectedBranch ? selectedBranch.leaves[selected.leafIdx] : null;

  const handleSelect = (branchIdx: number, leafIdx: number) => {
    setSelected({ branchIdx, leafIdx });
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleLinkClick = (route: RouteId) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (!shouldInterceptNavigationClick(event)) return;
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <>
      <nav className="breadcrumb container view-enter" aria-label="Breadcrumb">
        <ol>
          <li>
            <a
              href={getRouteHref('home')}
              onClick={handleLinkClick('home')}
            >
              {t.sharedTopic.homeCrumb}
            </a>
          </li>
          <li>
            <span>{tr.crumb}</span>
          </li>
        </ol>
      </nav>

      <section className="services-intro view-enter">
        <span className="eyebrow">{tr.eyebrow}</span>
        <h1>{tr.h1}</h1>
        <p>{tr.lead}</p>
      </section>

      <div className="tree-wrap view-enter">
        <div className="tree-key">
          <i aria-hidden="true" />
          <span>{tr.key}</span>
        </div>

        <div className="tree-root">
          <div className="tree-emblem">
            <img alt={t.brand} src={APP_IMAGES.mandala} />
          </div>
          <div>
            <h2>{tr.rootTitle}</h2>
            <p>{tr.rootSub}</p>
          </div>
        </div>

        <div className="branch-grid">
          {tr.branches.map((branch, bi) => {
            const branchNum = Number(branch.num);
            return (
              <div key={branch.num} className={`tree-branch branch-${branchNum}`}>
                <div className="branch-heading">
                  <span className="branch-number">{branchNum}</span>
                  <div>
                    <h2>
                      <a
                        href={getRouteHref(branch.route)}
                        onClick={handleLinkClick(branch.route)}
                      >
                        {branch.title}
                      </a>
                    </h2>
                    <p>{branch.desc}</p>
                  </div>
                </div>
                <div className="branch-leaves">
                  {branch.leaves.map((leaf, li) => {
                    const isPressed =
                      selected?.branchIdx === bi && selected?.leafIdx === li;
                    return (
                      <button
                        key={leaf.label}
                        type="button"
                        className="leaf"
                        aria-pressed={isPressed}
                        onClick={() => handleSelect(bi, li)}
                      >
                        {leaf.label} ↗
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div
          ref={panelRef}
          id="topic-panel"
          className={`topic-panel${selectedLeaf ? ' visible' : ''}`}
          aria-live="polite"
        >
          <div className="panel-top">
            <div>
              <span className="panel-kicker">{tr.kicker}</span>
              <h2>{selectedLeaf ? selectedLeaf.label : tr.defaultTitle}</h2>
              <p className="panel-intro">{tr.defaultIntro}</p>
            </div>
            <button
              type="button"
              className="panel-close"
              aria-label={t.close}
              onClick={() => setSelected(null)}
            >
              &times;
            </button>
          </div>

          <div className="panel-grid">
            <div className="panel-col">
              <h3>{tr.col1Title}</h3>
              <ul>
                {selectedLeaf?.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="panel-col">
              <h3>{tr.col2Title}</h3>
              <p>{tr.col2Text}</p>
              {selectedBranch && (
                <a
                  className="panel-link"
                  href={getRouteHref(selectedBranch.route)}
                  onClick={handleLinkClick(selectedBranch.route)}
                >
                  {tr.fullLink} {t.dir === 'rtl' ? '←' : '↗'}
                </a>
              )}
            </div>
          </div>

          <p className="method-note">{tr.methodNote}</p>
        </div>

        <div className="start-card">
          <div>
            <h2>{tr.startH2}</h2>
            <p>{tr.startP}</p>
          </div>
          <a
            className="btn"
            href={getRouteHref('contact')}
            onClick={handleLinkClick('contact')}
          >
            {tr.startBtn}
          </a>
        </div>
      </div>
    </>
  );
}
