import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Category } from 'orm/entities/categories/Category';
import { CustomError } from 'utils/response/custom-error/CustomError';
export const list = async (req: Request, res: Response, next: NextFunction) => {
  const repository = getRepository(Category);
  try {
    const categories = await repository.find({ relations: ['products'] });
    res.customSuccess(200, 'List of categories.', categories);
  } catch (err) {
    return next(new CustomError(400, 'Raw', "Can't retrieve list of categories.", null, err));
  }
};
