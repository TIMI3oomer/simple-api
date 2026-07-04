const Book = require("../models/bookModel");

const normalizeCreatePayload = (payload = {}) => {
    const normalized = {
        title: payload.title,
        author: payload.author
    };

    if (typeof payload.owner === "string") {
        const trimmedOwner = payload.owner.trim();
        if (trimmedOwner) {
            normalized.owner = trimmedOwner;
        }
    } else if (payload.owner) {
        normalized.owner = payload.owner;
    }

    return normalized;
};

const normalizeUpdatePayload = (payload = {}) => {
    const updates = {};
    const unsets = {};

    if (Object.prototype.hasOwnProperty.call(payload, "title")) {
        updates.title = payload.title;
    }

    if (Object.prototype.hasOwnProperty.call(payload, "author")) {
        updates.author = payload.author;
    }

    if (Object.prototype.hasOwnProperty.call(payload, "owner")) {
        if (typeof payload.owner === "string") {
            const trimmedOwner = payload.owner.trim();
            if (trimmedOwner) {
                updates.owner = trimmedOwner;
            } else {
                unsets.owner = "";
            }
        } else if (payload.owner) {
            updates.owner = payload.owner;
        } else {
            unsets.owner = "";
        }
    }

    const normalized = {};

    if (Object.keys(updates).length) {
        normalized.$set = updates;
    }

    if (Object.keys(unsets).length) {
        normalized.$unset = unsets;
    }

    return normalized;
};

const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find().populate("owner", "name email");
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id)
            .populate("owner", "name email");

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json(book);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createBook = async (req, res) => {
    try {
        const book = new Book(normalizeCreatePayload(req.body));

        await book.save();

        res.status(201).json(book);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateBook = async (req, res) => {
    try {
        const updatePayload = normalizeUpdatePayload(req.body);

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            updatePayload,
            { new: true }
        ).populate("owner", "name email");

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json(book);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json({ message: "Book deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};
