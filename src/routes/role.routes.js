const express = require("express");
const router = express.Router();
const controller = require("../component/role/role.controller");

router.post("/roles", controller.createRoles);
router.get("/roles", controller.getRoles);
module.exports = router;
