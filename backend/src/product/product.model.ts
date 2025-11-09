// src/product/product.model.ts
import { Table, Model, Column, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';
import { Category } from '../category/category.model';

@Table
export class Product extends Model<
    InferAttributes<Product>,
    InferCreationAttributes<Product, { omit: 'category' }>
> {
    @Column
    declare name: string;

    @Column
    declare price: number;

    @ForeignKey(() => Category)
    @Column
    declare categoryId: number;

    @BelongsTo(() => Category)
    declare category: CreationOptional<Category>;

    @Column
    declare quantity: number;
}