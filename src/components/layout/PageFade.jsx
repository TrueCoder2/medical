'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

let navigated = false;

function Fade({ children }) {
  // The first page is shown straight away. Later pages fade in.
  const [fade] = useState(() => navigated);
  useEffect(() => {
    navigated = true;
  }, []);
  return <div className={fade ? 'animate-fade' : undefined}>{children}</div>;
}

export default function PageFade({ children }) {
  return <Fade key={usePathname()}>{children}</Fade>;
}
