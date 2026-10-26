import { Column, Entity, Index } from 'typeorm'
import { BaseEntity } from './base.entity'

/**
 * Frequently asked questions.
 * Published flag controls visibility on the public website.
 */
@Entity('faqs')
@Index(['published', 'order'])
export class Faq extends BaseEntity {
  @Column({ type: 'text' })
  question!: string

  @Column({ type: 'text' })
  answer!: string

  @Column({ type: 'int', default: 0 })
  order!: number

  @Column({ type: 'boolean', default: false })
  published!: boolean
}