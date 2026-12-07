import { Request, Response, NextFunction } from 'express';
import { Category } from 'orm/entities/categories/Сategory';
import { getRepository } from 'typeorm';

import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { name, description } = req.body;
  const repository = getRepository(Category);
  try {
    const category = new Category();
    category.name = name;
    category.description = description;
    const saved = await repository.save(category);
    res.customSuccess(200, 'Category successfully created.', saved);
  } catch (err) {
    return next(new CustomError(409, 'Raw', `Category '${name}' can't be created.`, null, err));
  }
};
