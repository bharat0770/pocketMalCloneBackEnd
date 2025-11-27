import { Body, Controller, Get, Post } from "@nestjs/common";
import { AnimeService } from "./anime.service";

@Controller("anime")
export class AnimeController {
    constructor(private animeService: AnimeService) { }

    @Post()
    create(
        @Body('name') name: string,
        @Body('description') description: string,
        @Body('year') year: Date,
        @Body('rating') rating: number,
    ) {
        return this.animeService.create(name, description, rating, year);
    }
    @Get()
    getAll(){
        return this.animeService.findAll(); 
    }
}
