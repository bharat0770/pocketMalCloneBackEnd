import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Anime } from "./anime.entity";
import { Repository } from "typeorm";

@Injectable()
export class AnimeService{
    constructor(
        @InjectRepository(Anime)
        private repo : Repository<Anime>
    ){}
    create(name : string, description : string, rating: number, year:Date ){
        const anime = this.repo.create({name, description, rating, year});
        return this.repo.save(anime);
    }
    findAll(){
        const animeList = this.repo.find(); 
        return animeList; 
    }
    findOne(id:number){
        return this.repo.findOne({where : {id}})
    }
    remove(id:number){
        return this.repo.delete(id); 
    }
}