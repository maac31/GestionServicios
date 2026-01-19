const { Order, User, Client, Service } = require("../models");

// 📌 Obtener todas las órdenes (con relaciones)
exports.getAll = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: User, attributes: ["id", "name", "email"] },
        { model: Client, attributes: ["id", "name", "phone", "email"] },
        { model: Service, attributes: ["id", "name", "price"] },
      ],
      order: [["id", "DESC"]],
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener órdenes", error });
  }
};

// 📌 Crear orden
exports.create = async (req, res) => {
  try {
    const { clientId, serviceId } = req.body;

    if (!clientId || !serviceId) {
      return res.status(400).json({
        msg: "clientId y serviceId son obligatorios",
      });
    }

    const order = await Order.create({
  ClientId: clientId,
  ServiceId: serviceId,
  UserId: req.user.id, // viene del JWT
  status: "pendiente",
});

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ msg: "Error al crear orden", error });
  }
};

// 📌 Actualizar estado de la orden
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatus = ["pendiente", "proceso", "finalizado"];
    if (!validStatus.includes(status)) {
      return res.status(400).json({ msg: "Estado inválido" });
    }

    const order = await Order.findByPk(id, {
      include: ["Client", "Service"],
    });

    if (!order) {
      return res.status(404).json({ msg: "Orden no encontrada" });
    }

    await order.update({ status });

    res.json(order);
  } catch (error) {
    res.status(500).json({ msg: "Error al actualizar orden", error });
  }
};


// 📌 Eliminar orden
exports.remove = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ msg: "Orden no encontrada" });
    }

    await order.destroy();
    res.json({ msg: "Orden eliminada" });
  } catch (error) {
    res.status(500).json({ msg: "Error al eliminar orden", error });
  }
};
