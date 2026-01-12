// src/business/services/bookService.js
const bookRepository = require('../../data/repositories/bookRepository');
const bookValidator = require('../validators/bookValidator');

// Custom error classes
class ValidationError extends Error { constructor(message) { super(message); this.name = 'ValidationError'; } }
class NotFoundError extends Error { constructor(message) { super(message); this.name = 'NotFoundError'; } }
class ConflictError extends Error { constructor(message) { super(message); this.name = 'ConflictError'; } }

class BookService {
    async getAllBooks(status = null) {
        // validate status ถ้ามี
        if (status && !['available', 'borrowed'].includes(status)) {
            throw new ValidationError('Invalid status');
        }

        const books = await bookRepository.findAll(status);

        // คำนวณ statistics
        const total = books.length;
        const available = books.filter(b => b.status === 'available').length;
        const borrowed = books.filter(b => b.status === 'borrowed').length;

        return { books, statistics: { total, available, borrowed } };
    }

    async getBookById(id) {
        if (!id) throw new ValidationError('Book ID is required');

        const book = await bookRepository.findById(id);
        if (!book) throw new NotFoundError(`Book with ID ${id} not found`);

        return book;
    }

    async createBook(bookData) {
        // validate book data
        const validationErrors = bookValidator.validateBook(bookData);
        if (validationErrors.length > 0) {
            throw new ValidationError(validationErrors.join(', '));
        }

        // ตรวจสอบ ISBN format
        if (!bookValidator.isValidISBN(bookData.isbn)) {
            throw new ValidationError('Invalid ISBN format');
        }

        const createdBook = await bookRepository.create(bookData);
        return createdBook;
    }

    async borrowBook(id) {
        const book = await this.getBookById(id);

        if (book.status === 'borrowed') {
            throw new ConflictError('Book is already borrowed');
        }

        const updatedBook = await bookRepository.updateStatus(id, 'borrowed');
        return updatedBook;
    }

    async deleteBook(id) {
        const book = await this.getBookById(id);

        if (book.status === 'borrowed') {
            throw new ConflictError('Cannot delete a borrowed book');
        }

        await bookRepository.delete(id);
        return { message: 'Book deleted successfully' };
    }
}

module.exports = new BookService();
