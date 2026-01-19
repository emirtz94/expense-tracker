import { prisma } from '../lib/prisma';

interface CreateCategoryDto {
  name: string;
  icon: string;
  color: string;
  type: string;
}
class CategoryService {
  public async findAll() {
    return prisma.category.findMany({
      orderBy: { name: 'asc' },
    });
  }

  public async create({ name, icon, color, type }: CreateCategoryDto) {
    return prisma.category.create({
      data: {
        name,
        icon,
        color,
        type,
      },
    });
  }

  public async delete(id: number) {
    return prisma.category.delete({
      where: { id },
    });
  }

  public async seedDefaults() {
    const defaults = [
      { name: 'Salary', icon: '', color: '#198754', type: 'income' },
      { name: 'Shopping', icon: '', color: '#0d6efd', type: 'expense' },
      { name: 'Food & Drink', icon: '', color: '#ffc107', type: 'expense' },
      { name: 'Transportation', icon: '', color: '#6c757d', type: 'expense' },
    ];

    for (const category of defaults) {
      await prisma.category.upsert({
        where: { name: category.name },
        update: {},
        create: category,
      });
    }
  }
}

export const categoryService = new CategoryService();
