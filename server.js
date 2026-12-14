const express = require("express");

const app = express();

const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory array to store books
let books = [];

let nextId = 1;


// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Book Management REST API",
        endpoints: {
            getAllBooks: "GET /books",
            getBookById: "GET /books/:id",
            addBook: "POST /books",
            updateBook: "PUT /books/:id",
            deleteBook: "DELETE /books/:id"
        }
    });
});


// 1. GET - Retrieve all books
app.get("/books", (req, res) => {

    res.status(200).json({
        success: true,
        count: books.length,
        data: books
    });

});


// 2. GET - Retrieve a book by ID
app.get("/books/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid book ID"
        });
    }

    const book = books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    res.status(200).json({
        success: true,
        data: book
    });

});


// 3. POST - Add a new book
app.post("/books", (req, res) => {

    const { title, author } = req.body;

    // Validate input
    if (
        typeof title !== "string" ||
        typeof author !== "string" ||
        !title.trim() ||
        !author.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Title and author are required and must be valid strings"
        });
    }

    // Create new book
    const newBook = {
        id: nextId++,
        title: title.trim(),
        author: author.trim()
    };

    books.push(newBook);

    res.status(201).json({
        success: true,
        message: "Book added successfully",
        data: newBook
    });

});


// 4. PUT - Update an existing book
app.put("/books/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid book ID"
        });
    }

    const { title, author } = req.body;

    if (
        typeof title !== "string" ||
        typeof author !== "string" ||
        !title.trim() ||
        !author.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid title and author are required"
        });
    }

    const bookIndex = books.findIndex(book => book.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    // Update book details
    books[bookIndex] = {
        id: id,
        title: title.trim(),
        author: author.trim()
    };

    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: books[bookIndex]
    });

});


// 5. DELETE - Delete a book
app.delete("/books/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid book ID"
        });
    }

    const bookIndex = books.findIndex(book => book.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    const deletedBook = books.splice(bookIndex, 1);

    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: deletedBook[0]
    });

});


// Handle undefined routes
app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route not found"
    });

});


// Global error handling middleware
app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });

});


// Start Express server
app.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});