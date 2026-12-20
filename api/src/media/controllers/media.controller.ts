import { Body, Controller, Post } from "@nestjs/common";
import { CreateWatchlistDTO } from "../../application/DTOs/create-watchlist.dto.js";
import { MediaService } from "../../application/services/media.service.js";


@Controller('media')
export class MediaController {

    constructor( private readonly mediaService: MediaService) {}
    
    @Post()
    async createMedia(@Body() createWatchlistDTO: CreateWatchlistDTO) {
        const media = await this.mediaService.createMedia(createWatchlistDTO)

        return {
            message: "Nova mídia adicionada com sucesso!",
            media: {
                id: media.id,
                title: media.title,
                type: media.type,
            }
        }
    }
} 