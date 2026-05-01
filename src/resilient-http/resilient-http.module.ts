import { DynamicModule, Module } from '@nestjs/common';
import { HTTP_OPTIONS, ResilientHttpOptions } from './resilient-http.types';
import { ResilientHttpService } from './resilient-http.service';

@Module({})
export class ResilientHttpModule {
  static forRoot(options: ResilientHttpOptions = {}): DynamicModule {
    const { ...moduleOptions } = options;
    return {
      module: ResilientHttpModule,
      global: true,
      providers: [
        ResilientHttpService,
        {
          provide: HTTP_OPTIONS,
          useValue: moduleOptions,
        },
      ],
      exports: [ResilientHttpService],
    };
  }
}