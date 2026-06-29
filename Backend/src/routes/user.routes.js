const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  updateUserRole,
  updateUserStatus,
} = require("../controllers/user.controller");
const { protect } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const { validate } = require("../middleware/validate.middleware");
const { updateRoleRules, updateStatusRules } = require("../validators/user.validator");
const { ROLES } = require("../utils/enums");

// Every route here requires a logged-in ADMIN.
router.use(protect, authorize(ROLES.ADMIN));

router.get("/", getAllUsers);
router.patch("/:id/role", updateRoleRules, validate, updateUserRole);
router.patch("/:id/status", updateStatusRules, validate, updateUserStatus);

module.exports = router;
