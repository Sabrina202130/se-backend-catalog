import { Request, Response, NextFunction } from 'express';
import { Category } from 'orm/entities/categories/Сategory';
import { getRepository } from 'typeorm';

import { Product } from 'orm/entities/products/Product';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { name, price, categoryId } = req.body;
  try {
    const category = await getRepository(Category).findOne(categoryId);
    if (!category) {
      return next(
        new CustomError(404, 'General', `Category with id:${categoryId} not found.`, ['Category not found.']),
      );
    }

    const product = new Product();
    product.name = name;
    product.price = price;
    product.category = category;

    const saved = await getRepository(Product).save(product);
    res.customSuccess(200, 'Product successfully created.', saved);
  } catch (err) {
    return next(new CustomError(409, 'Raw', `Product '${name}' can't be created.`, null, err));
  }
};
