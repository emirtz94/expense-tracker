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
}

export const transactionService = new TransactionService();
