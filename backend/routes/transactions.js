import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import {
  addTransaction,
  getTransactions,
  getStats,
  deleteTransaction
} from '../controllers/transactions.js';

const router = express.Router();

router.use(authenticateToken);

router.post('/', addTransaction);
router.get('/', getTransactions);
router.get('/stats', getStats);
router.delete('/:id', deleteTransaction);

export default router;
