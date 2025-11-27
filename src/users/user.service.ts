import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import bcrypt from "node_modules/bcryptjs";
import { Repository } from "typeorm";
import { User } from "./user.entity";


@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private repo: Repository<User>, 
        private jwtService : JwtService
    ) { }

    register(email: string, password: string) {
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt);
        const user = this.repo.create({ email: email, password: hashedPassword });
        return this.repo.save(user);
    }

    async login(email: string, password: string) {
        const user = await this.repo.findOne({ where: { email: email } });
        console.log("got user", user);
        if (!user) {
            throw new UnauthorizedException("invalid email or password");
        }
         console.log("cheking password");

        const compare = await bcrypt.compare(password, user.password);
        
        console.log("cheked password", compare);
        if (!compare) {
            throw new UnauthorizedException("invalid email or password");
        }
        const accessToken = this.jwtService.sign({email : user.email}); 
        console.log("accessToken ",accessToken); 
        return accessToken;
    }

    findAll() {
        return this.repo.find();
    }

}