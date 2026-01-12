// src/data/repositories/bookRepository.js
const db = require('../database/connection');

class BookRepository {
    // ดึงหนังสือทั้งหมด หรือกรองด้วย status
    findAll(status = null) {
        return new Promise((resolve, reject) => {
            let query = 'SELECT * FROM books';
            const params = [];

            if (status) {
                query += ' WHERE status = ?';
                params.push(status);
            }

            db.all(query, params, (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }

    // ดึงหนังสือตาม id
    findById(id) {
        return new Promise((resolve, reject) => {
            db.get('SELECT * FROM books WHERE id = ?', [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    // เพิ่มหนังสือใหม่
    create(bookData) {
        return new Promise((resolve, reject) => {
            const { title, author, isbn } = bookData;
            const query = 'INSERT INTO books (title, author, isbn) VALUES (?, ?, ?)';
            db.run(query, [title, author, isbn], function(err) {
                if (err) reject(err);
                else resolve({ id: this.lastID, title, author, isbn, status: 'available' });
            });
        });
    }

    // อัปเดต status ของหนังสือ (borrowed/available)
    updateStatus(id, status) {
        return new Promise((resolve, reject) => {
            const query = 'UPDATE books SET status = ? WHERE id = ?';
            db.run(query, [status, id], function(err) {
                if (err) reject(err);
                else resolve({ id, status });
            });
        });
    }

    // ลบหนังสือตาม id
    delete(id) {
        return new Promise((resolve, reject) => {
            db.run('DELETE FROM books WHERE id = ?', [id], function(err) {
                if (err) reject(err);
                else resolve();
            });
        });
    }
}

module.exports = new BookRepository();
