import { useEffect, useRef } from 'react';
export default function OpportunityDetail({ opportunity: o, isSaved, onToggleSave, onBack }) {
  const headingRef = useRef(null);
  useEffect(() => { headingRef.current?.focus(); }, []); // move focus to the new view
  return (
    <section aria-labelledby="detail-title" className="detail">
      <button type="button" onClick={onBack}>Back to list</button>
      <h2 id="detail-title" tabIndex={-1} ref={headingRef}>{o.title}</h2>
      <dl>
        <dt>Category</dt><dd>{o.category}</dd>
        <dt>Mode</dt><dd>{o.mode}</dd>
        <dt>Duration</dt><dd>{o.days} days</dd>
      </dl>
      <button type="button" className={isSaved ? 'saved' : ''} aria-pressed={isSaved}
        aria-label={`Save ${o.title}`} onClick={() => onToggleSave(o.id)}>
        {isSaved ? 'Saved' : 'Save'}
      </button>
    </section>
  );
}
