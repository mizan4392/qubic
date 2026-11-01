import { MigrationInterface, QueryRunner } from 'typeorm'

export class AlignEntityColumns1792682132745 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE services
        ADD COLUMN IF NOT EXISTS noindex BOOLEAN NOT NULL DEFAULT false
    `)
    await queryRunner.query(`
      ALTER TABLE destinations
        ADD COLUMN IF NOT EXISTS noindex BOOLEAN NOT NULL DEFAULT false
    `)
    await queryRunner.query(`
      ALTER TABLE guide_articles
        ADD COLUMN IF NOT EXISTS noindex BOOLEAN NOT NULL DEFAULT false
    `)
    await queryRunner.query(`
      ALTER TABLE content_pages
        ADD COLUMN IF NOT EXISTS noindex BOOLEAN NOT NULL DEFAULT false
    `)
    await queryRunner.query(`
      ALTER TABLE inquiries
        ADD COLUMN IF NOT EXISTS admin_notes TEXT,
        ADD COLUMN IF NOT EXISTS origin VARCHAR(10),
        ADD COLUMN IF NOT EXISTS destination VARCHAR(10),
        ADD COLUMN IF NOT EXISTS departure_date VARCHAR(20),
        ADD COLUMN IF NOT EXISTS return_date VARCHAR(20),
        ADD COLUMN IF NOT EXISTS inquiry_type VARCHAR(30)
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE inquiries
        DROP COLUMN IF EXISTS inquiry_type,
        DROP COLUMN IF EXISTS return_date,
        DROP COLUMN IF EXISTS departure_date,
        DROP COLUMN IF EXISTS destination,
        DROP COLUMN IF EXISTS origin,
        DROP COLUMN IF EXISTS admin_notes
    `)
    await queryRunner.query(`ALTER TABLE content_pages DROP COLUMN IF EXISTS noindex`)
    await queryRunner.query(`ALTER TABLE guide_articles DROP COLUMN IF EXISTS noindex`)
    await queryRunner.query(`ALTER TABLE destinations DROP COLUMN IF EXISTS noindex`)
    await queryRunner.query(`ALTER TABLE services DROP COLUMN IF EXISTS noindex`)
  }
}
