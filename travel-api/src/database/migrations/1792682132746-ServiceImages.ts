import { MigrationInterface, QueryRunner } from 'typeorm'

export class ServiceImages1792682132746 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE services
        ADD COLUMN IF NOT EXISTS image_url VARCHAR(500),
        ADD COLUMN IF NOT EXISTS image_alt VARCHAR(200)
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE services
        DROP COLUMN IF EXISTS image_alt,
        DROP COLUMN IF EXISTS image_url
    `)
  }
}
