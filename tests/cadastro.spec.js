const { test, expect } = require("@playwright/test");
const API = process.env.API_URL;

const headers = {
  apikey: process.env.API_KEY,
  Authorization: `Bearer ${process.env.API_KEY}`,
  "Content-Type": "application/json",
  Prefer: "return=representation",
};

test("Cadastrar user", async ({ request }) => {
  const resposta = await request.post(`${API}/usuarios`, {
    headers,
    data: { nome: "Teste", email: "email@teste.com" },
  });
  expect(resposta.status()).toBe(201);
  const corpo = await resposta.json();
  console.log(corpo);
  const idcadastro = corpo[0].id;

  const excluir = await request.delete(
    `${API}/usuarios?id=eq.${idcadastro}&select=id`,
    { headers },
  );
  expect(excluir.status()).toBe(200);
});

test("Cadastrar pedido", async ({ request }) => {
  const resposta = await request.post(`${API}/usuarios`, {
    headers,
    data: { nome: "Teste2", email: "email@teste2.com" },
  });
  expect(resposta.status()).toBe(201);
  const corpo = await resposta.json();
  const idcadastro = corpo[0].id;

  const pedido = await request.post(`${API}/pedidos`, {
    headers,
    data: {
      usuario_id: idcadastro,
      produto: "teste",
      valor: "50",
    },
  });
  expect(pedido.status()).toBe(201);
  const corpoPedido = await pedido.json();
  const idpedido = corpoPedido[0].id;

  const excluirPedido = await request.delete(
    `${API}/pedidos?id=eq.${idpedido}&select=id`,
    { headers },
  );
  expect(excluirPedido.status()).toBe(200);

  const excluirUsuario = await request.delete(
    `${API}/usuarios?id=eq.${idcadastro}&select=id`,
    { headers },
  );
  expect(excluirUsuario.status()).toBe(200);
});
