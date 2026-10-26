import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, MapPin, Star, Calendar, Clock, FileText, CheckCircle, XCircle, ArrowRight, ChevronRight, Heart, Share2, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

interface DestinationPageProps {
  params: Promise<{ slug: string }>
}

const destinationData: Record<string, {
  name: string
  slug: string
  country: string
  description: string
  longDescription: string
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
}> = {
  'bali-indonesia': {
    name: 'Bali, Indonesia',
    slug: 'bali-indonesia',
    country: 'Indonesia',
    description: 'Tropical paradise with ancient temples, terraced rice fields, and vibrant culture.',
    longDescription: 'Bali is an Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches, and coral reefs. The island is home to religious sites such as cliffside Uluwatu Temple. To the south, the beachside city of Kuta has lively bars, while Seminyak, Sanur, and Nusa Dua are popular resort towns.',
    image: '/destinations/bali.jpg',
    price: 'From $899',
    duration: '7-14 days',
    rating: 4.9,
    highlights: ['Ubud rice terraces', 'Temple ceremonies', 'Beach clubs', 'Yoga retreats', 'Water temples', 'Local cuisine'],
    bestTime: 'April - October',
    included: ['Accommodation (4-5 star)', 'Daily breakfast', 'Airport transfers', 'Guided tours', 'Entrance fees', 'Travel insurance'],
    notIncluded: ['International flights', 'Visa fees', 'Meals not specified', 'Personal expenses', 'Optional activities', 'Tips and gratuities'],
    itinerary: [
      { day: 1, title: 'Arrival in Bali', description: 'Welcome to Bali! Transfer to your hotel in Ubud. Evening welcome dinner with traditional dance performance.' },
      { day: 2, title: 'Ubud Cultural Tour', description: 'Visit Sacred Monkey Forest, Tegallalang Rice Terraces, and Tirta Empul Water Temple. Evening free for spa.' },
      { day: 3, title: 'East Bali Adventure', description: 'Visit Besakih Mother Temple, Tirta Gangga Water Palace, and Taman Ujung Water Palace. Sunset at Virgin Beach.' },
      { day: 4, title: 'North Bali Exploration', description: 'Visit Gitgit Waterfall, Ulun Danu Beratan Temple, and Munduk coffee plantation. Sunset at Lovina Beach.' },
      { day: 5, title: 'South Bali Beaches', description: 'Morning at leisure. Afternoon transfer to Seminyak. Beach club sunset experience. Farewell dinner.' },
      { day: 6, title: 'Nusa Penida Day Trip', description: 'Full day boat trip to Nusa Penida. Visit Kelingking Beach, Angel\'s Billabong, and Crystal Bay. Snorkeling with manta rays.' },
      { day: 7, title: 'Departure', description: 'Morning at leisure. Transfer to airport for departure flight.' },
    ],
    gallery: ['/destinations/bali-1.jpg', '/destinations/bali-2.jpg', '/destinations/bali-3.jpg', '/destinations/bali-4.jpg'],
  },
  'kyoto-japan': {
    name: 'Kyoto, Japan',
    slug: 'kyoto-japan',
    country: 'Japan',
    description: 'Ancient capital with temples, gardens, and traditional culture.',
    longDescription: 'Kyoto, once the capital of Japan, is a city on the island of Honshu. It\'s famous for its numerous classical Buddhist temples, as well as gardens, imperial palaces, Shinto shrines, and traditional wooden houses. It\'s also known for formal traditions such as kaiseki dining and geisha female entertainers.',
    image: '/destinations/kyoto.jpg',
    price: 'From $1,299',
    duration: '5-10 days',
    rating: 4.8,
    highlights: ['Fushimi Inari Shrine', 'Arashiyama Bamboo Grove', 'Gion district', 'Tea ceremonies', 'Kinkaku-ji (Golden Pavilion)', 'Philosopher\'s Path'],
    bestTime: 'March - May, October - November',
    included: ['Accommodation (4-5 star ryokan/hotel)', 'Daily breakfast', 'JR Pass (7-day)', 'Guided tours', 'Entrance fees', 'Travel insurance'],
    notIncluded: ['International flights', 'Meals not specified', 'Personal expenses', 'Optional activities', 'Tips and gratuities'],
    itinerary: [
      { day: 1, title: 'Arrival in Kyoto', description: 'Arrive at Kansai Airport. Transfer to Kyoto by express train. Check-in at ryokan. Evening stroll in Gion.' },
      { day: 2, title: 'Southern Higashiyama', description: 'Visit Kiyomizu-dera Temple, Sannenzaka & Ninenzaka lanes, Yasaka Shrine, and Maruyama Park.' },
      { day: 3, title: 'Arashiyama & Western Kyoto', description: 'Visit Arashiyama Bamboo Grove, Tenryu-ji Temple, Okochi Sanso Villa, and Monkey Park Iwatayama.' },
      { day: 4, title: 'Northern Kyoto', description: 'Visit Kinkaku-ji (Golden Pavilion), Ryoan-ji Zen Garden, Ninna-ji Temple, and Imperial Palace Park.' },
      { day: 5, title: 'Fushimi Inari & Sake', description: 'Early morning at Fushimi Inari Shrine. Afternoon sake tasting in Fushimi district. Evening kaiseki dinner.' },
    ],
    gallery: ['/destinations/kyoto-1.jpg', '/destinations/kyoto-2.jpg', '/destinations/kyoto-3.jpg'],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const destination = destinationData[slug]
  
  if (!destination) {
    return { title: 'Destination Not Found' }
  }

  return {
    title: destination.name,
    description: destination.description,
    openGraph: {
      title: destination.name,
      description: destination.description,
      type: 'article',
      images: destination.gallery.map(img => ({ url: img, width: 1200, height: 630, alt: destination.name })),
    },
  }
}

export default async function DestinationDetailPage({ params }: DestinationPageProps) {
  const { slug } = await params
  const destination = destinationData[slug]

  if (!destination) {
    notFound()
  }

  const { price, duration, rating, bestTime } = destination

  return (
    <div>
      <section className="section bg-gradient-to-b from-brand-50 via-white to-surface-50" aria-labelledby="dest-title">
        <div className="container">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-surface-600 hover:text-brand-600 transition-colors duration-fast mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-medium">Back to Destinations</span>
          </Link>

          <div className="max-w-4xl mx-auto">
            <Badge variant="primary" className="mb-4 inline-block">Destination</Badge>
            <h1 id="dest-title" className="text-4xl lg:text-5xl font-bold text-surface-950 tracking-tight mb-4">
              {destination.name}
            </h1>
            <p className="text-lg lg:text-xl text-surface-600 mb-8">{destination.description}</p>

            <div className="flex flex-wrap items-center gap-4">
              <Badge variant="accent">{destination.country}</Badge>
              <div className="flex items-center gap-4 text-sm text-surface-500">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                  <span>{destination.rating}</span>
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{destination.duration}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="gallery-heading">
        <div className="container">
          <h2 className="sr-only" id="gallery-heading">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {destination.gallery.map((img, i) => (
              <div key={i} className="aspect-video bg-surface-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-surface-900/20 to-transparent z-10" />
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="heading-md text-white">{destination.name}</h3>
                    <Badge variant="accent">{destination.country}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-white/90 text-sm">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                      <span>{destination.rating}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                      <span>{destination.duration}</span>
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-surface-200" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="overview-heading">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 id="overview-heading" className="heading-lg mb-4">Overview</h2>
                <p className="body-lg text-surface-600 mb-6">{destination.longDescription}</p>
              </div>

              <div>
                <h3 className="heading-lg mb-6">Highlights</h3>
                <div className="flex flex-wrap gap-3">
                  {destination.highlights.map((highlight) => (
                    <Badge key={highlight} variant="neutral" className="group-hover:bg-brand-100 group-hover:text-brand-700 transition-colors">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="heading-lg mb-6">Best Time to Visit</h3>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-brand-50 border border-brand-100">
                  <Calendar className="w-6 h-6 text-brand-600 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-surface-900">{destination.bestTime}</p>
                    <p className="body-sm text-surface-500">Optimal weather for sightseeing</p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-1">
              <div className="bg-white border border-surface-200 rounded-xl p-6 sticky top-24 space-y-6">
                <div className="text-center">
                  <span className="text-4xl lg:text-5xl font-bold text-brand-600">{price}</span>
                  <p className="body-sm text-surface-500 mt-1">Per person, twin share</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-surface-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-600">Duration</span>
                    <span className="font-semibold text-surface-900">{duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-600">Rating</span>
                    <span className="font-semibold text-surface-900">{rating}/5</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-600">Best Time</span>
                    <span className="font-semibold text-brand-600">{bestTime}</span>
                  </div>
                </div>

                <button className="w-full bg-brand-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-brand-700 transition-colors mt-4">
                  Book This Adventure
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section bg-surface-50" aria-labelledby="included-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="accent" className="mb-4">Included</Badge>
            <h2 id="included-heading" className="section-title">What&rsquo;s Included</h2>
            <p className="section-subtitle">Everything you need for a seamless journey.</p>
          </div>

          <div className="grid-auto-fit-md">
            <Card variant="padded" className="bg-green-50 border border-green-100">
              <h3 className="heading-md mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" aria-hidden="true" />
                Included
              </h3>
              <ul className="space-y-3">
                {destination.included.map((item) => (
                  <li key={item} className="flex items-center gap-3 body text-surface-700">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
            <Card variant="padded" className="border-red-100">
              <h3 className="heading-md mb-4 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-600" aria-hidden="true" />
                Not Included
              </h3>
              <ul className="space-y-3">
                {destination.notIncluded.map((item) => (
                  <li key={item} className="flex items-center gap-3 body text-surface-600">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800" aria-labelledby="cta-heading">
        <div className="container text-center">
          <Badge variant="accent" className="mb-4 mx-auto">Ready to Book?</Badge>
          <h2 id="cta-heading" className="display-md font-bold text-white mb-6">
            Your {destination.name} Adventure Awaits
          </h2>
          <p className="display-sm text-brand-100 mb-10 max-w-2xl mx-auto">
            Limited spots available. Secure your spot with a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Book Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Customize Trip
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
