interface CountSummaryProps {
  items: { label: string; count: number }[];
}

/*
  Row of counts ("Disagreements 2"). The label comes BEFORE the number in the
  code, so screen readers say "Disagreements, 2" rather than a bare "2".
  Visually the number is large.
*/
export function CountSummary({ items }: CountSummaryProps) {
  return (
    <ul className="mt-4 grid gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.label}
          className="flex flex-col rounded-lg border border-border bg-white p-5"
        >
          <span className="font-bold">{item.label}</span>
          <span className="text-4xl font-bold text-primary">{item.count}</span>
        </li>
      ))}
    </ul>
  );
}
