import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Media } from '../../database/entities/media.entity.js';
import { FindOptionsWhere, ILike, QueryFailedError, Repository } from 'typeorm';
import { CreateWatchlistDTO } from '../DTOs/create-watchlist.dto.js';
import { FilterMediaDTO } from '../DTOs/filter-media.dto.js';

@Injectable()
export class MediaService {
  constructor(
    @InjectRepository(Media)
    private readonly mediaRepository: Repository<Media>,
  ) {}

  async createMedia(data: CreateWatchlistDTO) {
    const newMedia = this.mediaRepository.create(data);

    try {
      const info = await this.mediaRepository.save(newMedia);

      return info;
    } catch (error: unknown) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string })?.code === '23505'
      ) {
        throw new ConflictException('Mídia já cadastrada!');
      }

      throw error;
    }
  }

  async listMedia(filter?: FilterMediaDTO) {
    const where: FindOptionsWhere<Media> = {};

    if (filter?.title) {
      where.title = ILike(`%${filter.title}%`);
    }

    if (filter?.status) {
      where.status = filter.status;
    }

    if (filter?.type) {
      where.type = filter.type;
    }

    return this.mediaRepository.find({
      where,
      order: {
        createdAt: 'desc',
      },
    });
  }

  async getMedia(id: number) {
    const media = await this.mediaRepository.findOne({
        where: {id}
    })

    if(!media) throw new NotFoundException('Mídia não encontrada')

    return media
  }

  async deleteMedia(id: number) {
    const media = await this.mediaRepository.findOne({
        where: {id}
    })

    if(!media) throw new NotFoundException('Mídia não encontrada')

    const removed = await this.mediaRepository.remove(media)

    return removed
  }
}
