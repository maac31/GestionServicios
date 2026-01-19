require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const routes = require("./routes")

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", routes);
sequelize.sync()
  .then(() => console.log("DB conectada"))
  .catch(err => console.error(err));

app.listen(3001, () => {
  console.log("Servidor en http://localhost:3001");
});

