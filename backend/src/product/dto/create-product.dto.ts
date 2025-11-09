// src/product/dto/create-product.dto.ts
import { ProductCreateType } from '../types/product-create.type';
import {ApiProperty} from "@nestjs/swagger";
import {IsNotEmpty, IsNumber, IsString} from "class-validator";

export class CreateProductDto implements ProductCreateType {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    readonly name: string;

    @ApiProperty()
    @IsNotEmpty()
    readonly price: number;

    @ApiProperty()
    @IsNotEmpty()
    readonly categoryId: number;

    @ApiProperty()
    @IsNotEmpty()
    readonly quantity: number;
}