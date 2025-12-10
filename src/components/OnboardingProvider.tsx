"use client";

import { useEffect, useState } from "react";
import { OnboardingModal } from "./OnboardingModal";

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("onboardingSeen");
    if (!seen) {
      setShow(true);
      localStorage.setItem("onboardingSeen", "true");
    }
  }, []);

  return (
    <>
      {show && <OnboardingModal onClose={() => setShow(false)} />}
      {children}
    </>
  );
}
