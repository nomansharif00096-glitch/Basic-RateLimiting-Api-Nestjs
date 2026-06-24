import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    /***  
  
      Setting Rate limiting globally for amount of time(ttl)=10 secs, 
      and number of requests per ttl=2 
   
   ***/
    ThrottlerModule.forRoot({
      throttlers:[
        {
          ttl:10000, // 10 seconds
          limit:2
        },
      ]
    })
  ],
  controllers: [AppController],
  providers: [AppService,{
    provide: APP_GUARD,
    useClass:ThrottlerGuard
  }],
})
export class AppModule {}
