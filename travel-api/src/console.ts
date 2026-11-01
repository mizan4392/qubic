import 'reflect-metadata'
import { BootstrapConsole } from 'nestjs-console'
import { AppModule } from './app.module'

async function bootstrap(): Promise<void> {
  const consoleApp = new BootstrapConsole({
    module: AppModule,
    useDecorators: true,
  })

  const context = await consoleApp.init()
  try {
    await consoleApp.boot()
  } finally {
    await context.close()
  }
}

void bootstrap().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})
