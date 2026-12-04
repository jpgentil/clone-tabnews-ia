"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

// Dispara o confete uma vez a cada carregamento da página
export default function Confetti() {
  useEffect(() => {
    confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
  }, []);
  return null;
}
