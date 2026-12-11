import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ CORS : autoriser Vercel + localhost
  app.enableCors({
    origin: [
      'http://localhost:3000',
      'https://mirleft.vercel.app',     // ← on mettra la vraie URL Vercel après
      'https://www.mirleft.com',
    ],
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    credentials: true,
  });

  // ✅ PORT dynamique (Railway injecte process.env.PORT)
  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`🚀 API running on port ${port}`);
}
bootstrap();
