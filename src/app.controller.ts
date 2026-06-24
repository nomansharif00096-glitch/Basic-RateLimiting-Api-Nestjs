import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { SkipThrottle, Throttle } from '@nestjs/throttler';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Automatically default rate-limiting applied for this route
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // Skipping rate-limiting for this route with [SkipThrottle()]
  @SkipThrottle()
  @Get('users')
  getUsers():string[]{
    return this.appService.getUsers();
  }

  // Overriding rate-limiting paramters(ttl,limit) for this route
  @Throttle({default:{ttl:10000,limit:5}})
  @Get('users/posts')
  getUsersPosts():{}{
    return this.appService.getUsersPosts();
  }
}
