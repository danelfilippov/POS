// src/product/product.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Product } from './product.model';
import { CreateProductDto } from './dto/create-product.dto';
import { Category } from '../category/category.model';

@Injectable()
export class ProductService {
    constructor(
        @InjectModel(Product)
        private readonly productModel: typeof Product,

        @InjectModel(Category)
        private readonly categoryModel: typeof Category,
    ) {}

    async create(productDto: CreateProductDto): Promise<Product> {
        const category = await this.categoryModel.findByPk(productDto.categoryId);
        if (!category) {
            throw new NotFoundException(`Category with ID ${productDto.categoryId} not found`);
        }
        return this.productModel.create({...productDto,
            quantity: productDto.quantity || 0
        });
    }

    async findOne(id: number): Promise<Product> {
        const product = await this.productModel.findByPk(id, { include: [Category] });
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }

    async remove(id: number): Promise<void> {
        const product = await this.findOne(id);
        await product.destroy();
    }

    async countAll(): Promise<number> {
        return this.productModel.count();
    }

    async getStock(id: number): Promise<{ stock: number }> {
        const product = await this.findOne(id);
        return { stock: product.quantity };
    }
}