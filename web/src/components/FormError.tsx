interface FormErrorProps {
  /** Must match the aria-describedby of the field it belongs to. */
  id: string;
  children: string;
}

/*
  Error message under a form field. The field must point to it with
  aria-describedby and set aria-invalid, so screen readers read the error
  when the field gets focus. "Error:" is written out, so the meaning does not
  depend on colour.
*/
export function FormError({ id, children }: FormErrorProps) {
  return (
    <p id={id} className="mt-2 font-bold text-error">
      Error: {children}
    </p>
  );
}
