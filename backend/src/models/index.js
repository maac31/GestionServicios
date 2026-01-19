const User = require("./User");
const Client = require("./Client");
const Service = require("./Service");
const Order = require("./Order");

User.hasMany(Order);
Order.belongsTo(User);

Client.hasMany(Order);
Order.belongsTo(Client);

Service.hasMany(Order);
Order.belongsTo(Service);

module.exports = { User, Client, Service, Order };
