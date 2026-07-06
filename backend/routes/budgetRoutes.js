const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { setBudget, getBudget } = require("../controllers/budgetController");

router.post("/", auth, setBudget);
router.get("/", auth, getBudget);

module.exports = router;
