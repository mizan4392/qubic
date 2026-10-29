import { Column, Entity, Index } from 'typeorm'
import { BaseEntity } from './base.entity'

/**
 * Guide articles for visa information and travel guides.
 * Published flag controls visibility on the public website.
 */
@Entity('guide_articles')
@Index(['slug'], { unique: true })
@Index(['published', 'order'])
export class GuideArticle extends BaseEntity {
  @Column({ type: 'varchar', length: 200 })
  title!: string

  @Column({ type: 'varchar', length: 220, unique: true })
  slug!: string

  @Column({ type: 'varchar', length: 100, nullable: true })
  country!: string | null

  @Column({ type: 'text', nullable: true })
  description!: string | null

  @Column({ type: 'jsonb', default: {} })
  content!: Record<string, unknown>

  @Column({ type: 'text', array: true, default: [] })
  requirements!: string[]

  @Column({ type: 'text', array: true, default: [] })
  steps!: string[]

  @Column({ type: 'jsonb', default: [] })
  faqs!: Array<{ question: string; answer: string }>

  @Column({ type: 'boolean', default: false })
  published!: boolean

  @Column({ type: 'boolean', default: false })
  noindex!: boolean

  @Column({ type: 'int', default: 0 })
  order!: number

  // SEO fields
  @Column({ type: 'varchar', length: 200, nullable: true, name: 'seo_title' })
  seoTitle!: string | null

  @Column({ type: 'text', nullable: true, name: 'seo_description' })
  seoDescription!: string | null

  @Column({ type: 'varchar', length: 255, nullable: true, name: 'seo_image' })
  seoImage!: string | null
}