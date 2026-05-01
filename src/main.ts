import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Server } from 'http';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const httpServer = app.getHttpServer() as Server;

  // The number of milliseconds of inactivity a server needs to wait for additional incoming data
  httpServer.keepAliveTimeout = 65_000;
  // Limit the amount of time the parser will wait to receive the complete HTTP headers
  // need set > keepAliveTimeout to avoid the client disconnecting before the server has a chance to respond
  httpServer.headersTimeout = 66_000;
  // Sets the timeout value in milliseconds for receiving the entire request from the client
  httpServer.requestTimeout = 30_000;

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
