jest.mock('@nestjs/typeorm', () => ({
  InjectRepository: () => () => undefined,
}))
jest.mock('@nestjs/swagger', () => new Proxy({}, {
  get: () => () => () => undefined,
}))
jest.mock('class-transformer', () => new Proxy({}, {
  get: () => () => () => undefined,
}))
jest.mock('class-validator', () => new Proxy({}, {
  get: () => () => () => undefined,
}))

import { AdminContentService } from './admin-content.service'
import { Inquiry, InquiryStatus } from '../../entities/inquiry.entity'
import { Service } from '../../entities/service.entity'

describe('AdminContentService inquiry updates', () => {
  const createService = (inquiry: Inquiry) => {
    const inquiryRepo = {
      findOne: jest.fn().mockResolvedValue(inquiry),
      update: jest.fn().mockImplementation(async (_id: string, changes: Partial<Inquiry>) => {
        Object.assign(inquiry, changes)
      }),
    }

    const service = new AdminContentService(
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      inquiryRepo as never,
    )
    return { service, inquiryRepo }
  }

  it('updates status and records first contacted timestamp', async () => {
    const inquiry = {
      id: 'inquiry-id',
      status: InquiryStatus.NEW,
      adminNotes: null,
      contactedAt: null,
      closedAt: null,
    } as Inquiry
    const { service, inquiryRepo } = createService(inquiry)

    const updated = await service.updateInquiry('inquiry-id', {
      status: InquiryStatus.CONTACTED,
    })

    expect(inquiryRepo.update).toHaveBeenCalledWith(
      'inquiry-id',
      expect.objectContaining({ status: InquiryStatus.CONTACTED }),
    )
    expect(updated.status).toBe(InquiryStatus.CONTACTED)
    expect(updated.contactedAt).toBeInstanceOf(Date)
    expect(updated.closedAt).toBeNull()
  })

  it('records the first closed timestamp when closing an inquiry', async () => {
    const inquiry = {
      id: 'inquiry-id',
      status: InquiryStatus.CONTACTED,
      adminNotes: null,
      contactedAt: new Date('2026-01-01T00:00:00.000Z'),
      closedAt: null,
    } as Inquiry
    const { service } = createService(inquiry)

    const updated = await service.updateInquiry('inquiry-id', {
      status: InquiryStatus.CLOSED,
    })

    expect(updated.status).toBe(InquiryStatus.CLOSED)
    expect(updated.closedAt).toBeInstanceOf(Date)
    expect(updated.contactedAt).toEqual(new Date('2026-01-01T00:00:00.000Z'))
  })

  it('saves private notes without changing the inquiry status', async () => {
    const inquiry = {
      id: 'inquiry-id',
      status: InquiryStatus.NEW,
      adminNotes: null,
      contactedAt: null,
      closedAt: null,
    } as Inquiry
    const { service } = createService(inquiry)

    const updated = await service.updateInquiry('inquiry-id', {
      adminNotes: 'Follow up by email',
    })

    expect(updated.adminNotes).toBe('Follow up by email')
    expect(updated.status).toBe(InquiryStatus.NEW)
  })
})

describe('AdminContentService service image persistence', () => {
  const createAdminContentService = (existingService?: Service) => {
    const serviceRepo = {
      findOne: jest.fn().mockImplementation(async ({ where }: { where: Partial<Service> }) => {
        if (where.id && existingService?.id === where.id) return existingService
        if (where.slug && existingService?.slug === where.slug) return existingService
        return null
      }),
      create: jest.fn((data: Partial<Service>) => data),
      save: jest.fn(async (service: Partial<Service>) => ({
        ...service,
        id: existingService?.id ?? 'service-id',
      })),
      update: jest.fn().mockImplementation(async (_id: string, changes: Partial<Service>) => {
        if (existingService) {
          const definedChanges = Object.fromEntries(
            Object.entries(changes).filter(([, value]) => value !== undefined),
          )
          Object.assign(existingService, definedChanges)
        }
      }),
    }

    const service = new AdminContentService(
      serviceRepo as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
    )

    return { service, serviceRepo }
  }

  it('includes the uploaded image URL and alt text when creating a service', async () => {
    const { service, serviceRepo } = createAdminContentService()
    const imageUrl = '/uploads/service-image.webp'

    await service.createService({
      title: 'Visa support',
      slug: 'visa-support',
      imageUrl,
      imageAlt: 'Consultant helping a traveler',
    })

    expect(serviceRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        imageUrl,
        imageAlt: 'Consultant helping a traveler',
      }),
    )
    expect(serviceRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({
        imageUrl,
        imageAlt: 'Consultant helping a traveler',
      }),
    )
  })

  it('updates the uploaded image URL and alt text without clearing omitted values', async () => {
    const existingService = {
      id: 'service-id',
      slug: 'visa-support',
      imageUrl: '/uploads/old-image.webp',
      imageAlt: 'Previous description',
    } as Service
    const { service, serviceRepo } = createAdminContentService(existingService)
    const imageUrl = '/uploads/new-image.webp'

    const updated = await service.updateService('service-id', {
      imageUrl,
      imageAlt: 'Updated description',
    })

    expect(serviceRepo.update).toHaveBeenCalledWith(
      'service-id',
      expect.objectContaining({
        imageUrl,
        imageAlt: 'Updated description',
      }),
    )
    expect(updated.imageUrl).toBe(imageUrl)
    expect(updated.imageAlt).toBe('Updated description')

    await service.updateService('service-id', { title: 'Updated title' })

    expect(serviceRepo.update).toHaveBeenLastCalledWith(
      'service-id',
      expect.objectContaining({ title: 'Updated title' }),
    )
    expect(existingService.imageUrl).toBe(imageUrl)
    expect(existingService.imageAlt).toBe('Updated description')
  })
})
