import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { transactionService } from '../services/transaction.service';
import { categoryService } from '../services/category.service';

class TransactionController {
  public async index(_req: Request, res: Response): Promise<void> {
    try {
      const [categories, transactions, categoryData, monthlyData, summary] = await Promise.all([
        categoryService.findAll(),
        transactionService.findAll(),
        transactionService.getCategoryBreakdown(),
        transactionService.getMonthlyData(),
        transactionService.getSummary()
      ]);

      res.render('home', {
        categories,
        transactions: transactions.map((t) => ({ ...t, amount: Number(t.amount) })),
        categoryLabels: categoryData.labels,
        categoryValues: categoryData.values,
        categoryColors: categoryData.colors,
        monthlyLabels: monthlyData.labels,
        monthlyIncome: monthlyData.income,
        monthlyExpenses: monthlyData.expenses,
        ...summary
      });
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

      res.redirect('/');
    } catch (error) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error creating transactions');
    }
  }

  public async delete(req: Request, res: Response) {
    try {
      await transactionService.delete(parseInt(req.params.id as string))
      res.redirect('/');
    } catch(error) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error deleting transaction')
    }
  }
}

export const transactionController = new TransactionController();
