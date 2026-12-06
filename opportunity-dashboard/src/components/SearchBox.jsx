export default function SearchBox({ value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="search">Search opportunities</label>
      <input id="search" type="search" value={value} onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. website, remote" autoComplete="off" />
    </div>
  );
}
