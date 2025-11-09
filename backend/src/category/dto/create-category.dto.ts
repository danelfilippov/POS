// src/category/dto/create-category.dto.ts
import { CategoryCreateType } from '../category.model';
import {IsNotEmpty, IsString} from "class-validator";
import {ApiProperty} from "@nestjs/swagger";

export class CreateCategoryDto implements CategoryCreateType {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    readonly name: string;
}