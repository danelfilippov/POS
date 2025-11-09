// src/category/category.controller.ts
import { Controller, Get, Post, Body, Delete, Param } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ApiResponse } from "@nestjs/swagger";

@Controller('api')
export class CategoryController {
    constructor(private readonly categoryService: CategoryService) {}

    @Post('addCategory')
    create(@Body() createCategoryDto: CreateCategoryDto) {
        return this.categoryService.create(createCategoryDto);
    }

    @ApiResponse({ status: 204 })
    @Get('getCategories')
    findAll() {
        console.log('aaaaaaaaaaaaaaaaaaa')
        return this.categoryService.findAll();
    }

    @Delete('deleteCategory/:id')
    async remove(@Param('id') id: number) {
        return this.categoryService.remove(id);
    }
}