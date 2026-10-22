import 'reflect-metadata'
import { Logger, ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import helmet from 'helmet'
import { AppModule } from './app.module'
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter'

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: false })
  const config = app.get(ConfigService)

  const port = config.get<number>('app.port', 4000)
  const apiPrefix = config.get<string>('app.apiPrefix', 'api')
  const apiVersion = config.get<number>('app.apiVersion', 1)
  const corsOrigins = config.get<string[]>('app.corsOrigins', [])

  app.use(helmet())

  // Only the explicitly configured website/admin origins may call this API.
  app.enableCors({
    origin: corsOrigins,
    credentials: true,
    methods: ['GET', 'HEAD', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  })

  // Every route lives under /<apiPrefix>/v<apiVersion> so the contract can
  // evolve without breaking the two frontends.
  app.setGlobalPrefix(`${apiPrefix}/v${apiVersion}`)

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  )

  app.useGlobalFilters(new AllExceptionsFilter())

  app.enableShutdownHooks()

  await app.listen(port, '0.0.0.0')

  const logger = new Logger('Bootstrap')
  logger.log(`API ready on http://localhost:${port}/${apiPrefix}/v${apiVersion}`)
  logger.log(`Health check: http://localhost:${port}/${apiPrefix}/v${apiVersion}/health`)
  logger.log(`CORS origins: ${corsOrigins.join(', ')}`)
}

void bootstrap()
