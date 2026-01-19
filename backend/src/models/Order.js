const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Order = sequelize.define("Order", {
  status: {
    type: DataTypes.ENUM("pendiente", "proceso", "finalizado"),
    defaultValue: "pendiente",
  },
});

module.exports = Order;
