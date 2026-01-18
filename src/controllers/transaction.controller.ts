import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { transactionService } from '../services/transaction.service';
import { categoryService } from '../services/category.service';

export class TransactionController {
  public async index(_req: Request, res: Response): Promise<void> {
    try {
      const [categories] = await Promise.all([
        categoryService.findAll(),
      ]);
      res.render('home', { categories });
    } catch (error) {
      console.log({ error });
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Server error');
    }
  }

  public async create(req: Request, res: Response): Promise<void> {
    try {
      const { description, amount, categoryId, date } = req.body;
      await transactionService.create({
        description,
        amount: parseFloat(amount),
        categoryId: parseInt(categoryId),
        date: date ? new Date(date) : undefined,
      });

      res.redirect('/')
    } catch (error) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error creating transactions');
    }
  }
}

export const transactionController = new TransactionController();
