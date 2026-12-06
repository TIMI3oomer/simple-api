import * as Users from "./users.js";
import * as Books from "./books.js";

export const UsersApi = {
    list: Users.getUsers,
    get: Users.getUserById,
    create: Users.createUser,
    update: Users.updateUser,
    remove: Users.deleteUser
};

export const BooksApi = {
    list: Books.getBooks,
    get: Books.getBookById,
    create: Books.createBook,
    update: Books.updateBook,
    remove: Books.deleteBook
};
