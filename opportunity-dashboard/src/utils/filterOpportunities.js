// Pure function: search AND category. Case-insensitive, trims whitespace.
// Search matches title, category and mode.
export function filterOpportunities(items, query, category) {
  const q = query.trim().toLowerCase();
  return items.filter((o) => {
    const matchesCategory = category === 'All' || o.category === category;
    const matchesText = !q || [o.title, o.category, o.mode].some((f) => f.toLowerCase().includes(q));
    return matchesCategory && matchesText;
  });
}
export const categoriesOf = (items) => ['All', ...new Set(items.map((o) => o.category))];
