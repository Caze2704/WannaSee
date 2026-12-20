import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateMediaTable1797795740856 implements MigrationInterface {
    name = 'CreateMediaTable1797795740856'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."media_type_enum" AS ENUM('filme', 'série', 'livro')`);
        await queryRunner.query(`CREATE TYPE "public"."media_status_enum" AS ENUM('quero ver', 'assistindo', 'visto')`);
        await queryRunner.query(`CREATE TABLE "media" ("id" SERIAL NOT NULL, "title" character varying(179) NOT NULL, "type" "public"."media_type_enum" NOT NULL, "status" "public"."media_status_enum" NOT NULL DEFAULT 'quero ver', "comments" text, "rating" integer, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_media_title_type" UNIQUE ("title", "type"), CONSTRAINT "PK_f4e0fcac36e050de337b670d8bd" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "media"`);
        await queryRunner.query(`DROP TYPE "public"."media_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."media_type_enum"`);
    }

}
