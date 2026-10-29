import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddContentNoindex1792682132745 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE services
        ADD COLUMN noindex BOOLEAN NOT NULL DEFAULT false;
      ALTER TABLE destinations
        ADD COLUMN noindex BOOLEAN NOT NULL DEFAULT false;
      ALTER TABLE guide_articles
        ADD COLUMN noindex BOOLEAN NOT NULL DEFAULT false;
      ALTER TABLE content_pages
        ADD COLUMN noindex BOOLEAN NOT NULL DEFAULT false;
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE content_pages DROP COLUMN noindex;
      ALTER TABLE guide_articles DROP COLUMN noindex;
      ALTER TABLE destinations DROP COLUMN noindex;
      ALTER TABLE services DROP COLUMN noindex;
    `)
  }
}
