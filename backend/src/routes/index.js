const express = require("express");
const router = express.Router();

router.use("/auth", require("./auth.routes"));
router.use("/clients", require("./client.routes"));
router.use("/services", require("./service.routes"));
router.use("/orders", require("./order.routes"));

module.exports = router;
