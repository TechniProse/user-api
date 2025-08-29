const express = require("express");
const router = express.Router();
const upload = require("../config/multer");
const { createUser, getUsers, deleteUser } = require("../controllers/userController");

router.post("/", upload.single("profilePic"), createUser);
router.get("/", getUsers);
router.delete("/:id", deleteUser);

module.exports = router;