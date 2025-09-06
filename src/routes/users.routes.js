import { Router } from 'express';
import {
  listUsers, getUser, createUser, updateUser, patchUser, deleteUser,
  listBorrowed, borrowBook, returnBook
} from '../controllers/users.controller.js';

const router = Router();

router.get('/', listUsers);
router.get('/:id', getUser);
router.post('/', createUser);
router.put('/:id', updateUser);
router.patch('/:id', patchUser);
router.delete('/:id', deleteUser);

router.get('/:id/books', listBorrowed);
router.post('/:id/books', borrowBook);
router.delete('/:id/books/:bookId', returnBook);

export default router;
