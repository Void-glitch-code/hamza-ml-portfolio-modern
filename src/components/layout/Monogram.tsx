/** HU monogram: shared centre stem with a red square. */
export function Monogram({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" role="img" aria-label="Hamza Uzzaman">
      <path fill="#f7f5f0" d="M10 28H22V45H42V28H54V60Q54 67 61 67H67Q74 67 74 60V28H86V62Q86 78 70 78H58Q42 78 42 62V57H22V78H10Z" />
      <path fill="#e5322d" d="M42 14H54V25H42Z" />
    </svg>
  );
}
