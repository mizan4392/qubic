import { BadRequestException, Injectable } from '@nestjs/common'
import { randomUUID } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { getUploadDirectory } from '../../common/upload-directory'

export interface UploadedImageFile {
  buffer: Buffer
  mimetype: string
  size: number
}

const MAX_IMAGE_SIZE = 5 * 1024 * 1024

const IMAGE_TYPES = {
  'image/jpeg': {
    extension: 'jpg',
    matches: (buffer: Buffer) =>
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff,
  },
  'image/png': {
    extension: 'png',
    matches: (buffer: Buffer) =>
      buffer.length >= 8 &&
      buffer
        .subarray(0, 8)
        .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  },
  'image/webp': {
    extension: 'webp',
    matches: (buffer: Buffer) =>
      buffer.length >= 12 &&
      buffer.toString('ascii', 0, 4) === 'RIFF' &&
      buffer.toString('ascii', 8, 12) === 'WEBP',
  },
} as const

@Injectable()
export class LocalImageStorageService {
  async storeServiceImage(
    file: UploadedImageFile | undefined,
  ): Promise<{ imageUrl: string }> {
    if (!file || !Buffer.isBuffer(file.buffer)) {
      throw new BadRequestException('Choose an image to upload.')
    }

    if (file.size > MAX_IMAGE_SIZE || file.buffer.length > MAX_IMAGE_SIZE) {
      throw new BadRequestException('Image must be 5 MB or smaller.')
    }

    const imageType = IMAGE_TYPES[file.mimetype as keyof typeof IMAGE_TYPES]
    if (!imageType || !imageType.matches(file.buffer)) {
      throw new BadRequestException('Upload a valid JPEG, PNG, or WebP image.')
    }

    const uploadDirectory = getUploadDirectory()
    const filename = `${randomUUID()}.${imageType.extension}`

    await mkdir(uploadDirectory, { recursive: true })
    await writeFile(join(uploadDirectory, filename), file.buffer, {
      flag: 'wx',
    })

    return { imageUrl: `/uploads/${filename}` }
  }
}
