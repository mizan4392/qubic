import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AdminContentController } from './controller/admin-content.controller'
import { AdminContentService } from './service/admin-content.service'
import { Service } from '../entities/service.entity'
import { Destination } from '../entities/destination.entity'
import { GuideArticle } from '../entities/guide-article.entity'
import { ContentPage } from '../entities/content-page.entity'
import { Faq } from '../entities/faq.entity'
import { Testimonial } from '../entities/testimonial.entity'
import { SiteSettings } from '../entities/site-settings.entity'
import { Inquiry } from '../entities/inquiry.entity'
import { LocalImageStorageService } from './service/local-image-storage.service'

/**
 * Admin module for content management.
 * Provides full CRUD operations for all content types.
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Service,
      Destination,
      GuideArticle,
      ContentPage,
      Faq,
      Testimonial,
      SiteSettings,
      Inquiry,
    ]),
  ],
  controllers: [AdminContentController],
  providers: [AdminContentService, LocalImageStorageService],
  exports: [AdminContentService],
})
export class AdminModule {}
