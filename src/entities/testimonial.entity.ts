import { Column, Entity, Index } from 'typeorm'
import { BaseEntity } from './base.entity'

/**
 * Customer testimonials.
 * Published flag controls visibility on the public website.
 */
@Entity('testimonials')
@Index(['published', 'order'])
export class Testimonial extends BaseEntity {
  @Column({ type: 'varchar', length: 100 })
  name!: string

  @Column({ type: 'varchar', length: 100, nullable: true })
  role!: string | null

  @Column({ type: 'text' })
  text!: string

  @Column({ type: 'varchar', length: 500, nullable: true, name: 'image_url' })
  imageUrl!: string | null

  @Column({ type: 'int', default: 5 })
  rating!: number

  @Column({ type: 'int', default: 0 })
  order!: number

  @Column({ type: 'boolean', default: false })
  published!: boolean
}