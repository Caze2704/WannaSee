import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from "typeorm";
import { MediaType } from "../../domain/enums/MediaType.enum.js";
import { MediaStatus } from "../../domain/enums/MediaStatus.enum.js";

@Unique('UQ_media_title_type', ['title', 'type'])
@Entity()
export class Media {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'varchar', length: 179}) // maior nome de filme da história KKKK
    title: string

    @Column({ type: 'enum', enum: MediaType})
    type: MediaType

    @Column({ type: 'enum', enum: MediaStatus, default: MediaStatus.want})
    status: MediaStatus

    @Column({ type: 'text', nullable: true})
    comments: string | null

    @Column({ type: 'integer', nullable: true})
    rating: number | null

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}