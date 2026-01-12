// src/presentation/controllers/bookController.js
const bookService = require('../../business/services/bookService');

class BookController {
    // ดึงรายการหนังสือทั้งหมด (optionally filter by status)
    async getAllBooks(req, res, next) {
        try {
            const { status } = req.query; // status = available/borrowed
            const books = await bookService.getAllBooks(status);
            res.json({ books });
        } catch (error) {
            next(error);
        }
    }

    // ดึงหนังสือตาม ID
    async getBookById(req, res, next) {
        try {
            const { id } = req.params;
            const book = await bookService.getBookById(id);
            if (!book) return res.status(404).json({ message: 'Book not found' });
            res.json({ book });
        } catch (error) {
            next(error);
        }
    }

    // สร้างหนังสือใหม่
    async createBook(req, res, next) {
        try {
            const data = req.body;
            const newBook = await bookService.createBook(data);
            res.status(201).json({ book: newBook });
        } catch (error) {
            next(error);
        }
    }

    // อัปเดตหนังสือตาม ID
    async updateBook(req, res, next) {
        try {
            const { id } = req.params;
            const data = req.body;
            const updatedBook = await bookService.updateBook(id, data);
            if (!updatedBook) return res.status(404).json({ message: 'Book not found' });
            res.json({ book: updatedBook });
        } catch (error) {
            next(error);
        }
    }

    // ยืมหนังสือ
    async borrowBook(req, res, next) {
        try {
            const { id } = req.params;
            const borrowedBook = await bookService.borrowBook(id);
            if (!borrowedBook) return res.status(404).json({ message: 'Book not found or unavailable' });
            res.json({ book: borrowedBook });
        } catch (error) {
            next(error);
        }
    }

    // คืนหนังสือ
    async returnBook(req, res, next) {
        try {
            const { id } = req.params;
            const returnedBook = await bookService.returnBook(id);
            if (!returnedBook) return res.status(404).json({ message: 'Book not found' });
            res.json({ book: returnedBook });
        } catch (error) {
            next(error);
        }
    }

    // ลบหนังสือตาม ID
    async deleteBook(req, res, next) {
        try {
            const { id } = req.params;
            const deleted = await bookService.deleteBook(id);
            if (!deleted) return res.status(404).json({ message: 'Book not found' });
            res.json({ message: 'Book deleted successfully' });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new BookController();
