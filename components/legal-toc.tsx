export type TocItem = {
  id: string;
  label: string;
};

export function LegalToc({ items }: { items: TocItem[] }) {
  return (
    <nav className="legal-toc" aria-label="On this page">
      <p className="legal-toc-label">On this page</p>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>{item.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
