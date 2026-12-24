# Casos de Teste — LojaQA (API + Banco de Dados)

Aplicação: https://lusophone-order-garden.lovable.app/
API: REST (PostgREST/Supabase) sobre PostgreSQL, base `/rest/v1`
Autenticação da API: header `apikey` + `Authorization: Bearer <chave>` (chave em `.env`, nunca no código)

---

## CT-01 — Cadastrar usuário e excluir pelo ID retornado

- **Objetivo:** cadastrar um usuário via API e excluir exatamente o registro criado.
- **Passos:**
  1. `POST /rest/v1/usuarios` com `{ nome: "Teste", email: "email@teste.com" }` e header `Prefer: return=representation`.
  2. Guardar o `id` do primeiro item da resposta (`corpo[0].id`).
  3. `DELETE /rest/v1/usuarios?id=eq.<id>&select=id` usando o ID guardado.
- **Resultado esperado:** criação com HTTP 201, resposta em lista com o registro criado (id, nome, email, criado_em) e exclusão com HTTP 200.
- **Resultado obtido:** aprovado.
- **Observação:** sem o header `Prefer`, a API cria mas não devolve o ID — o que inviabiliza excluir o registro depois sem uma consulta extra.

## CT-02 — Cadastrar pedido vinculado a um usuário e limpar os dados

- **Objetivo:** criar um pedido para um usuário existente e excluir os dois registros ao final, deixando o banco limpo para a próxima execução.
- **Passos:**
  1. `POST /rest/v1/usuarios` com `{ nome: "Teste2", email: "email@teste2.com" }` e header `Prefer: return=representation`.
  2. Guardar o `id` do usuário criado (`corpo[0].id`).
  3. `POST /rest/v1/pedidos` com `{ usuario_id: <id>, produto: "teste", valor: "50" }` e guardar o `id` do pedido (`corpoPedido[0].id`).
  4. `DELETE /rest/v1/pedidos?id=eq.<id do pedido>&select=id`.
  5. `DELETE /rest/v1/usuarios?id=eq.<id do usuário>&select=id`.
- **Resultado esperado:** usuário e pedido criados com HTTP 201, pedido vinculado ao usuário pelo `usuario_id`, e as duas exclusões com HTTP 200.
- **Resultado obtido:** aprovado.
- **Observação:** a ordem da limpeza importa — o pedido é excluído antes do usuário, porque usuário com pedido vinculado não pode ser excluído.

## CT-03 — Validação SQL: contadores

- **Objetivo:** conferir se os contadores do painel da aplicação batem com o banco.
- **Consulta:** `SELECT COUNT(*) FROM usuarios;` e `SELECT COUNT(*) FROM pedidos;`
- **Resultado esperado:** números iguais aos exibidos no painel de validação.
- **Resultado obtido:** aprovado.

## CT-04 — Validação SQL: pedido ligado ao usuário certo (JOIN)

- **Objetivo:** provar a integridade entre as tabelas `pedidos` e `usuarios`.
- **Consulta:** JOIN de `pedidos.usuario_id = usuarios.id`, exibindo nome do usuário, produto, valor e status.
- **Resultado esperado:** cada pedido aparece com o nome do usuário correto.
- **Resultado obtido:** aprovado.

## CT-05 — Validação SQL: email único

- **Objetivo:** provar que não existe email duplicado na tabela de usuários.
- **Consulta:** `GROUP BY email HAVING COUNT(*) > 1`.
- **Resultado esperado:** resultado vazio.
- **Resultado obtido:** aprovado.

---

## Resumo

5 casos executados e aprovados: 2 automatizados via API (Playwright) e 3 validações diretas no banco com SQL.
