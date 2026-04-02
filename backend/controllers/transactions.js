import { getDatabase, promisifyDb } from '../db/database.js';

export async function addTransaction(req, res) {
  const { type, category, amount, description, date } = req.body;
  const userId = req.user.id;

  if (!type || !category || !amount || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  if (!['income', 'expense'].includes(type)) {
    return res.status(400).json({ error: 'Invalid transaction type' });
  }

  if (amount <= 0) {
    return res.status(400).json({ error: 'Amount must be positive' });
  }

  try {
    const db = await getDatabase();
    const promisedDb = promisifyDb(db);

    await promisedDb.run(
      `INSERT INTO transactions (user_id, type, category, amount, description, date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, type, category, amount, description || null, date]
    );

    res.status(201).json({ message: 'Transaction created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTransactions(req, res) {
  const userId = req.user.id;
  const { startDate, endDate, category } = req.query;

  try {
    const db = await getDatabase();
    const promisedDb = promisifyDb(db);

    let query = 'SELECT * FROM transactions WHERE user_id = ?';
    const params = [userId];

    if (startDate) {
      query += ' AND date >= ?';
      params.push(startDate);
    }

    if (endDate) {
      query += ' AND date <= ?';
      params.push(endDate);
    }

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    query += ' ORDER BY date DESC';

    const transactions = await promisedDb.all(query, params);
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getStats(req, res) {
  const userId = req.user.id;
  const { startDate, endDate } = req.query;

  try {
    const db = await getDatabase();
    const promisedDb = promisifyDb(db);

    let query = `
      SELECT 
        type,
        SUM(amount) as total
      FROM transactions
      WHERE user_id = ?
    `;
    const params = [userId];

    if (startDate) {
      query += ' AND date >= ?';
      params.push(startDate);
    }

    if (endDate) {
      query += ' AND date <= ?';
      params.push(endDate);
    }

    query += ' GROUP BY type';

    const stats = await promisedDb.all(query, params);

    // Get spending by category
    let categoryQuery = `
      SELECT 
        category,
        SUM(amount) as total
      FROM transactions
      WHERE user_id = ? AND type = 'expense'
    `;
    const categoryParams = [userId];

    if (startDate) {
      categoryQuery += ' AND date >= ?';
      categoryParams.push(startDate);
    }

    if (endDate) {
      categoryQuery += ' AND date <= ?';
      categoryParams.push(endDate);
    }

    categoryQuery += ' GROUP BY category ORDER BY total DESC';

    const byCategory = await promisedDb.all(categoryQuery, categoryParams);

    const income = stats.find(s => s.type === 'income')?.total || 0;
    const expenses = stats.find(s => s.type === 'expense')?.total || 0;
    const savingsRate = income > 0 ? ((income - expenses) / income * 100).toFixed(2) : 0;

    res.json({
      income,
      expenses,
      savingsRate,
      byCategory
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function deleteTransaction(req, res) {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const db = await getDatabase();
    const promisedDb = promisifyDb(db);

    // Verify ownership
    const transaction = await promisedDb.get(
      'SELECT user_id FROM transactions WHERE id = ?',
      [id]
    );

    if (!transaction || transaction.user_id !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await promisedDb.run(
      'DELETE FROM transactions WHERE id = ?',
      [id]
    );

    res.json({ message: 'Transaction deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
