const Router = require("express");
const router = new Router();
const feedbackController = require("../controllers/feedbackController");
const authMiddleware = require("../middleware/authMiddlewere");

router.post("/", authMiddleware, feedbackController.create);
router.get("/:deviceId", feedbackController.getAll);
router.get("/my", authMiddleware, feedbackController.getByUser);
router.delete("/:id", authMiddleware, feedbackController.delete);

module.exports = router;