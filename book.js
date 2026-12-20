
const express = require('express');

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Initial book details
let books = [
    {
        id: 1,
        title: "The Jungle Book",
        author: "R. Kipling",
        price: 25.00,
        quantity: 10
    },
    {
        id: 2,
        title: "Pride",
        author: "Jane",
        price: 15.50,
        quantity: 5
    },
    {
        id: 3,
        title: "To Kill",
        author: "Lee",
        price: 10.00,
        quantity: 7
    }
];

// 1. GET - Display all books
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// 2. GET - Display a particular book using ID
app.get('/books/:id', (req, res) => {

    const book = books.find(
        b => b.id === parseInt(req.params.id)
    );

    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).send("Book not found");
    }
});

// 3. POST - Add a new book
app.post('/books', (req, res) => {

    const newBook = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author,
        price: req.body.price,
        quantity: req.body.quantity
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

// 4. PUT - Update a complete book
app.put('/books/:id', (req, res) => {

    const book = books.find(
        b => b.id === parseInt(req.params.id)
    );

    if (!book) {
        return res.status(404).send("Book not found");
    }

    book.title = req.body.title;
    book.author = req.body.author;
    book.price = req.body.price;
    book.quantity = req.body.quantity;

    res.status(200).json(book);
});

// 5. PATCH - Update book details partially
app.patch('/books/:id', (req, res) => {

    const book = books.find(
        b => b.id === parseInt(req.params.id)
    );

    if (!book) {
        return res.status(404).send("Book not found");
    }

    Object.assign(book, req.body);

    res.status(200).json(book);
});

// 6. DELETE - Delete a book using ID
app.delete('/books/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).send("Book not found");
    }

    books = books.filter(b => b.id !== id);

    res.status(200).json({
        message: "Book deleted successfully"
    });
});

// Start the server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
