import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Category } from 'orm/entities/categories/Category';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const { name, description } = req.body;
  const repository = getRepository(Category);
  try {
    const category = await repository.findOne(id);
    if (!category) {
      return next(new CustomError(404, 'General', `Category with id:${id} not found.`, ['Category not found.']));
    }
    if (name !== undefined) category.name = name;
    if (description !== undefined) category.description = description;
    const saved = await repository.save(category);
    res.customSuccess(200, 'Category successfully updated.', saved);
  } catch (err) {
    return next(new CustomError(409, 'Raw', `Category '${id}' can't be updated.`, null, err));
  }
};
