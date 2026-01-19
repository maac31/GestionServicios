const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const serviceController = require("../controllers/serviceController");

router.get("/", auth, serviceController.getAll);
router.post("/", auth, serviceController.create);
router.put("/:id", auth, serviceController.update);
router.delete("/:id", auth, serviceController.remove);

module.exports = router;
