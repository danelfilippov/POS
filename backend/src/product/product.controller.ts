// src/product/product.controller.ts
import { Controller, Post, Body, Get, Delete, Param } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import {CreateUserDTO} from "../modules/user/DTO";
import {ApiResponse} from "@nestjs/swagger";

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) {}

    @ApiResponse({ status: 204, type: CreateProductDto})
    @Post('addProduct')
    create(@Body() createProductDto: CreateProductDto) {
        return this.productService.create(createProductDto);
    }

    @ApiResponse({ status: 204})
    @Get('stock/:id')
    async getStock(@Param('id') id: number) {
        return this.productService.getStock(id);
    }

    @Get('getproduct:id')
    async findOne(@Param('id') id: number) {
        return this.productService.findOne(id);
    }

    @Delete(':id')
    async remove(@Param('id') id: number) {
        return this.productService.remove(id);
    }

    @Get('count')
    async countAll() {
        return this.productService.countAll();
    }
}