import { PartialType } from "@nestjs/mapped-types";
import { CreateWatchlistDTO } from "./create-watchlist.dto.js";
import { MediaStatus } from "../../domain/enums/MediaStatus.enum.js";
import { IsEnum, IsInt, IsOptional, IsString, Max, Min, ValidateIf } from "class-validator";

export class UpdateWatchlistDTO extends PartialType(CreateWatchlistDTO) {

    @ValidateIf((o) => o.status !== undefined)
    @IsEnum(MediaStatus)
    status?: MediaStatus

    @IsString()
    @IsOptional()
    comments?: string | null

    @IsInt()
    @Min(0)
    @Max(10)
    @IsOptional()
    rating?: number | null

}