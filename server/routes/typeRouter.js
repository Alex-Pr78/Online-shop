const Router = require("express");
const router = new Router();
const typeController = require("../controllers/typeController");
const checkRole = require("../middleware/checkRoleMiddleware");
const { ADMIN } = require("../constants/roles");

router.post("/", checkRole(ADMIN), typeController.create);
router.get("/", typeController.getAll);

module.exports = router;
