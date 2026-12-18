interface BackLinkProps {
  onClick: () => void;
  children: string;
}

/*
  "Back" control at the top of a screen. It is a <button> (not a link),
  because it changes screens inside the app instead of loading a new page.
  The arrow is hidden from screen readers so they only read the words.
*/
export function BackLink({ onClick, children }: BackLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-6 inline-flex min-h-12 items-center gap-2 font-bold text-primary underline underline-offset-4 hover:text-navy"
    >
      <span aria-hidden="true">←</span>
      {children}
    </button>
  );
}
