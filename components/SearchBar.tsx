
type Props = {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
}

export default function SearchBar({ value, onChange, onSubmit }: Props) {
  return (
    <div className="search">
      <input
        aria-label="search-city"
        placeholder="Search city (e.g., London)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
      />
      <button onClick={onSubmit}>Search</button>
    </div>
  )
}
