const Order = require("../models/Order");

// Criar pedido
exports.createOrder = async (req, res) => {
  try {

    const body = req.body;

    // mapping solicitado
    const order = {
      orderId: body.numeroPedido.split("-")[0],
      value: body.valorTotal,
      creationDate: new Date(body.dataCriacao),
      items: body.items.map(item => ({
        productId: Number(item.idItem),
        quantity: item.quantidadeItem,
        price: item.valorItem
      }))
    };

    const newOrder = new Order(order);
    await newOrder.save();

    res.status(201).json(newOrder);

  } catch (error) {
    res.status(500).json({ error: "Erro ao criar pedido" });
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
    res.status(500).json({ error: "Erro ao buscar pedido" });
  }
};


// Listar pedidos
exports.listOrders = async (req, res) => {
  try {

    const orders = await Order.find();
    res.json(orders);

  } catch (error) {
    res.status(500).json({ error: "Erro ao listar pedidos" });
  }
};


// Atualizar pedido
exports.updateOrder = async (req, res) => {
  try {

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.id },
      req.body,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar pedido" });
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
    res.status(500).json({ error: "Erro ao deletar pedido" });
  }
};