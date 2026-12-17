import { expect, test } from "vitest";
import { URL_BASE } from "./servidor.js";

test("a home retorna 200 e mostra 'Em construção'", async () => {
  const resposta = await fetch(URL_BASE);

  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toContain("Em construção");
});

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${URL_BASE}/pagina-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
