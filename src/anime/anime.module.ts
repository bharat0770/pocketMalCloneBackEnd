import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Anime } from "./anime.entity";
import { AnimeController } from "./anime.controller";
import { AnimeService } from "./anime.service";

@Module({
    imports : [TypeOrmModule.forFeature([Anime])],
    controllers : [AnimeController], 
    providers : [AnimeService],
})
export class AnimeModule{}; 