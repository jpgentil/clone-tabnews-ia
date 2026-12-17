import { expect, test } from "vitest";
import { URL_BASE } from "../../servidor.js";

test("GET /api/v1/status retorna a hora atual e os dados do banco", async () => {
  const antes = Date.now();
  const resposta = await fetch(`${URL_BASE}/api/v1/status`);
  const depois = Date.now();

  expect(resposta.status).toBe(200);

  const { updated_at, dependencies } = await resposta.json();

  // A hora é a da requisição, e não a do build
  expect(new Date(updated_at).toISOString()).toBe(updated_at);
  expect(Date.parse(updated_at)).toBeGreaterThanOrEqual(antes);
  expect(Date.parse(updated_at)).toBeLessThanOrEqual(depois);

  const { version, max_connections, opened_connections } =
    dependencies.database;
  expect(version).toBe("19.0");
  expect(max_connections).toBe(100);
  expect(opened_connections).toBeGreaterThanOrEqual(1);
  expect(opened_connections).toBeLessThanOrEqual(max_connections);
});
