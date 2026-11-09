import { isAbsolute, resolve } from 'node:path'

export function getUploadDirectory(configuredPath = process.env.UPLOADS_DIR): string {
  const path = configuredPath?.trim() || 'uploads'
  return isAbsolute(path) ? path : resolve(__dirname, '../..', path)
}
