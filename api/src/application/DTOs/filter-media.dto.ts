import { IsEnum, IsOptional, IsString, MaxLength } from "class-validator";
import { MediaStatus } from "../../domain/enums/MediaStatus.enum.js";
import { MediaType } from "../../domain/enums/MediaType.enum.js";
import { Transform } from "class-transformer";

export class FilterMediaDTO {

    @IsString()
    @IsOptional()
    @Transform(({value}) => (typeof value === 'string' ? value.trim() : value))
    @MaxLength(179)
    title?: string

    @IsEnum(MediaType)
    @IsOptional()
    type?: MediaType

    @IsEnum(MediaStatus)
    @IsOptional()
    status?: MediaStatus
}