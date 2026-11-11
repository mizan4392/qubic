import { Column, Entity, Index } from 'typeorm'
import { BaseEntity } from './base.entity'

/**
 * Travel destinations offered by the agency.
 * Published flag controls visibility on the public website.
 */
@Entity('destinations')
@Index(['slug'], { unique: true })
@Index(['published', 'order'])
export class Destination extends BaseEntity {
  @Column({ type: 'varchar', length: 200 })
  title!: string

  @Column({ type: 'varchar', length: 220, unique: true })
  slug!: string

  @Column({ type: 'varchar', length: 100, nullable: true })
  country!: string | null

  @Column({ type: 'text', nullable: true })
  description!: string | null

  @Column({ type: 'varchar', length: 500, nullable: true, name: 'image_url' })
  imageUrl!: string | null

  @Column({ type: 'varchar', length: 200, nullable: true, name: 'image_alt' })
  imageAlt!: string | null

  @Column({ type: 'varchar', length: 50, nullable: true })
  price!: string | null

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