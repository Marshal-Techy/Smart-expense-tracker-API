const request = require('supertest');
const app = require('../src/app');
const store = require('../src/store');

const validExpense = {
  title: 'Lunch',
  amount: 15.5,
  category: 'Food',
  date: '2026-07-31',
};

beforeEach(() => {
  store.reset();
});

describe('POST /expenses', () => {
  it('adds an expense successfully', async () => {
    const res = await request(app)
      .post('/expenses')
      .send(validExpense)
      .expect(201);

    expect(res.body).toMatchObject(validExpense);
    expect(res.body.id).toBeDefined();
  });

  it('returns 400 for invalid data', async () => {
    const res = await request(app)
      .post('/expenses')
      .send({ title: '', amount: -5, category: '', date: 'not-a-date' })
      .expect(400);

    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        'title must be a non-empty string',
        'category must be a non-empty string',
        'amount must be a positive number',
        'date must be a valid ISO date string (YYYY-MM-DD)',
      ])
    );
  });
});

describe('GET /expenses', () => {
  it('lists all expenses', async () => {
    await request(app).post('/expenses').send(validExpense);
    await request(app)
      .post('/expenses')
      .send({ ...validExpense, title: 'Bus fare', category: 'Transport' });

    const res = await request(app).get('/expenses').expect(200);

    expect(res.body).toHaveLength(2);
  });

  it('filters expenses by category', async () => {
    await request(app).post('/expenses').send(validExpense);
    await request(app)
      .post('/expenses')
      .send({ ...validExpense, title: 'Bus fare', category: 'Transport' });

    const res = await request(app)
      .get('/expenses')
      .query({ category: 'Food' })
      .expect(200);

    expect(res.body).toHaveLength(1);
    expect(res.body[0].category).toBe('Food');
  });
});

describe('GET /expenses/total', () => {
  it('returns the overall total', async () => {
    await request(app).post('/expenses').send(validExpense);
    await request(app)
      .post('/expenses')
      .send({ ...validExpense, amount: 10, category: 'Transport' });

    const res = await request(app).get('/expenses/total').expect(200);

    expect(res.body.total).toBe(25.5);
  });

  it('returns the total for a category', async () => {
    await request(app).post('/expenses').send(validExpense);
    await request(app)
      .post('/expenses')
      .send({ ...validExpense, amount: 10, category: 'Transport' });

    const res = await request(app)
      .get('/expenses/total')
      .query({ category: 'Food' })
      .expect(200);

    expect(res.body.total).toBe(15.5);
  });
});

describe('DELETE /expenses/:id', () => {
  it('deletes an expense successfully', async () => {
    const created = await request(app)
      .post('/expenses')
      .send(validExpense);

    const res = await request(app)
      .delete(`/expenses/${created.body.id}`)
      .expect(200);

    expect(res.body.id).toBe(created.body.id);

    const list = await request(app).get('/expenses');
    expect(list.body).toHaveLength(0);
  });

  it('returns 404 when expense is not found', async () => {
    const res = await request(app)
      .delete('/expenses/non-existent-id')
      .expect(404);

    expect(res.body.error).toBe('Expense not found');
  });
});
