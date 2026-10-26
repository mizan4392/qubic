import { DataSource } from 'typeorm'
import { ConfigModule, ConfigService } from '@nestjs/config'
import databaseConfig from './config/database.config'
import { AdminUser } from './entities/admin-user.entity'
import { Service } from './entities/service.entity'
import { Faq } from './entities/faq.entity'
import { Destination } from './entities/destination.entity'
import { GuideArticle } from './entities/guide-article.entity'
import { ContentPage } from './entities/content-page.entity'
import { Testimonial } from './entities/testimonial.entity'
import { SiteSettings } from './entities/site-settings.entity'
import { Inquiry } from './entities/inquiry.entity'

ConfigModule.forRoot({
  isGlobal: true,
  envFilePath: ['.env.local', '.env'],
  load: [databaseConfig],
})

const configService = new ConfigService()
const dbConfig = configService.get('database')

export const AppDataSource = new DataSource({
  ...dbConfig,
  entities: [
    AdminUser,
    Service,
    Faq,
    Destination,
    GuideArticle,
    ContentPage,
    Testimonial,
    SiteSettings,
    Inquiry,
  ],
  migrations: ['src/database/migrations/*{.ts,.js}'],
  synchronize: false,
})