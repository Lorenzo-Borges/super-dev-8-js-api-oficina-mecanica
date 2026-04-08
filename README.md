# Domínio: Mecânica

API REST para o domínio de mecânica automotiva. Cada par de alunos implementa dois CRUDs: um **simples** (entidade base) e um **avançado** (com relacionamento FK para o CRUD simples do mesmo par).

**Swagger (documentação interativa):** https://api.franciscosensaulas.com/swagger/mecanica

**Base URL:** `https://api.franciscosensaulas.com/api/v1/mecanica`

---

## Aluno 1

### CRUD Simples: Veículos

Cadastro dos veículos atendidos pela mecânica.

**Rota base:** `/api/v1/mecanica/veiculos`

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/veiculos` | Lista todos os veículos |
| `GET` | `/veiculos/{id}` | Busca um veículo pelo ID |
| `POST` | `/veiculos` | Cadastra um novo veículo |
| `PUT` | `/veiculos/{id}` | Atualiza um veículo existente |
| `DELETE` | `/veiculos/{id}` | Remove um veículo |

**Campos:**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | número | — | Gerado automaticamente |
| `marca` | texto | sim | Marca do veículo (ex: Toyota) |
| `modelo` | texto | sim | Modelo do veículo (ex: Corolla) |

**Exemplo — POST `/veiculos`:**
```json
{
  "marca": "Toyota",
  "modelo": "Corolla"
}
```

**Exemplo — resposta:**
```json
{
  "id": 1,
  "marca": "Toyota",
  "modelo": "Corolla"
}
```

---

### CRUD Avançado: Serviços *(FK → Veículo)*

Serviços executados nos veículos.

**Rota base:** `/api/v1/mecanica/servicos`

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/servicos` | Lista todos os serviços (inclui dados do veículo) |
| `GET` | `/servicos/{id}` | Busca um serviço pelo ID (inclui dados do veículo) |
| `POST` | `/servicos` | Cadastra um novo serviço |
| `PUT` | `/servicos/{id}` | Atualiza um serviço existente |
| `DELETE` | `/servicos/{id}` | Remove um serviço |

**Campos:**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | número | — | Gerado automaticamente |
| `descricao` | texto | sim | Descrição do serviço realizado |
| `dataServico` | data/hora | sim | Data do serviço (ISO 8601) |
| `veiculoId` | número | não | ID do veículo relacionado |
| `veiculo` | objeto | — | Dados completos do veículo (somente na resposta) |

**Exemplo — POST `/servicos`:**
```json
{
  "descricao": "Troca de óleo e filtro",
  "dataServico": "2026-04-02T09:00:00",
  "veiculoId": 1
}
```

**Exemplo — resposta GET:**
```json
{
  "id": 1,
  "descricao": "Troca de óleo e filtro",
  "dataServico": "2026-04-02T09:00:00",
  "veiculoId": 1,
  "veiculo": {
    "id": 1,
    "marca": "Toyota",
    "modelo": "Corolla"
  }
}
```

> **Dica:** cadastre primeiro um veículo e use o `id` retornado como `veiculoId` ao cadastrar o serviço.

---

## Aluno 2

### CRUD Simples: Peças

Peças disponíveis em estoque na mecânica.

**Rota base:** `/api/v1/mecanica/pecas`

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/pecas` | Lista todas as peças |
| `GET` | `/pecas/{id}` | Busca uma peça pelo ID |
| `POST` | `/pecas` | Cadastra uma nova peça |
| `PUT` | `/pecas/{id}` | Atualiza uma peça existente |
| `DELETE` | `/pecas/{id}` | Remove uma peça |

**Campos:**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | número | — | Gerado automaticamente |
| `nome` | texto | sim | Nome da peça |
| `codigo` | texto | sim | Código de referência da peça |

**Exemplo — POST `/pecas`:**
```json
{
  "nome": "Filtro de Óleo",
  "codigo": "FO-1234"
}
```

---

### CRUD Avançado: Estoque *(FK → Peça)*

Controle de quantidade e preço das peças em estoque.

**Rota base:** `/api/v1/mecanica/estoques`

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/estoques` | Lista todos os estoques (inclui dados da peça) |
| `GET` | `/estoques/{id}` | Busca um estoque pelo ID (inclui dados da peça) |
| `POST` | `/estoques` | Cadastra um registro de estoque |
| `PUT` | `/estoques/{id}` | Atualiza um registro de estoque |
| `DELETE` | `/estoques/{id}` | Remove um registro de estoque |

**Campos:**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | número | — | Gerado automaticamente |
| `quantidade` | número | sim | Quantidade disponível |
| `preco` | decimal | sim | Preço unitário da peça |
| `pecaId` | número | não | ID da peça relacionada |
| `peca` | objeto | — | Dados completos da peça (somente na resposta) |

**Exemplo — POST `/estoques`:**
```json
{
  "quantidade": 50,
  "preco": 35.90,
  "pecaId": 1
}
```

---

## Aluno 3

### CRUD Simples: Clientes

Clientes cadastrados na mecânica.

**Rota base:** `/api/v1/mecanica/clientes`

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/clientes` | Lista todos os clientes |
| `GET` | `/clientes/{id}` | Busca um cliente pelo ID |
| `POST` | `/clientes` | Cadastra um novo cliente |
| `PUT` | `/clientes/{id}` | Atualiza um cliente existente |
| `DELETE` | `/clientes/{id}` | Remove um cliente |

**Campos:**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | número | — | Gerado automaticamente |
| `nome` | texto | sim | Nome completo do cliente |
| `telefone` | texto | sim | Telefone para contato |

**Exemplo — POST `/clientes`:**
```json
{
  "nome": "Ana Paula Souza",
  "telefone": "(41) 98888-1234"
}
```

---

### CRUD Avançado: Agendamentos *(FK → Cliente)*

Agendamentos de serviços solicitados pelos clientes.

**Rota base:** `/api/v1/mecanica/agendamentos`

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/agendamentos` | Lista todos os agendamentos (inclui dados do cliente) |
| `GET` | `/agendamentos/{id}` | Busca um agendamento pelo ID (inclui dados do cliente) |
| `POST` | `/agendamentos` | Cadastra um novo agendamento |
| `PUT` | `/agendamentos/{id}` | Atualiza um agendamento existente |
| `DELETE` | `/agendamentos/{id}` | Remove um agendamento |

**Campos:**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | número | — | Gerado automaticamente |
| `dataAgendamento` | data/hora | sim | Data e hora do agendamento (ISO 8601) |
| `descricao` | texto | sim | Descrição do serviço solicitado |
| `clienteId` | número | não | ID do cliente relacionado |
| `cliente` | objeto | — | Dados completos do cliente (somente na resposta) |

**Exemplo — POST `/agendamentos`:**
```json
{
  "dataAgendamento": "2026-04-10T14:00:00",
  "descricao": "Revisão dos 10.000 km",
  "clienteId": 1
}
```

**Exemplo — resposta GET:**
```json
{
  "id": 1,
  "dataAgendamento": "2026-04-10T14:00:00",
  "descricao": "Revisão dos 10.000 km",
  "clienteId": 1,
  "cliente": {
    "id": 1,
    "nome": "Ana Paula Souza",
    "telefone": "(41) 98888-1234"
  }
}
```

---

## Aluno 4

### CRUD Simples: Funcionários

Funcionários (mecânicos) da oficina.

**Rota base:** `/api/v1/mecanica/funcionarios`

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/funcionarios` | Lista todos os funcionários |
| `GET` | `/funcionarios/{id}` | Busca um funcionário pelo ID |
| `POST` | `/funcionarios` | Cadastra um novo funcionário |
| `PUT` | `/funcionarios/{id}` | Atualiza um funcionário existente |
| `DELETE` | `/funcionarios/{id}` | Remove um funcionário |

**Campos:**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | número | — | Gerado automaticamente |
| `nome` | texto | sim | Nome completo do funcionário |
| `especialidade` | texto | sim | Área de especialidade (ex: Elétrica, Motor) |

**Exemplo — POST `/funcionarios`:**
```json
{
  "nome": "Carlos Mecânico",
  "especialidade": "Motor e Câmbio"
}
```

---

### CRUD Avançado: Ordens de Serviço *(FK → Funcionário)*

Ordens de serviço abertas, vinculadas ao funcionário responsável.

**Rota base:** `/api/v1/mecanica/ordens-servico`

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/ordens-servico` | Lista todas as ordens (inclui dados do funcionário) |
| `GET` | `/ordens-servico/{id}` | Busca uma ordem pelo ID (inclui dados do funcionário) |
| `POST` | `/ordens-servico` | Abre uma nova ordem de serviço |
| `PUT` | `/ordens-servico/{id}` | Atualiza uma ordem de serviço |
| `DELETE` | `/ordens-servico/{id}` | Remove uma ordem de serviço |

**Campos:**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | número | — | Gerado automaticamente |
| `descricao` | texto | sim | Descrição do problema ou serviço |
| `dataAbertura` | data/hora | sim | Data de abertura da OS (ISO 8601) |
| `funcionarioId` | número | não | ID do funcionário responsável |
| `funcionario` | objeto | — | Dados completos do funcionário (somente na resposta) |

**Exemplo — POST `/ordens-servico`:**
```json
{
  "descricao": "Barulho no motor ao acelerar",
  "dataAbertura": "2026-04-02T08:30:00",
  "funcionarioId": 1
}
```

**Exemplo — resposta GET:**
```json
{
  "id": 1,
  "descricao": "Barulho no motor ao acelerar",
  "dataAbertura": "2026-04-02T08:30:00",
  "funcionarioId": 1,
  "funcionario": {
    "id": 1,
    "nome": "Carlos Mecânico",
    "especialidade": "Motor e Câmbio"
  }
}
```

> **Dica:** cadastre primeiro um funcionário e use o `id` retornado como `funcionarioId` ao abrir a ordem de serviço.

---

## Como funciona o relacionamento (FK)

O CRUD avançado possui um campo `[entidade]Id` que aponta para o registro da entidade simples. Ao buscar (GET) registros do avançado, a API retorna automaticamente os dados completos da entidade relacionada dentro do campo `[entidade]` (objeto aninhado).

**Fluxo recomendado no front-end:**
1. Buscar lista do CRUD simples → ex: `GET /funcionarios`
2. Exibir num `<select>` para o usuário escolher
3. Enviar o `id` selecionado como `funcionarioId` no POST/PUT do avançado

---

## Códigos de resposta

| Código | Significado |
|--------|-------------|
| `200 OK` | Requisição bem-sucedida (GET) |
| `201 Created` | Recurso criado com sucesso (POST) |
| `204 No Content` | Atualização ou exclusão realizada (PUT / DELETE) |
| `404 Not Found` | Registro não encontrado |
