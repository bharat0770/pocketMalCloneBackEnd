import { Body, Controller, Get, Post } from "@nestjs/common";
import { UserService } from "./user.service";
// import bcrypt  from "node_modules/bcryptjs";


@Controller("user")
export class UserController {
    constructor(
        private userService: UserService
    ) { }
    @Post("register")
    create(
        @Body("email") email: string,
        @Body("password") password: string
    ) {
        return this.userService.register(email, password);
    }
    @Post("login")
    login(
        @Body("email") email: string,
        @Body("password") password: string
    ) {
        return this.userService.login(email, password); 
    }
    @Get("all")
    findAll() {
        return this.userService.findAll();
    }

}