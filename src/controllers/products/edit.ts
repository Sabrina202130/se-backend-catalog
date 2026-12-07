import { Request, Response, NextFunction } from 'express';
import { Category } from 'orm/entities/categories/Сategory';
import { getRepository } from 'typeorm';

import { Product } from 'orm/entities/products/Product';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const { name, price, categoryId } = req.body;
  const repository = getRepository(Product);
  try {
    const product = await repository.findOne(id);
    if (!product) {
      return next(new CustomError(404, 'General', `Product with id:${id} not found.`, ['Product not found.']));
    }
    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (categoryId !== undefined) {
      const category = await getRepository(Category).findOne(categoryId);
      if (!category) {
        return next(
          new CustomError(404, 'General', `Category with id:${categoryId} not found.`, ['Category not found.']),
        );
      }
      product.category = category;
    }
    const saved = await repository.save(product);
    res.customSuccess(200, 'Product successfully updated.', saved);
  } catch (err) {
    return next(new CustomError(409, 'Raw', `Product '${id}' can't be updated.`, null, err));
  }
};
