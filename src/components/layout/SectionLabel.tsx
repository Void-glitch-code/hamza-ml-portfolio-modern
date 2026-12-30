export function SectionLabel({ n, text, right }: { n: string; text: string; right?: string }) {
  return (
    <div className="section-label chapter-label">
      <span className="chapter-label-main">
        <i>{n}</i>
        <span>{text}</span>
      </span>
      {right && <span className="chapter-label-right">{right}</span>}
    </div>
  );
}
