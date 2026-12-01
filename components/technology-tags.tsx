export function TechnologyTags({ names }: { names: readonly string[] }) {
  return (
    <ul className="technology-tags" role="list">
      {names.map((name) => <li key={name}><bdi dir="ltr">{name}</bdi></li>)}
    </ul>
  );
}
