// src/category/category.model.ts
import { Table, Model, Column, HasMany } from 'sequelize-typescript';
import { InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';
import { Product } from '../product/product.model';

@Table
export class Category extends Model<
    InferAttributes<Category>,
    InferCreationAttributes<Category, { omit: 'products' }>
> {
    @Column
    declare name: string;

    @HasMany(() => Product)
    declare products: CreationOptional<Product[]>;
}

// Create type for creation attributes
export type CategoryCreateType = InferCreationAttributes<Category, { omit: 'products' }>;