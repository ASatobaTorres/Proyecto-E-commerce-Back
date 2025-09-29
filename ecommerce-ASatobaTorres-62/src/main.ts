import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const swaggerDoc = new DocumentBuilder()
    .setTitle('PI BACKEND')
    .setDescription(
      'Documentación de la API para la plataforma de ecommerce realizada como Proyecto Integrador.',
    )
    .setVersion('1.0.0')
    .setContact(
      'Andrés Satoba Torres',
      'https://github.com/ASatobaTorres',
      '1118andrestorres@gmail.com',
    )
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .addServer('http://localhost:3000', 'Servidor local')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Introduce el token JWT para autenticarte',
      },
      'access-token',
    );
  // console.log(swaggerDoc.build());
  const document = SwaggerModule.createDocument(app, swaggerDoc.build());

  SwaggerModule.setup('api', app, document);

  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
