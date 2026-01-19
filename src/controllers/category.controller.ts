import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { categoryService } from '../services/category.service';

class CategoryController {
  public async index(_req: Request, res: Response) {
    try {
      const categories = await categoryService.findAll();

      res.render('categories', { categories });
    } catch (error) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Internal server error');
    }
  }

  public async create(req: Request, res: Response) {
    try {
      const { name, icon, color, type } = req.body;

      await categoryService.create({
        name,
        icon,
        color,
        type,
      });
      res.redirect('/categories');
    } catch (error) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Internal Server error');
    }
  }

  public async delete(req: Request, res: Response) {
    try {
      await categoryService.delete(parseInt(req.params.id as string));
      res.redirect('/categories');
    } catch (error) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Internal Server error');
    }
  }
}

export const categoryController = new CategoryController();
