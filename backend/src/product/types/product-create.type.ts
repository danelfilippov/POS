import { InferCreationAttributes } from 'sequelize';
import { Product } from '../product.model';

export type ProductCreateType = InferCreationAttributes<Product, { omit: 'category' }>;