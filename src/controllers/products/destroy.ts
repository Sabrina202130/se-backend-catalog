import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Product } from 'orm/entities/products/Product';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const repository = getRepository(Product);
  try {
    const product = await repository.findOne(id);
    if (!product) {
      return next(new CustomError(404, 'General', 'Not Found', [`Product with id:${id} doesn't exists.`]));
    }
    await repository.delete(id);
    res.customSuccess(200, 'Product successfully deleted.', { id: product.id, name: product.name });
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
