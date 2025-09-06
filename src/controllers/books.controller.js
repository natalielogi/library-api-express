import { Book } from '../models/book.model.js';

export async function listBooks(req, res, next) {
  try {
    const books = await Book.find().lean();
    res.json(books);
  } catch (e) { next(e); }
}

export async function getBook(req, res, next) {
  try {
    const book = await Book.findById(req.params.id).lean();
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (e) { next(e); }
}

export async function createBook(req, res, next) {
  try {
    const { title, author, year } = req.body;
    const book = await Book.create({ title, author, year });
    res.status(201).json(book);
  } catch (e) { next(e); }
}

export async function updateBook(req, res, next) {
  try {
    const { title, author, year } = req.body;
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, year },
      { new: true, runValidators: true }
    );
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (e) { next(e); }
}

export async function patchBook(req, res, next) {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (e) { next(e); }
}

export async function deleteBook(req, res, next) {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.status(204).send();
  } catch (e) { next(e); }
}
