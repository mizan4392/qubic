import { Module } from '@nestjs/common'
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler'
import { APP_GUARD } from '@nestjs/core'
import { TypeOrmModule } from '@nestjs/typeorm'
import { PublicContentController } from './controller/public-content.controller'
import { PublicContentService } from './service/public-content.service'
import { SiteSettings } from '../entities/site-settings.entity'
import { Service } from '../entities/service.entity'
import { Destination } from '../entities/destination.entity'
import { GuideArticle } from '../entities/guide-article.entity'
import { ContentPage } from '../entities/content-page.entity'
import { Faq } from '../entities/faq.entity'
import { Testimonial } from '../entities/testimonial.entity'
import { Inquiry } from '../entities/inquiry.entity'

/**
 * Public API module.
 * Provides read-only access to published content and inquiry submission.
 * Includes global rate limiting for all public endpoints.
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      SiteSettings,
      Service,
      Destination,
      GuideArticle,
      ContentPage,
      Faq,
      Testimonial,
      Inquiry,
    ]),
    // Rate limiting: 60 requests per minute per IP for general public endpoints
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minute
        limit: 60,  // 60 requests per minute
      },
    ]),
  ],
  controllers: [PublicContentController],
  providers: [
    PublicContentService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
  exports: [PublicContentService],
})
export class PublicModule {}