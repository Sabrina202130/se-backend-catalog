import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Product } from 'orm/entities/products/Product';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const repository = getRepository(Product);
  try {
    const product = await repository.findOne(id, { relations: ['category'] });
    if (!product) {
      return next(new CustomError(404, 'General', `Product with id:${id} not found.`, ['Product not found.']));
    }
    res.customSuccess(200, 'Product found', product);
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
