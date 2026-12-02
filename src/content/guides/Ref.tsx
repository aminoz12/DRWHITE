// Numbered citation pointing at the guide's source list: <Ref n={2} /> → [2].
export function Ref({ n }: { n: number | number[] }) {
  const ids = Array.isArray(n) ? n : [n];
  return (
    <sup className="guide-ref">
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 && ','}
          <a href={`#source-${id}`} aria-label={`Source ${id}`}>
            [{id}]
          </a>
        </span>
      ))}
    </sup>
  );
}
