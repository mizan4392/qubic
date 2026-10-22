import { MigrationInterface, QueryRunner } from 'typeorm'

export class InitialSchema1792682132744 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Enable UUID extension
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`)

    // Admin Users table
    await queryRunner.query(`
      CREATE TABLE admin_users (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        name VARCHAR(100),
        role VARCHAR(20) NOT NULL DEFAULT 'editor',
        is_active BOOLEAN NOT NULL DEFAULT true,
        last_login_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        deleted_at TIMESTAMPTZ
      )
    `)

    // Site Settings table (singleton)
    await queryRunner.query(`
      CREATE TABLE site_settings (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        site_name VARCHAR(100) NOT NULL DEFAULT 'Qubic International Travel',
        tagline VARCHAR(200) NOT NULL DEFAULT 'Your trusted travel partner',
        logo_url VARCHAR(500),
        phone VARCHAR(50),
        whatsapp VARCHAR(50),
        email VARCHAR(255),
        address TEXT,
        hours VARCHAR(100),
        map_embed TEXT,
        socials JSONB NOT NULL DEFAULT '{}',
        hero_title VARCHAR(200) NOT NULL DEFAULT 'Your World, Simplified.',
        hero_subtitle TEXT,
        seo_title VARCHAR(200),
        seo_description TEXT,
        favicon_url VARCHAR(500),
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        deleted_at TIMESTAMPTZ
      )
    `)

    // Services table
    await queryRunner.query(`
      CREATE TABLE services (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title VARCHAR(200) NOT NULL,
        slug VARCHAR(220) NOT NULL UNIQUE,
        description TEXT,
        icon VARCHAR(100),
        "order" INTEGER NOT NULL DEFAULT 0,
        published BOOLEAN NOT NULL DEFAULT false,
        content JSONB NOT NULL DEFAULT '{}',
        seo_title VARCHAR(200),
        seo_description TEXT,
        seo_image VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        deleted_at TIMESTAMPTZ
      )
    `)

    // Create indexes for services
    await queryRunner.query(`CREATE INDEX idx_services_published_order ON services (published, "order")`)

    // Destinations table
    await queryRunner.query(`
      CREATE TABLE destinations (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title VARCHAR(200) NOT NULL,
        slug VARCHAR(220) NOT NULL UNIQUE,
        country VARCHAR(100),
        description TEXT,
        image_url VARCHAR(500),
        price VARCHAR(50),
        "order" INTEGER NOT NULL DEFAULT 0,
        published BOOLEAN NOT NULL DEFAULT false,
        seo_title VARCHAR(200),
        seo_description TEXT,
        seo_image VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        deleted_at TIMESTAMPTZ
      )
    `)

    await queryRunner.query(`CREATE INDEX idx_destinations_published_order ON destinations (published, "order")`)

    // Guide Articles table
    await queryRunner.query(`
      CREATE TABLE guide_articles (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title VARCHAR(200) NOT NULL,
        slug VARCHAR(220) NOT NULL UNIQUE,
        country VARCHAR(100),
        description TEXT,
        content JSONB NOT NULL DEFAULT '{}',
        requirements TEXT[] NOT NULL DEFAULT '{}',
        steps TEXT[] NOT NULL DEFAULT '{}',
        faqs JSONB NOT NULL DEFAULT '[]',
        "order" INTEGER NOT NULL DEFAULT 0,
        published BOOLEAN NOT NULL DEFAULT false,
        seo_title VARCHAR(200),
        seo_description TEXT,
        seo_image VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        deleted_at TIMESTAMPTZ
      )
    `)

    await queryRunner.query(`CREATE INDEX idx_guide_articles_published_order ON guide_articles (published, "order")`)

    // Content Pages table
    await queryRunner.query(`
      CREATE TABLE content_pages (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title VARCHAR(200) NOT NULL,
        slug VARCHAR(220) NOT NULL UNIQUE,
        description TEXT,
        content JSONB NOT NULL DEFAULT '{}',
        "order" INTEGER NOT NULL DEFAULT 0,
        published BOOLEAN NOT NULL DEFAULT false,
        seo_title VARCHAR(200),
        seo_description TEXT,
        seo_image VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        deleted_at TIMESTAMPTZ
      )
    `)

    await queryRunner.query(`CREATE INDEX idx_content_pages_published_order ON content_pages (published, "order")`)

    // FAQs table
    await queryRunner.query(`
      CREATE TABLE faqs (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        question TEXT NOT NULL,
        answer TEXT NOT NULL,
        "order" INTEGER NOT NULL DEFAULT 0,
        published BOOLEAN NOT NULL DEFAULT false,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        deleted_at TIMESTAMPTZ
      )
    `)

    await queryRunner.query(`CREATE INDEX idx_faqs_published_order ON faqs (published, "order")`)

    // Testimonials table
    await queryRunner.query(`
      CREATE TABLE testimonials (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR(100) NOT NULL,
        role VARCHAR(100),
        text TEXT NOT NULL,
        image_url VARCHAR(500),
        rating INTEGER NOT NULL DEFAULT 5,
        "order" INTEGER NOT NULL DEFAULT 0,
        published BOOLEAN NOT NULL DEFAULT false,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        deleted_at TIMESTAMPTZ
      )
    `)

    await queryRunner.query(`CREATE INDEX idx_testimonials_published_order ON testimonials (published, "order")`)

    // Inquiries table
    await queryRunner.query(`
      CREATE TABLE inquiries (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        service VARCHAR(100),
        message TEXT,
        status VARCHAR(20) NOT NULL DEFAULT 'new',
        source VARCHAR(20) NOT NULL DEFAULT 'web',
        contacted_at TIMESTAMPTZ,
        closed_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        deleted_at TIMESTAMPTZ
      )
    `)

    await queryRunner.query(`CREATE INDEX idx_inquiries_status_created ON inquiries (status, created_at)`)
    await queryRunner.query(`CREATE INDEX idx_inquiries_email_created ON inquiries (email, created_at)`)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop indexes first
    await queryRunner.query(`DROP INDEX IF EXISTS idx_inquiries_email_created`)
    await queryRunner.query(`DROP INDEX IF EXISTS idx_inquiries_status_created`)
    await queryRunner.query(`DROP INDEX IF EXISTS idx_testimonials_published_order`)
    await queryRunner.query(`DROP INDEX IF EXISTS idx_faqs_published_order`)
    await queryRunner.query(`DROP INDEX IF EXISTS idx_content_pages_published_order`)
    await queryRunner.query(`DROP INDEX IF EXISTS idx_guide_articles_published_order`)
    await queryRunner.query(`DROP INDEX IF EXISTS idx_destinations_published_order`)
    await queryRunner.query(`DROP INDEX IF EXISTS idx_services_published_order`)

    // Drop tables in reverse order
    await queryRunner.query(`DROP TABLE IF EXISTS inquiries`)
    await queryRunner.query(`DROP TABLE IF EXISTS testimonials`)
    await queryRunner.query(`DROP TABLE IF EXISTS faqs`)
    await queryRunner.query(`DROP TABLE IF EXISTS content_pages`)
    await queryRunner.query(`DROP TABLE IF EXISTS guide_articles`)
    await queryRunner.query(`DROP TABLE IF EXISTS destinations`)
    await queryRunner.query(`DROP TABLE IF EXISTS services`)
    await queryRunner.query(`DROP TABLE IF EXISTS site_settings`)
    await queryRunner.query(`DROP TABLE IF EXISTS admin_users`)
  }
}
