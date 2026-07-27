import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { env } from 'config/env.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = env.port ?? 3000;
  await app.listen(port, () => {
    console.log(`server is running at ${port}`);
  });
}
bootstrap();
