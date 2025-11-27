import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnimeModule } from './anime/anime.module';
import { userModule } from './users/user.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
       type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root@123',
      database: 'pockerMalClone',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AnimeModule,
    userModule, 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}




