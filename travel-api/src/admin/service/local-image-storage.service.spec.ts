import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { BadRequestException } from '@nestjs/common'
import { LocalImageStorageService } from './local-image-storage.service'
import { getUploadDirectory } from '../../common/upload-directory'

describe('LocalImageStorageService', () => {
  const service = new LocalImageStorageService()
  let directory: string
  let originalUploadDirectory: string | undefined

  beforeAll(async () => {
    originalUploadDirectory = process.env.UPLOADS_DIR
    directory = await mkdtemp(join(tmpdir(), 'travel-api-image-test-'))
    process.env.UPLOADS_DIR = directory
  })

  it('resolves relative upload paths from the API project root, not the shell cwd', () => {
    expect(getUploadDirectory('uploads')).toBe(join(__dirname, '../../../uploads'))
    expect(getUploadDirectory('/var/lib/travel-api/uploads')).toBe('/var/lib/travel-api/uploads')
  })

  afterAll(async () => {
    if (originalUploadDirectory === undefined) {
      delete process.env.UPLOADS_DIR
    } else {
      process.env.UPLOADS_DIR = originalUploadDirectory
    }
    await rm(directory, { recursive: true, force: true })
  })

  it('stores supported image bytes under a generated filename', async () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

    const result = await service.storeServiceImage({
      buffer: png,
      mimetype: 'image/png',
      size: png.length,
    })

    expect(result.imageUrl).toMatch(/^\/uploads\/[0-9a-f-]+\.png$/)
    const filename = result.imageUrl.split('/').at(-1)
    await expect(readFile(join(directory, filename!))).resolves.toEqual(png)
  })

  it('rejects unsupported image types and mismatched file contents', async () => {
    await expect(
      service.storeServiceImage({
        buffer: Buffer.from('<svg></svg>'),
        mimetype: 'image/svg+xml',
        size: 11,
      }),
    ).rejects.toBeInstanceOf(BadRequestException)

    await expect(
      service.storeServiceImage({
        buffer: Buffer.from('not a png'),
        mimetype: 'image/png',
        size: 9,
      }),
    ).rejects.toBeInstanceOf(BadRequestException)
  })

  it('rejects images larger than 5 MB', async () => {
    await expect(
      service.storeServiceImage({
        buffer: Buffer.alloc(5 * 1024 * 1024 + 1),
        mimetype: 'image/png',
        size: 5 * 1024 * 1024 + 1,
      }),
    ).rejects.toBeInstanceOf(BadRequestException)
  })
})
