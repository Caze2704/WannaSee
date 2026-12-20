import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { CreateWatchlistDTO } from '../../application/DTOs/create-watchlist.dto.js';
import { MediaService } from '../../application/services/media.service.js';
import { FilterMediaDTO } from '../../application/DTOs/filter-media.dto.js';
import { UpdateWatchlistDTO } from '../../application/DTOs/update-watchlist.dto.js';

@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post()
  async createMedia(@Body() createWatchlistDTO: CreateWatchlistDTO) {
    const media = await this.mediaService.createMedia(createWatchlistDTO);

    return {
      message: 'Nova mídia adicionada com sucesso!',
      media: {
        id: media.id,
        title: media.title,
        type: media.type,
      },
    };
  }

  @Get()
  async listMedia(@Query() filterMediaDTO?: FilterMediaDTO) {
    const mediaList = await this.mediaService.listMedia(filterMediaDTO);

    return { mediaList };
  }

  @Get(':id')
  async getMedia(@Param('id', ParseIntPipe) id: number) {
    const media = await this.mediaService.getMedia(id);

    return { media };
  }

  @Delete(':id')
  async deleteMedia(@Param('id', ParseIntPipe) id: number) {
    const media = await this.mediaService.deleteMedia(id);

    return { media };
  }

  @Patch(':id')
  async updateMedia(@Body() updateWatchlistDTO: UpdateWatchlistDTO, @Param('id', ParseIntPipe) id: number) {
    const media = await this.mediaService.updateMedia(updateWatchlistDTO, id);

    return { media };
  }
}
