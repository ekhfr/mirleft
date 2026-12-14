import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS : lire depuis variable d'env OU utiliser la liste par défaut
  const corsOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',')
    : [
        'http://localhost:3000',
        'https://mirleft.vercel.app',
        'https://www.mirleft.com',
        'https://mirleft.com',
        'https://mirleft-jdud-b53n5xdd6-none-9889.vercel.app',
      ];

  app.enableCors({
    origin: corsOrigins,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    credentials: true,
  });

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log('API running on port ' + port);
  console.log('CORS origins:', corsOrigins);
}
bootstrap();