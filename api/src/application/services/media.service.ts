import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Media } from "../../database/entities/media.entity.js";
import { QueryFailedError, Repository } from "typeorm";
import { CreateWatchlistDTO } from "../DTOs/create-watchlist.dto.js";

@Injectable()
export class MediaService {
    constructor (@InjectRepository(Media) private readonly mediaRepository: Repository<Media>) {}

    async createMedia(data: CreateWatchlistDTO){
        const newMedia = this.mediaRepository.create(data)

        try {
            const info = await this.mediaRepository.save(newMedia)

            return info
        } catch (error: unknown) {
            if(error instanceof QueryFailedError && (error.driverError as {code?: string})?.code === '23505') {
                throw new ConflictException('Mídia já cadastrada!')
            }

            throw error
        }
    }
}