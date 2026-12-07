import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Product } from 'orm/entities/products/Product';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  const repository = getRepository(Product);
  try {
    const products = await repository.find({ relations: ['category'] });
    res.customSuccess(200, 'List of products.', products);
  } catch (err) {
    return next(new CustomError(400, 'Raw', "Can't retrieve list of products.", null, err));
  }
};
