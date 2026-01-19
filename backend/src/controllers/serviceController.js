const { Service } = require("../models");

// 📌 Obtener todos los servicios
exports.getAll = async (req, res) => {
  try {
    const services = await Service.findAll({
      order: [["id", "DESC"]],
    });
    res.json(services);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener servicios", error });
  }
};

// 📌 Crear un servicio
exports.create = async (req, res) => {
  try {
    const { name, description, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({ msg: "Nombre y precio son obligatorios" });
    }

    const service = await Service.create({
      name,
      description,
      price,
    });

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ msg: "Error al crear servicio", error });
  }
};

// 📌 Actualizar servicio
exports.update = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findByPk(id);
    if (!service) {
      return res.status(404).json({ msg: "Servicio no encontrado" });
    }

    await service.update(req.body);
    res.json({ msg: "Servicio actualizado", service });
  } catch (error) {
    res.status(500).json({ msg: "Error al actualizar servicio", error });
  }
};

// 📌 Eliminar servicio
exports.remove = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findByPk(id);
    if (!service) {
      return res.status(404).json({ msg: "Servicio no encontrado" });
    }

    await service.destroy();
    res.json({ msg: "Servicio eliminado" });
  } catch (error) {
    res.status(500).json({ msg: "Error al eliminar servicio", error });
  }
};
