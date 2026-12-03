const Router = require("express");
const router = new Router();
const basketController = require("../controllers/basketController");
const authMiddleware = require("../middleware/authMiddlewere");

router.get("/", authMiddleware, basketController.getOne);
router.post("/add", authMiddleware, basketController.add);
router.delete("/remove", authMiddleware, basketController.remove);
router.delete("/clear", authMiddleware, basketController.clear);
router.post("/checkout", authMiddleware, basketController.checkout);

module.exports = router;