import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Category } from 'orm/entities/categories/Category';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const repository = getRepository(Category);
  try {
    const category = await repository.findOne(id);
    if (!category) {
      return next(new CustomError(404, 'General', 'Not Found', [`Category with id:${id} doesn't exists.`]));
    }
    await repository.delete(id);
    res.customSuccess(200, 'Category successfully deleted.', { id: category.id, name: category.name });
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
