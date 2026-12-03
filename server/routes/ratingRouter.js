const Router = require("express");
const router = new Router();
const ratingController = require("../controllers/ratingController");
const authMiddleware = require("../middleware/authMiddlewere");

router.post("/", authMiddleware, ratingController.create);
router.get("/:deviceId", ratingController.getOne);
module.exports = router;