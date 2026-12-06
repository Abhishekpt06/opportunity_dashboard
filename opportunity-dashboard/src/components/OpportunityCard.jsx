// Stateless. Knows nothing about storage or the rest of the list.
export default function OpportunityCard({ opportunity: o, isSaved, onToggleSave, onOpen }) {
  return (
    <article className="card">
      <h3>{o.title}</h3>
      <p className="meta">{o.category} · {o.mode} · {o.days} days</p>
      <div className="actions">
        <button type="button" data-open-id={o.id} onClick={() => onOpen(o.id)} aria-label={`View details for ${o.title}`}>View details</button>
        <button type="button" className={isSaved ? 'saved' : ''} aria-pressed={isSaved}
          aria-label={`Save ${o.title}`} onClick={() => onToggleSave(o.id)}>
          {isSaved ? 'Saved' : 'Save'}
        </button>
      </div>
    </article>
  );
}
