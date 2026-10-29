import { Column, Entity, Index } from 'typeorm'
import { BaseEntity } from './base.entity'

export enum InquiryStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  CLOSED = 'closed',
}

export enum InquirySource {
  WEBSITE = 'web',
  ADMIN = 'admin',
}

/**
 * Customer inquiries/enquiries.
 * Tracks the status through the sales pipeline.
 */
@Entity('inquiries')
@Index(['status', 'createdAt'])
@Index(['email', 'createdAt'])
export class Inquiry extends BaseEntity {
  @Column({ type: 'varchar', length: 100 })
  name!: string

  @Column({ type: 'varchar', length: 255 })
  email!: string

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone!: string | null

  @Column({ type: 'varchar', length: 100, nullable: true })
  service!: string | null

  @Column({ type: 'text', nullable: true })
  message!: string | null

  @Column({ type: 'text', nullable: true, name: 'admin_notes' })
  adminNotes!: string | null

  @Column({ type: 'varchar', length: 10, nullable: true })
  origin!: string | null

  @Column({ type: 'varchar', length: 10, nullable: true })
  destination!: string | null

  @Column({ type: 'varchar', length: 20, nullable: true, name: 'departure_date' })
  departureDate!: string | null

  @Column({ type: 'varchar', length: 20, nullable: true, name: 'return_date' })
  returnDate!: string | null

  @Column({ type: 'varchar', length: 30, nullable: true, name: 'inquiry_type' })
  inquiryType!: string | null

  @Column({
    type: 'enum',
    enum: InquiryStatus,
    default: InquiryStatus.NEW,
  })
  status!: InquiryStatus

  @Column({
    type: 'enum',
    enum: InquirySource,
    default: InquirySource.WEBSITE,
  })
  source!: InquirySource

  @Column({ type: 'timestamptz', nullable: true, name: 'contacted_at' })
  contactedAt!: Date | null

  @Column({ type: 'timestamptz', nullable: true, name: 'closed_at' })
  closedAt!: Date | null
}