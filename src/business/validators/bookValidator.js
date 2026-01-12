// src/business/services/bookService.js
const bookRepository = require('../../data/repositories/bookRepository');
const bookValidator = require('../validators/bookValidator');

// Custom error classes
class ValidationError extends Error { constructor(message) { super(message); this.name = 'ValidationError'; } }
class NotFoundError extends Error { constructor(message) { super(message); this.name = 'NotFoundError'; } }
class ConflictError extends Error { constructor(message) { super(message); this.name = 'ConflictError'; } }

class BookService {
    async getAllBooks(status = null) {
        if (status && !['available', 'borrowed'].includes(status)) {
            throw new ValidationError('Invalid status');
        }

        const books = await bookRepository.findAll(status);

        const total = books.length;
        const available = books.filter(b => b.status === 'available').length;
        const borrowed = books.filter(b => b.status === 'borrowed').length;

        return { books, statistics: { total, available, borrowed } };
    }

    async getBookById(id) {
        try {
            const numId = bookValidator.validateId(id);
            const book = await bookRepository.findById(numId);
            if (!book) throw new NotFoundError(`Book with ID ${id} not found`);
            return book;
        } catch (err) {
            throw new ValidationError(err.message);
        }
    }

    async createBook(bookData) {
        try {
            bookValidator.validateBookData(bookData);
            bookValidator.validateISBN(bookData.isbn);

            const createdBook = await bookRepository.create(bookData);
            return createdBook;
        } catch (err) {
            throw new ValidationError(err.message);
        }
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
