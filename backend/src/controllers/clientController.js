const { Client } = require("../models");

exports.getAll = async (req, res) => {
  const clients = await Client.findAll();
  res.json(clients);
};

exports.create = async (req, res) => {
  const client = await Client.create(req.body);
  res.json(client);
};

exports.update = async (req, res) => {
  await Client.update(req.body, { where: { id: req.params.id } });
  res.json({ msg: "Actualizado" });
};

exports.remove = async (req, res) => {
  await Client.destroy({ where: { id: req.params.id } });
  res.json({ msg: "Eliminado" });
};
