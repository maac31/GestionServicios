const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const clientController = require("../controllers/clientController");

router.get("/", auth, clientController.getAll);
router.post("/", auth, clientController.create);
router.put("/:id", auth, clientController.update);
router.delete("/:id", auth, clientController.remove);

module.exports = router;
