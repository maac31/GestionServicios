const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const orderController = require("../controllers/orderController");

router.get("/", auth, orderController.getAll);
router.post("/", auth, orderController.create);
router.put("/:id/status", auth, orderController.updateStatus);
router.delete("/:id", auth, orderController.remove);

module.exports = router;
 