const Router = require("express");
const router = new Router();
const deviceController = require("../controllers/deviseController");
const upload = require("../middleware/uploadMiddleware");

router.post("/", upload.single("img"), deviceController.create);
router.put("/:id", deviceController.update);
router.delete("/:id", deviceController.delete);
router.get("/", deviceController.getAll);
router.get("/:id", deviceController.getOne);

module.exports = router;