"use client";

import { usePathname } from "next/navigation";

// Pages with their own closing call to action skip the "Fancy a pint of this?" prefooter.
const hiddenOn = ["/pub-website-study"];

export default function FooterCta({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (hiddenOn.includes(pathname)) return null;
  return <>{children}</>;
}
