import { Controller, Get, Param, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { param } from 'framer-motion/client';
import { number } from 'framer-motion';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get("/hello")
  getHello(): string {
    return this.appService.getHello();
  }

@Get("/hola")
  gethola(): string {
    return this.appService.gethola();
  }

  @Get("/time")
  getTime(): object {
    return this.appService.getTime();
  }
  @Get("/suma/ :a/:b")
  getSuma(@Param ('a') a :number, @Param ('b') b :number): number {
    return this.appService.getSuma();}
}
