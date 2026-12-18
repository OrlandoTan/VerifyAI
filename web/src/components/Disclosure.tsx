import type { ReactNode } from 'react';

interface DisclosureProps {
  summary: string;
  children: ReactNode;
}

/*
  Show/hide section built on the native <details> element, so keyboard and
  screen-reader support ("collapsed"/"expanded") comes for free.
*/
export function Disclosure({ summary, children }: DisclosureProps) {
  return (
    <details className="group mt-6 rounded-lg border border-input-border bg-white">
      <summary className="flex min-h-12 cursor-pointer items-center gap-3 px-5 py-3 font-bold text-primary">
        <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-90">
          ▶
        </span>
        {summary}
      </summary>
      <div className="border-t border-border px-5 pt-2 pb-5">{children}</div>
    </details>
  );
}
