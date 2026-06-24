import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getUsers():string[]{
   const users=['Noman','subhan','adnan','zeeshan'];
   return users;
  }
  getUsersPosts(){
    const posts={
      "post1":"This is post 1",
      "post2":"This is post 2",
      "post3":"This is post 3",
    }
    return posts;
  }
}
