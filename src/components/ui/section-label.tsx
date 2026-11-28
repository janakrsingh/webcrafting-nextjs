type SectionLabelProps = {
  number: string;
  label: string;
};

export function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="section-label">
      <span className="section-label__number">{number}</span>
      <span className="section-label__rule" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
