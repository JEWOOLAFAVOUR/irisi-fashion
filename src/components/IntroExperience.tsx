"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import IntroLoader from "@/components/IntroLoader";

export default function IntroExperience() {
  const pathname = usePathname();
  const [hasCompletedIntro, setHasCompletedIntro] = useState(false);

  if (pathname !== "/" || hasCompletedIntro) {
    return null;
  }

  return <IntroLoader onComplete={() => setHasCompletedIntro(true)} />;
}
