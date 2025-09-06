import { User } from '../models/user.model.js';
import { Book } from '../models/book.model.js';

export async function listUsers(req, res, next) {
  try {
    const users = await User.find().lean();
    res.json(users);
  } catch (e) { next(e); }
}

export async function getUser(req, res, next) {
  try {
    const user = await User.findById(req.params.id).populate('borrowedBooks').lean();
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (e) { next(e); }
}

export async function createUser(req, res, next) {
  try {
    const { firstName, lastName, username } = req.body;
    const user = await User.create({ firstName, lastName, username });
    res.status(201).json(user);
  } catch (e) { next(e); }
}

export async function updateUser(req, res, next) {
  try {
    const { firstName, lastName, username } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { firstName, lastName, username },
      { new: true, runValidators: true }
    );
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (e) { next(e); }
}

export async function patchUser(req, res, next) {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (e) { next(e); }
}

export async function deleteUser(req, res, next) {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(204).send();
  } catch (e) { next(e); }
}

export async function listBorrowed(req, res, next) {
  try {
    const user = await User.findById(req.params.id).populate('borrowedBooks');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user.borrowedBooks);
  } catch (e) { next(e); }
}

export async function borrowBook(req, res, next) {
  try {
    const { bookId } = req.body;
    const [user, book] = await Promise.all([
      User.findById(req.params.id),
      Book.findById(bookId)
    ]);
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (!book) return res.status(404).json({ error: 'Book not found' });

    if (!user.borrowedBooks.some(b => b.toString() === book._id.toString())) {
      user.borrowedBooks.push(book._id);
      await user.save();
    }
    res.status(201).json({ userId: user._id, bookId: book._id });
  } catch (e) { next(e); }
}

export async function returnBook(req, res, next) {
  try {
    const { id, bookId } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    const before = user.borrowedBooks.length;
    user.borrowedBooks = user.borrowedBooks.filter(b => b.toString() != bookId);
    if (user.borrowedBooks.length !== before) {
      await user.save();
    }
    res.status(204).send();
  } catch (e) { next(e); }
}
