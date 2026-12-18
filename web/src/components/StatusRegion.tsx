interface StatusRegionProps {
  message: string;
  /** Show the message on screen as well as announcing it. Default: true. */
  visible?: boolean;
}

/*
  Announces changes to screen-reader users without moving focus.
  The region must ALWAYS be rendered (even when empty): screen readers only
  announce text that changes inside a region that already exists.
  Same text twice in a row is not announced again, so vary the text if needed.
*/
export function StatusRegion({ message, visible = true }: StatusRegionProps) {
  return (
    <div role="status" className={visible ? 'min-h-7' : 'sr-only'}>
      {message}
    </div>
  );
}
