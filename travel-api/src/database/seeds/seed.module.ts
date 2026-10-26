import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AdminUser } from '../../entities/admin-user.entity'
import { Service } from '../../entities/service.entity'
import { Faq } from '../../entities/faq.entity'
import { Destination } from '../../entities/destination.entity'
import { GuideArticle } from '../../entities/guide-article.entity'
import { ContentPage } from '../../entities/content-page.entity'
import { Testimonial } from '../../entities/testimonial.entity'
import { SiteSettings } from '../../entities/site-settings.entity'
import { SeedService } from './seed.service'
import { SeedCommand } from './seed.command'

/**
 * Database seeding module.
 * Provides the seed command and service for initial data population.
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      AdminUser,
      Service,
      Faq,
      Destination,
      GuideArticle,
      ContentPage,
      Testimonial,
      SiteSettings,
    ]),
    ConfigModule,
  ],
  providers: [SeedService, SeedCommand],
  exports: [SeedService],
})
export class SeedModule {}