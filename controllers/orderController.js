const Order = require("../models/Order");
const { mapOrderPayload } = require("../utils/orderMapper");

function handleError(res, error, fallbackMessage) {
  if (error.statusCode === 400 || error.name === "ValidationError") {
    return res.status(400).json({ error: error.message });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: "Já existe um pedido com esse orderId" });
  }
  console.error(error);
  return res.status(500).json({ error: fallbackMessage });
}

// Criar pedido
exports.createOrder = async (req, res) => {
  try {
    const newOrder = await Order.create(mapOrderPayload(req.body));
    res.status(201).json(newOrder);
  } catch (error) {
    handleError(res, error, "Erro ao criar pedido");
  }
};

// Buscar pedido
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id });
    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }
    res.json(order);
  } catch (error) {
    handleError(res, error, "Erro ao buscar pedido");
  }
};

// Listar pedidos
exports.listOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ creationDate: -1 });
    res.json(orders);
  } catch (error) {
    handleError(res, error, "Erro ao listar pedidos");
  }
};

// Atualizar pedido (aceita os campos do modelo interno)
exports.updateOrder = async (req, res) => {
  try {
    const { value, creationDate, items } = req.body ?? {};
    const update = Object.fromEntries(
      Object.entries({ value, creationDate, items }).filter(([, v]) => v !== undefined)
    );

    const order = await Order.findOneAndUpdate({ orderId: req.params.id }, update, {
      new: true,
      runValidators: true
    });

    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }
    res.json(order);
  } catch (error) {
    handleError(res, error, "Erro ao atualizar pedido");
  }
};

// Deletar pedido
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findOneAndDelete({ orderId: req.params.id });
    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }
    res.json({ message: "Pedido deletado com sucesso" });
  } catch (error) {
    handleError(res, error, "Erro ao deletar pedido");
  }
};
