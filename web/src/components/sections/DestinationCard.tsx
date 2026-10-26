'use client'

import Link from 'next/link'
import { ArrowRight, Globe, MapPin, Star, Calendar, Clock, DollarSign, ArrowRight as ArrowRightIcon } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

interface DestinationCardProps {
  name: string
  slug: string
  country: string
  description: string
  image: string
  price: string
  duration: string
  rating: number
  highlights: string[]
  bestTime: string
  included: string[]
  notIncluded: string[]
  itinerary: Array<{ day: number; title: string; description: string }>
  gallery: string[]
}

export function DestinationCard({ name, slug, country, description, image, price, duration, rating, highlights, bestTime, included, notIncluded, itinerary, gallery }: DestinationCardProps) {
  return (
    <Card variant="hover" className="overflow-hidden p-0">
      <div className="aspect-video bg-surface-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-surface-900/20 to-transparent z-10" />
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <div className="flex items-center justify-between mb-2">
            <h3 className="heading-md text-white">{name}</h3>
            <Badge variant="accent">{country}</Badge>
          </div>
          <div className="flex items-center gap-4 text-white/90 text-sm">
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
              <span>{rating}</span>
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{duration}</span>
            </span>
          </div>
        </div>
        <div className="absolute inset-0 bg-surface-200" aria-hidden="true" />
      </div>
      <div className="p-6">
        <p className="body text-surface-600 mb-4 line-clamp-2">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {highlights.slice(0, 3).map((highlight) => (
            <Badge key={highlight} variant="neutral" className="group-hover:bg-brand-100 group-hover:text-brand-700 transition-colors">
              {highlight}
            </Badge>
          ))}
          {highlights.length > 3 && (
            <Badge variant="neutral">+{highlights.length - 3} more</Badge>
          )}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-surface-200">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-brand-600" aria-hidden="true" />
            <span className="font-semibold text-brand-600">{price}</span>
          </div>
          <Link href={`/destinations/${slug}`} className="link font-semibold text-sm">
            Explore <ArrowRight className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  )
}

export default DestinationCard