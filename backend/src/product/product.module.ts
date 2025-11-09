import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Product } from './product.model';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { CategoryModule } from '../category/category.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Product]),
    CategoryModule, // Import CategoryModule to access its providers
  ],
  providers: [ProductService],
  controllers: [ProductController],
  exports: [SequelizeModule],
})
export class ProductModule {}