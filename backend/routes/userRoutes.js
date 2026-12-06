const express = require("express");
const router = express.Router();

const {
    getAllUsers,
    getUserById,
    deleteUser,
    updateUser,
    createUser,
    getUserBooks
} = require("../controllers/userController");

router.get("/", getAllUsers);

router.get("/:id", getUserById);

router.get("/:id/books", getUserBooks);

router.post("/", createUser);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

module.exports = router;