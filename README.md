# 📦 Orders API — Node.js & MongoDB

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-20.19+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-9.x-880000?style=for-the-badge&logo=mongoose&logoColor=white)

API RESTful para cadastro, consulta, atualização e remoção de pedidos, desenvolvida em **Node.js** com **Express** e banco de dados **MongoDB**. Inclui camada de transformação e sanitização de dados (mapping de payload externo para modelo interno).

</div>

---

## 📌 Funcionalidades

- **CRUD Completo de Pedidos**: Criação, listagem geral, busca por ID, atualização e exclusão.
- **Data Transformation (Mapping)**: Converte dados de payload de entrada para o formato persistido no banco:
  - Extração de ID base (ex: `"v1008947-01"` $\rightarrow$ `"v1008947"`)
  - Conversão de tipos (`Number` e `Date`)
  - Normalização dos itens (`idItem` $\rightarrow$ `productId`, `quantidadeItem` $\rightarrow$ `quantity`, `valorItem` $\rightarrow$ `price`)
- **Arquitetura MVC Modular**: Separação clara entre Rotas, Controladores, Modelos e Configurações de Banco.
- **CORS Habilitado**: Pronto para integração com frontends e clientes externos.
- **Validação de entrada**: payload inválido retorna `400` com a mensagem do campo; `orderId` duplicado retorna `409`.
- **Testes automatizados** do mapeamento com `node:test`.
- **Docker Compose** sobe a API e o MongoDB com um comando.

---

## 🏗️ Estrutura do Projeto

```text
├── config/
│   └── db.js               # Conexão com o banco MongoDB via Mongoose
├── controllers/
│   └── orderController.js   # Regras de negócio e handlers das rotas
├── models/
│   └── Order.js             # Esquema (Schema) Mongoose do Pedido e Itens
├── routes/
│   └── orderRoutes.js       # Definição dos endpoints REST
├── utils/
│   └── orderMapper.js       # De-para e validação do payload de entrada
├── tests/
│   └── orderMapper.test.js  # Testes do mapeamento
├── Dockerfile
├── docker-compose.yml
├── package.json
└── server.js                # Inicialização do servidor Express
```

---

## 🚀 Começando

### Pré-requisitos

- [Node.js](https://nodejs.org/) 20.19 ou superior
- Instância do [MongoDB](https://www.mongodb.com/) rodando localmente na porta `27017` ou via Docker.

> **Dica**: Suba o MongoDB rapidamente via Docker com o comando:
> ```bash
> docker run -d --name mongodb -p 27017:27017 -v mongo_data:/data/db mongo:latest
> ```

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/enzonagashima/API.nodejs.git
cd API.nodejs
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor:
```bash
# Modo desenvolvimento com recarregamento automático
npm run dev

# Ou modo produção
npm start
```

O servidor estará rodando em: `http://localhost:3000`

### Com Docker Compose (API + MongoDB)

```bash
docker compose up --build
```

### Variáveis de ambiente

| Variável    | Padrão                               |
| :---------- | :----------------------------------- |
| `MONGO_URI` | `mongodb://localhost:27017/ordersdb` |
| `PORT`      | `3000`                               |

### Testes

```bash
npm test
```

---

## 📡 Endpoints da API

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `GET` | `/health` | Verifica se a API está no ar |
| `POST` | `/order` | Cria um novo pedido aplicando o de-para (mapping) |
| `GET` | `/order/list` | Lista todos os pedidos cadastrados |
| `GET` | `/order/:id` | Retorna os detalhes de um pedido específico por `orderId` |
| `PUT` | `/order/:id` | Atualiza os dados de um pedido existente |
| `DELETE` | `/order/:id` | Remove um pedido da base de dados |

---

## 📝 Exemplos de Requisição

### 1. Criar Pedido (`POST /order`)

**Body (JSON de Entrada):**
```json
{
  "numeroPedido": "v1008947-01",
  "valorTotal": 1500,
  "dataCriacao": "2026-03-10T14:30:00Z",
  "items": [
    {
      "idItem": "101",
      "quantidadeItem": 2,
      "valorItem": 750
    }
  ]
}
```

**Resposta (`201 Created` - Estrutura Persistida):**
```json
{
  "_id": "65f123456789abcdef012345",
  "orderId": "v1008947",
  "value": 1500,
  "creationDate": "2026-03-10T14:30:00.000Z",
  "items": [
    {
      "productId": 101,
      "quantity": 2,
      "price": 750,
      "_id": "65f123456789abcdef012346"
    }
  ],
  "__v": 0
}
```

---

### 2. Erros de validação

Um payload sem `numeroPedido` retorna `400 Bad Request`:

```json
{ "error": "numeroPedido é obrigatório" }
```

---

### 3. Buscar Pedido por ID (`GET /order/:id`)

**Exemplo de URL:** `GET http://localhost:3000/order/v1008947`

**Resposta (`200 OK`):**
```json
{
  "_id": "65f123456789abcdef012345",
  "orderId": "v1008947",
  "value": 1500,
  "creationDate": "2026-03-10T14:30:00.000Z",
  "items": [
    {
      "productId": 101,
      "quantity": 2,
      "price": 750
    }
  ]
}
```

---

### 4. Deletar Pedido (`DELETE /order/:id`)

**Exemplo de URL:** `DELETE http://localhost:3000/order/v1008947`

**Resposta (`200 OK`):**
```json
{
  "message": "Pedido deletado com sucesso"
}
```

---

## 🛠️ Tecnologias Utilizadas

- **[Express 5](https://expressjs.com/)**: Framework web minimalista e rápido para Node.js.
- **[Mongoose 9](https://mongoosejs.com/)**: ODM (Object Data Modeling) para modelagem de dados do MongoDB.
- **[CORS](https://www.npmjs.com/package/cors)**: Middleware para habilitar requisições Cross-Origin.
- **[Nodemon](https://nodemon.io/)**: Ferramenta de recarregamento automático durante o desenvolvimento.

---

## 📄 Licença

Distribuído sob a licença ISC. Consulte `package.json` para mais detalhes.

---

Feito por [Enzo Hideki](https://github.com/enzonagashima).
