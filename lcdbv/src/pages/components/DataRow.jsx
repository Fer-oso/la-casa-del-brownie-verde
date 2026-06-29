export const DataRow = ({ label, value }) => (
  <div className="flex justify-between items-start py-2 border-b border-dashed border-brand-lime/10 last:border-0 gap-3">
    <span className="text-brand-cream/60 shrink-0">{label}</span>
    <span className="text-brand-cream font-semibold text-right wrap-break-word">
      {value}
    </span>
  </div>
);
