import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Media } from "../../database/entities/media.entity.js";
import { MediaController } from "../controllers/media.controller.js";
import { MediaService } from "../../application/services/media.service.js";

@Module({
    imports: [TypeOrmModule.forFeature([Media])],
    controllers: [MediaController],
    providers: [MediaService]
})
export class MediaModule {}
