const express = require("express");
const router = express.Router();

const { getAllBooks, getBookById, deleteBook, updateBook, createBook } = require("../controllers/booksController");

router.get("/", getAllBooks);
router.get("/:id",getBookById);

router.post("/",createBook);

router.delete("/:id",deleteBook);

router.put("/:id",updateBook);

module.exports =router;