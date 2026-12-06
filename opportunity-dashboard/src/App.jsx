import { useState } from 'react';
import { OPPORTUNITIES } from './data.js';
import { filterOpportunities, categoriesOf } from './utils/filterOpportunities.js';
import { useSavedIds } from './hooks/useSavedIds.js';
import SearchBox from './components/SearchBox.jsx';
import CategoryFilter from './components/CategoryFilter.jsx';
import OpportunityCard from './components/OpportunityCard.jsx';
import OpportunityDetail from './components/OpportunityDetail.jsx';

const CATEGORIES = categoriesOf(OPPORTUNITIES);

// App owns all shared state on purpose: query + category (read by the list and the count),
// savedIds (read by list and detail), selectedId (switches views).
export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(null);
  const [savedIds, toggleSave] = useSavedIds();
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const closeDetail = () => {
    const id = selectedId;
    setSelectedId(null);
    setTimeout(() => document.querySelector(`[data-open-id="${id}"]`)?.focus(), 0); // restore focus
  };

  const selected = OPPORTUNITIES.find((o) => o.id === selectedId);
  let results = filterOpportunities(OPPORTUNITIES, query, category);
  if (showSavedOnly) results = results.filter((o) => savedIds.includes(o.id));

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header><h1>Opportunity Board</h1></header>
      <main id="main">
        {selected ? (
          <OpportunityDetail opportunity={selected} isSaved={savedIds.includes(selected.id)}
            onToggleSave={toggleSave} onBack={closeDetail} />
        ) : (
          <>
            <div className="filters" role="search">
              <SearchBox value={query} onChange={setQuery} />
              <CategoryFilter categories={CATEGORIES} value={category} onChange={setCategory} />
              <label className="check">
                <input type="checkbox" checked={showSavedOnly} onChange={(e) => setShowSavedOnly(e.target.checked)} />
                Saved only ({savedIds.length})
              </label>
            </div>
            <p role="status" aria-live="polite" className="count">
              {results.length} {results.length === 1 ? 'opportunity' : 'opportunities'} shown
            </p>
            {results.length === 0 ? (
              <p className="empty">No opportunities match. Clear the search, choose “All” categories, or turn off “Saved only”.</p>
            ) : (
              <ul className="grid">
                {results.map((o) => (
                  <li key={o.id}>
                    <OpportunityCard opportunity={o} isSaved={savedIds.includes(o.id)}
                      onToggleSave={toggleSave} onOpen={setSelectedId} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </main>
    </>
  );
}
