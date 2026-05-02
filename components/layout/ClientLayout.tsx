"use client";

import { useState } from "react";
import SplitLoader from "@/components/ui/SplitLoader";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isLoaderDone, setIsLoaderDone] = useState(false);

  return (
    <>
      <SplitLoader onComplete={() => setIsLoaderDone(true)} />
      <div data-loader-done={isLoaderDone}>
        {children}
      </div>
    </>
  );
}
