import { MigrationInterface, QueryRunner } from 'typeorm'

export class DestinationImageAlt1792682132747 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE destinations
        ADD COLUMN IF NOT EXISTS image_alt VARCHAR(200)
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE destinations
        DROP COLUMN IF EXISTS image_alt
    `)
  }
}