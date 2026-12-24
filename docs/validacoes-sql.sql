-- ============================================================
-- Validações SQL — LojaQA
-- Banco: PostgreSQL (Supabase/Lovable Cloud)
-- Objetivo: provar, direto no banco, que os dados criados e
-- excluídos pelos testes de API estão íntegros.
-- ============================================================

-- ------------------------------------------------------------
-- 1. Visão geral das tabelas
-- ------------------------------------------------------------
SELECT * FROM usuarios;
SELECT * FROM pedidos;

-- ------------------------------------------------------------
-- 2. Contadores (conferir com o painel de validação da loja)
-- COUNT(*) conta quantas linhas existem na tabela.
-- ------------------------------------------------------------
SELECT COUNT(*) FROM usuarios;
SELECT COUNT(*) FROM pedidos;

-- ------------------------------------------------------------
-- 3. Pedidos com o nome do dono (JOIN entre tabelas)
-- A tabela pedidos só guarda o usuario_id (um número).
-- O JOIN cruza esse número com a tabela usuarios para mostrar
-- o nome de verdade — prova que o pedido foi gravado ligado
-- ao usuário certo.
-- ------------------------------------------------------------
SELECT pedidos.id, usuarios.nome, pedidos.produto, pedidos.valor, pedidos.status
FROM pedidos
JOIN usuarios ON pedidos.usuario_id = usuarios.id;

-- ------------------------------------------------------------
-- 4. Email duplicado não pode existir
-- Agrupa por email e só mostra quem aparece mais de uma vez.
-- Resultado esperado: VAZIO (regra de email único valendo
-- no banco, não só na tela).
-- ------------------------------------------------------------
SELECT email, COUNT(*) FROM usuarios
GROUP BY email
HAVING COUNT(*) > 1;

-- ------------------------------------------------------------