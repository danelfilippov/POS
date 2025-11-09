// src/category/category.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Category } from './category.model';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoryService {
    constructor(
        @InjectModel(Category)
        private categoryModel: typeof Category,
    ) {}

    async create(category: CreateCategoryDto): Promise<Category> {
        return this.categoryModel.create(category);
    }

    async findAll(): Promise<Category[]> {
        return this.categoryModel.findAll({
            include: ['products'],
        });
    }

    async remove(id: number): Promise<void> {
        const category = await this.categoryModel.findByPk(id);
        if (!category) {
            throw new NotFoundException(`Category with ID ${id} not found`);
        }
        await category.destroy();
    }
}