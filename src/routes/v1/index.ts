import { Router } from 'express';

import auth from './auth';
import categories from './categories';
import products from './products';
import users from './users';

const router = Router();

router.use('/auth', auth);
router.use('/users', users);
router.use('/categories', categories);
router.use('/products', products);
export default router;
