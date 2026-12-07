import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Category } from 'orm/entities/categories/Category';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const repository = getRepository(Category);
  try {
    const category = await repository.findOne(id, { relations: ['products'] });
    if (!category) {
      return next(new CustomError(404, 'General', `Category with id:${id} not found.`, ['Category not found.']));
    }
    res.customSuccess(200, 'Category found', category);
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
