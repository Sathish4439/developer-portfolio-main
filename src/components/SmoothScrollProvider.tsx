"use client";

import { useEffect, useState } from "react";
import useSmoothScroll from "../hooks/useSmoothScroll";

function SmoothScrollRunner() {
  useSmoothScroll();
  return null;
}

export const SmoothScrollProvider = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return ready ? <SmoothScrollRunner /> : null;
};

export default SmoothScrollProvider;
