import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app/app.module';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Get config service before setting up other things
  const configService = app.get(ConfigService);
  const port = configService.get('port') || 3000; // Fallback to 3000 if not in config

  // Set validation pipe first
  app.useGlobalPipes(new ValidationPipe());

  // Swagger setup
  const config = new DocumentBuilder()
      .setTitle('POS API')
      .setDescription('API FOR POS')
      .setVersion('1.0')
      .addTag('POS API')
      .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // Enable CORS for external devices (important!)
  app.enableCors();

  // Listen only once with the configured port and host
  await app.listen(port, '0.0.0.0');
  console.log(`Server running on ${await app.getUrl()}`);
}

bootstrap();
