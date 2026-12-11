"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carregada sob demanda para não pesar no carregamento inicial
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

// Confete caindo do topo da página, uma vez a cada carregamento
export default function Confetti() {
  const [tamanho, setTamanho] = useState(null);

  if (typeof window === "undefined") return null;

  useEffect(() => {
    // Respeita quem pediu ao sistema para reduzir animações
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ width: innerWidth, height: innerHeight });
    atualizar();
    addEventListener("resize", atualizar);
    return () => removeEventListener("resize", atualizar);
  }, []);

  if (!tamanho) return null;

  return (
    <ReactConfetti
      {...tamanho}
      numberOfPieces={800}
      tweenDuration={1500}
      recycle={false}
      style={{ position: "fixed", pointerEvents: "none" }}
    />
  );
}
