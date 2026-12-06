export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="category">Category</label>
      <select id="category" value={value} onChange={(e) => onChange(e.target.value)}>
        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  );
}
