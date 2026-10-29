import { MigrationInterface, QueryRunner } from 'typeorm'

export class ExtendInquiryRecords1792682132746 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS admin_notes TEXT`)
    await queryRunner.query(`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS origin VARCHAR(10)`)
    await queryRunner.query(`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS destination VARCHAR(10)`)
    await queryRunner.query(`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS departure_date VARCHAR(20)`)
    await queryRunner.query(`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS return_date VARCHAR(20)`)
    await queryRunner.query(`ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS inquiry_type VARCHAR(30)`)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE inquiries DROP COLUMN IF EXISTS inquiry_type`)
    await queryRunner.query(`ALTER TABLE inquiries DROP COLUMN IF EXISTS return_date`)
    await queryRunner.query(`ALTER TABLE inquiries DROP COLUMN IF EXISTS departure_date`)
    await queryRunner.query(`ALTER TABLE inquiries DROP COLUMN IF EXISTS destination`)
    await queryRunner.query(`ALTER TABLE inquiries DROP COLUMN IF EXISTS origin`)
    await queryRunner.query(`ALTER TABLE inquiries DROP COLUMN IF EXISTS admin_notes`)
  }
}
