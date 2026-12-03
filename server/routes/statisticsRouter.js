const Router = require("express");
const router = new Router();
const statisticsController = require("../controllers/statisticsController");
const authMiddleware = require("../middleware/authMiddlewere");

router.get("/", authMiddleware, statisticsController.getAll);
router.delete("/", authMiddleware, statisticsController.deleteAll);

module.exports = router;