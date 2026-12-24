# 🛒 LojaQA — Testes de API e Validação em Banco de Dados

Projeto de portfólio de QA: testes automatizados de API com Playwright e validação de integridade em banco de dados PostgreSQL com SQL, sobre uma lojinha de testes (usuários e pedidos) publicada no Lovable.

**Aplicação testada:** https://lusophone-order-garden.lovable.app/

## 🎯 O que este projeto prova

- Testes de API REST com Playwright (`request`), sem depender da tela
- Captura de requisições reais no DevTools (Network) antes de escrever qualquer teste
- Uso do header `Prefer: return=representation` para receber o registro criado (com ID) na resposta da criação
- Exclusão de registros pelo ID retornado, usando filtro do PostgREST (`?id=eq.<id>`)
- Validação de integridade no banco: conferir com SQL se o que a API criou realmente gravou, e se o que excluiu realmente saiu
- Consultas SQL de validação: `COUNT`, `JOIN` entre tabelas e conferência de unicidade com `GROUP BY` + `HAVING`
- Segredos fora do código: URL da API e chave ficam em `.env` (nunca commitados)

## 🧪 Casos cobertos

| Caso                        | O que valida                                                                            |
| --------------------------- | --------------------------------------------------------------------------------------- |
| Cadastrar usuário e excluir | Cadastro via API retorna o registro com ID; exclusão pelo ID retornado                  |
| Cadastrar pedido e limpar   | Pedido vinculado ao usuário pelo `usuario_id`; exclusão do pedido e do usuário ao final |
| Validação SQL — contadores  | `COUNT(*)` de usuários e pedidos confere com o painel da aplicação                      |
| Validação SQL — JOIN        | Pedido aparece ligado ao usuário certo (nome, produto, valor, status)                   |
| Validação SQL — email único | Nenhum email duplicado na tabela de usuários                                            |

Detalhes de cada caso em [`docs/casos-de-teste.md`](docs/casos-de-teste.md) e as consultas em [`docs/validacoes-sql.sql`](docs/validacoes-sql.sql).

## 🛠️ Tecnologias

- Playwright (testes de API com `request`)
- JavaScript (CommonJS)
- PostgreSQL via Supabase/PostgREST (API REST sobre o banco)
- dotenv (variáveis de ambiente)

## ▶️ Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Crie um arquivo `.env` na raiz do projeto:

```
API_URL=<url-base-da-api>/rest/v1
API_KEY=<chave-da-api>
```

3. Rode os testes:

```bash
npx playwright test
```

4. Veja o relatório:

```bash
npx playwright show-report
```

## 📁 Estrutura

```
tests/                  testes de API (Playwright)
docs/casos-de-teste.md  casos documentados com resultado esperado
docs/validacoes-sql.sql consultas SQL de validação comentadas
playwright.config.js    configuração (workers: 1, retries: 0, relatório HTML)
.env                    segredos locais (não commitado)
```

## 🔍 Decisões técnicas

- **`workers: 1`** — os testes mexem no mesmo banco; rodar em série evita um teste apagar o dado do outro.
- **`retries: 0`** — se falhar, falhou; nada de tentar de novo escondendo erro.
- **ID nunca escrito na mão** — o teste usa o ID que a própria API devolve na criação. ID fixo quebraria na segunda execução.
- **Validação no banco com SQL** — além dos testes de API, as consultas em `docs/validacoes-sql.sql` conferem contadores, integridade entre tabelas (JOIN) e unicidade de email direto no PostgreSQL.

## 📸 Evidências das validações SQL

### Contadores

![COUNT de usuários](docs/evidencias/validacao-contadores-usuarios.png)
![COUNT de pedidos](docs/evidencias/validacao-contadores-pedidos.png)

### JOIN entre pedidos e usuários

![Pedidos com o nome do usuário](docs/evidencias/validacao-join.png)

### Email único

![Nenhum email duplicado](docs/evidencias/validacao-email-unico.png)
