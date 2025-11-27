import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { JwtModule } from "@nestjs/jwt";

@Module({
    imports : [JwtModule.register({
        secret : "shhh", 
        
    }), TypeOrmModule.forFeature([User])], 
    controllers  : [UserController], 
    providers : [UserService]

})
export class userModule{}; 