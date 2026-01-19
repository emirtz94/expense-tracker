import { Decimal } from '../generated/prisma/internal/prismaNamespace';
import { prisma } from '../lib/prisma';

interface CreateTransactionDto {
  description: string;
  amount: number;
  categoryId: number;
  date?: Date;
}

class TransactionService {
  public async create({ description, amount, categoryId, date }: CreateTransactionDto) {
    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!category) {
      throw new Error('Category not found');
    }

    return prisma.transaction.create({
      data: {
        description,
        amount: new Decimal(Math.abs(amount)),
        type: category.type,
        categoryId,
        date: date || new Date(),
      },
      include: {
        category: true,
      },
    });
  }

  public async findAll() {
    return prisma.transaction.findMany({
      include: { category: true },
      orderBy: { date: 'desc' },
    });
  }

  public async getCategoryBreakdown() {
    const transactions = await this.findAll();

    const breakdown: Record<string, { amount: number; color: string }> = {};

    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const catName = t.category.name;
        if (!breakdown[catName]) {
          breakdown[catName] = { amount: 0, color: t.category.color };
        }

        breakdown[catName].amount += Number(t.amount);
      });

    return {
      labels: Object.keys(breakdown),
      values: Object.values(breakdown).map((b) => b.amount),
      colors: Object.values(breakdown).map((b) => b.color),
    };
  }

  public async getMonthlyData() {
    const transactions = await this.findAll();

    const months: Record<string, { income: number; expenses: number }> = {};
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    transactions.forEach((t) => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(date.getMonth()).padStart(2, '0')}`;
      if (!months[key]) {
        months[key] = { income: 0, expenses: 0 };
      }

      if (t.type === 'income') {
        months[key].income += Number(t.amount);
      } else {
        months[key].expenses += Number(t.amount);
      }
    });

    const sortedKeys = Object.keys(months).sort().slice(-6);
    return {
      labels: sortedKeys.map((k) => monthNames[parseInt(k.split('-')[1])]),
      income: sortedKeys.map((k) => months[k].income),
      expenses: sortedKeys.map((k) => months[k].expenses),
    };
  }

  public async getSummary() {
    const transactions = await this.findAll();

    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum: number, t) => sum + Number(t.amount), 0);

    const expenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum: number, t) => sum + Number(t.amount), 0);

    return {
      balance: (income - expenses).toFixed(2),
      income: income.toFixed(2),
      expenses: expenses.toFixed(2),
    };
  }

  public async delete(id: number) {
    console.log({id})
    return prisma.transaction.delete({
      where: { id },
    });
  }
}

export const transactionService = new TransactionService();
