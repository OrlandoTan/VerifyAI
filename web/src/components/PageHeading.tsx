import { useEffect, useRef } from 'react';

interface PageHeadingProps {
  children: string;
  focusOnMount?: boolean;
}

export function PageHeading({ children, focusOnMount = false }: PageHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = `${children} – VerifyAI`;
  }, [children]);

  useEffect(() => {
    const heading = headingRef.current;
    if (!focusOnMount || !heading) return;

    heading.setAttribute('tabindex', '-1');
    heading.focus();

    const removeTabIndex = () => heading.removeAttribute('tabindex');
    heading.addEventListener('blur', removeTabIndex, { once: true });

    return () => heading.removeEventListener('blur', removeTabIndex);
  }, [focusOnMount]);

  return (
    <h1 ref={headingRef} className="text-3xl font-bold focus:outline-none">
      {children}
    </h1>
  );
}