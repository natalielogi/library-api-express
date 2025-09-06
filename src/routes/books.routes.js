import { Router } from 'express';
import {
  listBooks, getBook, createBook, updateBook, patchBook, deleteBook
} from '../controllers/books.controller.js';

const router = Router();

router.get('/', listBooks);
router.get('/:id', getBook);
router.post('/', createBook);
router.put('/:id', updateBook);
router.patch('/:id', patchBook);
router.delete('/:id', deleteBook);

export default router;
