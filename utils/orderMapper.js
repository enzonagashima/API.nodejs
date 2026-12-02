// Converte o payload externo (em português) para o modelo interno do pedido.
// Lança um erro com statusCode 400 quando o payload é inválido.

function badRequest(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function mapOrderPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw badRequest("O corpo da requisição deve ser um objeto JSON");
  }

  const { numeroPedido, valorTotal, dataCriacao, items } = body;

  if (typeof numeroPedido !== "string" || numeroPedido.trim() === "") {
    throw badRequest("numeroPedido é obrigatório");
  }
  if (typeof valorTotal !== "number" || Number.isNaN(valorTotal)) {
    throw badRequest("valorTotal deve ser um número");
  }
  const creationDate = new Date(dataCriacao);
  if (!dataCriacao || Number.isNaN(creationDate.getTime())) {
    throw badRequest("dataCriacao deve ser uma data válida (ISO 8601)");
  }
  if (!Array.isArray(items) || items.length === 0) {
    throw badRequest("items deve ser uma lista com pelo menos um item");
  }

  return {
    // "v1008947-01" -> "v1008947"
    orderId: numeroPedido.split("-")[0],
    value: valorTotal,
    creationDate,
    items: items.map((item, index) => {
      const productId = Number(item?.idItem);
      if (!Number.isFinite(productId)) {
        throw badRequest(`items[${index}].idItem deve ser numérico`);
      }
      return {
        productId,
        quantity: Number(item.quantidadeItem),
        price: Number(item.valorItem)
      };
    })
  };
}

module.exports = { mapOrderPayload };
