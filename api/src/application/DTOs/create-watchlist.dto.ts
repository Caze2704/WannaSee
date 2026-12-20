import { IsEnum, IsNotEmpty, IsString, MaxLength } from "class-validator"
import { MediaType } from "../../domain/enums/MediaType.enum.js"
import { Transform } from "class-transformer"

export class CreateWatchlistDTO {

    @IsString()
    @IsNotEmpty()
    @Transform(({value}) => (typeof value === 'string' ? value.trim() : value))
    @MaxLength(179)
    title: string

    @IsEnum(MediaType)
    type: MediaType

}