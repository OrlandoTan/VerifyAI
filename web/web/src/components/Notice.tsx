import type { ReactNode } from 'react';

type NoticeVariant = 'info' | 'important';

interface NoticeProps {
  variant?: NoticeVariant;
  /** Optional h2 heading, so users can find the notice by heading. */
  heading?: string;
  children: ReactNode;
}

const variantClasses: Record<NoticeVariant, string> = {
  info: 'border-teal bg-notice-bg',
  important: 'border-primary bg-soft-blue',
};

/* A highlighted box for information the user should not miss. */
export function Notice({ variant = 'info', heading, children }: NoticeProps) {
  return (
    <div className={`mt-6 rounded-lg border-l-[6px] p-5 ${variantClasses[variant]}`}>
      {heading && <h2 className="mb-2 text-xl font-bold">{heading}</h2>}
      {children}
    </div>
  );
}
