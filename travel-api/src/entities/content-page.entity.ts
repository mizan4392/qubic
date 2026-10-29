import { Column, Entity, Index } from 'typeorm'
import { BaseEntity } from './base.entity'

/**
 * Dynamic content pages (e.g., About, Contact, Terms, Privacy).
 * Published flag controls visibility on the public website.
 */
@Entity('content_pages')
@Index(['slug'], { unique: true })
@Index(['published', 'order'])
export class ContentPage extends BaseEntity {
  @Column({ type: 'varchar', length: 200 })
  title!: string

  @Column({ type: 'varchar', length: 220, unique: true })
  slug!: string

  @Column({ type: 'text', nullable: true })
  description!: string | null

  @Column({ type: 'jsonb', default: {} })
  content!: Record<string, unknown>

  @Column({ type: 'int', default: 0 })
  order!: number

  @Column({ type: 'boolean', default: false })
  published!: boolean

  @Column({ type: 'boolean', default: false })
  noindex!: boolean

  // SEO fields
  @Column({ type: 'varchar', length: 200, nullable: true, name: 'seo_title' })
  seoTitle!: string | null

  @Column({ type: 'text', nullable: true, name: 'seo_description' })
  seoDescription!: string | null

  @Column({ type: 'varchar', length: 255, nullable: true, name: 'seo_image' })
  seoImage!: string | null
}