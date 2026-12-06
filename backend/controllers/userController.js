const mongoose = require("mongoose");
const User = require("../models/userModel");
const Book = require("../models/bookModel");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().populate("books");
        res.json(users);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getUserById = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid user id"
            });
        }

        const user = await User.findById(req.params.id).populate("books");

        if (!user) {
            return res.status(404).json({
                message: "User is not found!"
            });
        }

        res.json(user);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


const createUser = async (req,res) => 
    { 
        try
        {
            const user = new User
            ({
                name:req.body.name,
                email:req.body.email,
                age:req.body.age,
                city:req.body.city,
                isStudent:req.body.isStudent
            });

            await user.save();
            res.status(201).json(user);
        }
        catch(error)
        {
            res.status(500).json({
                message:error.message
            });
        }
    
    };
    
const updateUser = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid user id"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate("books");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid user id"
            });
        }

        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        await Book.updateMany(
            {owner: req.params.id},
            {$set:{owner:null}}
        )

        res.json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getUserBooks = async(req,res) =>
    {
        try
        {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                message: "Invalid user id"
            });
        }

        const books = await Book.find({
            owner: req.params.id
        });

        res.json(books);

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    };

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getUserBooks
};