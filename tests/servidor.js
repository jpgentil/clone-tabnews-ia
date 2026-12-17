import { spawn } from "node:child_process";

// Porta diferente da 3000 para não conflitar com o `npm run dev`
const PORTA = 3001;
export const URL_BASE = `http://localhost:${PORTA}`;

// Inicia o build de produção (`next start`) e espera responder
export default async function iniciarServidor() {
  // O `next start` não lê o .env.development; o servidor herda estas variáveis
  process.loadEnvFile(".env.development");

  const servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(PORTA)],
    { stdio: "inherit" },
  );

  const saiu = new Promise((_, rejeitar) =>
    servidor.once("exit", (codigo) =>
      rejeitar(new Error(`O servidor saiu antes de responder (${codigo})`)),
    ),
  );

  await Promise.race([esperarResponder(), saiu]);

  // Executado pelo Vitest no fim: desliga o servidor
  return () => {
    servidor.removeAllListeners("exit");
    servidor.kill();
  };
}

async function esperarResponder() {
  const limite = Date.now() + 30_000;
  while (Date.now() < limite) {
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }
  throw new Error(`O servidor não respondeu em ${URL_BASE}`);
}
