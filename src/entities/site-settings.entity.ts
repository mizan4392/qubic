import { Column, Entity } from 'typeorm'
import { BaseEntity } from './base.entity'

/**
 * Global site settings (singleton).
 * Contains all configurable site-wide settings.
 */
@Entity('site_settings')
export class SiteSettings extends BaseEntity {
  @Column({ type: 'varchar', length: 100, default: 'Qubic International Travel', name: 'site_name' })
  siteName!: string

  @Column({ type: 'varchar', length: 200, default: 'Your trusted travel partner', name: 'tagline' })
  tagline!: string

  @Column({ type: 'varchar', length: 500, nullable: true, name: 'logo_url' })
  logoUrl!: string | null

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone!: string | null

  @Column({ type: 'varchar', length: 50, nullable: true })
  whatsapp!: string | null

  @Column({ type: 'varchar', length: 255, nullable: true })
  email!: string | null

  @Column({ type: 'text', nullable: true })
  address!: string | null

  @Column({ type: 'varchar', length: 100, nullable: true })
  hours!: string | null

  @Column({ type: 'text', nullable: true, name: 'map_embed' })
  mapEmbed!: string | null

  @Column({ type: 'jsonb', default: {} })
  socials!: Record<string, string | null>

  @Column({ type: 'varchar', length: 200, default: 'Your World, Simplified.', name: 'hero_title' })
  heroTitle!: string

  @Column({ type: 'text', nullable: true, name: 'hero_subtitle' })
  heroSubtitle!: string | null

  // SEO fields
  @Column({ type: 'varchar', length: 200, nullable: true, name: 'seo_title' })
  seoTitle!: string | null

  @Column({ type: 'text', nullable: true, name: 'seo_description' })
  seoDescription!: string | null

  @Column({ type: 'varchar', length: 500, nullable: true, name: 'favicon_url' })
  faviconUrl!: string | null
}