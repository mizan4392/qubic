import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Globe, MapPin, Star, Calendar, Users, DollarSign, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'Destinations',
  description: 'Discover curated travel destinations across 50+ countries with expert local knowledge and personalized itineraries.',
}

const destinations = [
  {
    name: 'Bali, Indonesia',
    slug: 'bali-indonesia',
    country: 'Indonesia',
    description: 'Tropical paradise with ancient temples, terraced rice fields, and vibrant culture.',
    image: '/destinations/bali.jpg',
    price: 'From $899',
    duration: '7-14 days',
    rating: 4.9,
    highlights: ['Ubud rice terraces', 'Temple ceremonies', 'Beach clubs', 'Yoga retreats'],
    bestTime: 'April - October',
  },
  {
    name: 'Kyoto, Japan',
    slug: 'kyoto-japan',
    country: 'Japan',
    description: 'Ancient capital with temples, gardens, and traditional culture.',
    image: '/destinations/kyoto.jpg',
    price: 'From $1,299',
    duration: '5-10 days',
    rating: 4.8,
    highlights: ['Fushimi Inari Shrine', 'Arashiyama Bamboo Grove', 'Gion district', 'Tea ceremonies'],
    bestTime: 'March - May, October - November',
  },
  {
    name: 'Santorini, Greece',
    slug: 'santorini-greece',
    country: 'Greece',
    description: 'Iconic white-washed villages with stunning caldera views and sunsets.',
    image: '/destinations/santorini.jpg',
    price: 'From $1,599',
    duration: '4-7 days',
    rating: 4.9,
    highlights: ['Oia sunset', 'Caldera views', 'Wine tasting', 'Volcanic beaches'],
    bestTime: 'April - October',
  },
  {
    name: 'Cape Town, South Africa',
    slug: 'cape-town-south-africa',
    country: 'South Africa',
    description: 'Diverse landscapes from Table Mountain to Cape Winelands and wildlife safaris.',
    image: '/destinations/cape-town.jpg',
    price: 'From $1,899',
    duration: '7-14 days',
    rating: 4.8,
    highlights: ['Table Mountain', 'Cape Point', 'Winelands', 'Safari day trips'],
    bestTime: 'November - March',
  },
  {
    name: 'Machu Picchu, Peru',
    slug: 'machu-picchu-peru',
    country: 'Peru',
    description: 'Ancient Incan citadel high in the Andes with breathtaking mountain scenery.',
    image: '/destinations/machu-picchu.jpg',
    price: 'From $1,499',
    duration: '5-10 days',
    rating: 4.9,
    highlights: ['Machu Picchu sunrise', 'Sacred Valley', 'Inca Trail', 'Cusco exploration'],
    bestTime: 'April - October',
  },
  {
    name: 'Reykjavik, Iceland',
    slug: 'reykjavik-iceland',
    country: 'Iceland',
    description: 'Land of fire and ice with waterfalls, glaciers, and northern lights.',
    image: '/destinations/iceland.jpg',
    price: 'From $1,799',
    duration: '5-7 days',
    rating: 4.8,
    highlights: ['Golden Circle', 'Blue Lagoon', 'Northern lights', 'Glacier hiking'],
    bestTime: 'June - August, September - March (aurora)',
  },
]

export default function DestinationsPage() {
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'asia', label: 'Asia' },
    { id: 'europe', label: 'Europe' },
    { id: 'americas', label: 'Americas' },
    { id: 'africa', label: 'Africa' },
    { id: 'oceania', label: 'Oceania' },
  ]

  return (
    <>
      {/* Hero */}
      <section className="section bg-gradient-to-b from-brand-50 via-white to-surface-50" aria-labelledby="destinations-hero-heading">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="accent" className="mb-4 inline-block">Popular Destinations</Badge>
            <h1 id="destinations-hero-heading" className="display-xl font-bold text-surface-950 tracking-tight mb-6">
              Discover Your Next{' '}
              <span className="text-gradient-brand">Adventure</span>
            </h1>
            <p className="display-sm text-surface-600 max-w-2xl mx-auto">
              Hand-picked destinations with expert local knowledge. From tropical paradises to cultural capitals.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="section-sm bg-white border-y border-surface-200 sticky top-20 z-10" aria-label="Destination filters">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Filter by region">
            {filters.map((filter) => (
              <button
                key={filter.id}
                role="tab"
                aria-selected={filter.id === 'all'}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-fast ${
                  filter.id === 'all'
                    ? 'bg-brand-600 text-white shadow-brand'
                    : 'text-surface-600 hover:text-brand-600 hover:bg-brand-50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="section bg-white" aria-labelledby="destinations-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="accent" className="mb-4">Explore by Destination</Badge>
            <h2 id="destinations-heading" className="section-title">All Destinations</h2>
            <p className="section-subtitle">Filter by region or browse all destinations below.</p>
          </div>

          <div className="grid-auto-fit-md">
            {destinations.map((dest, index) => (
              <Card key={dest.slug} variant="hover" className="overflow-hidden p-0">
                <div className="aspect-video bg-surface-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-surface-900/20 to-transparent z-10" />
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="heading-md text-white">{dest.name}</h3>
                      <Badge variant="accent">{dest.country}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-white/90 text-sm">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                        <span>{dest.rating}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                        <span>{dest.duration}</span>
                      </span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-surface-200" aria-hidden="true" />
                </div>
                <div className="p-6">
                  <p className="body text-surface-600 mb-4 line-clamp-2">{dest.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {dest.highlights.slice(0, 3).map((highlight) => (
                      <Badge key={highlight} variant="neutral" className="group-hover:bg-brand-100 group-hover:text-brand-700 transition-colors">
                        {highlight}
                      </Badge>
                    ))}
                    {dest.highlights.length > 3 && (
                      <Badge variant="neutral">+{dest.highlights.length - 3} more</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-surface-200">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-brand-600" aria-hidden="true" />
                      <span className="font-semibold text-brand-600">{dest.price}</span>
                    </div>
                    <Link href={`/destinations/${dest.slug}`} className="link font-semibold text-sm">
                      Explore <ArrowRight className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/destinations">
              <Button variant="outline" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                View All Destinations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Travel Styles */}
      <section className="section bg-surface-50" aria-labelledby="styles-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="success" className="mb-4">Travel Styles</Badge>
            <h2 id="styles-heading" className="section-title">Travel Your Way</h2>
            <p className="section-subtitle">Whether you seek adventure, relaxation, or culture, we have the perfect style for you.</p>
          </div>

          <div className="grid-auto-fit-md">
            {[
              { icon: '🏔️', title: 'Adventure', description: 'Hiking, diving, surfing, and extreme sports in stunning locations.', destinations: ['Peru', 'Iceland', 'New Zealand', 'Costa Rica'] },
              { icon: '🏖️', title: 'Beach & Relaxation', description: 'Pristine beaches, luxury resorts, and tranquil spa experiences.', destinations: ['Maldives', 'Bali', 'Santorini', 'Maldives'] },
              { icon: '🏛️', title: 'Culture & History', description: 'Ancient ruins, museums, UNESCO sites, and local traditions.', destinations: ['Greece', 'Italy', 'Egypt', 'Japan', 'Peru'] },
              { icon: '🍷', title: 'Food & Wine', description: 'Culinary tours, wine tastings, cooking classes, and market visits.', destinations: ['France', 'Italy', 'Spain', 'Argentina', 'South Africa'] },
              { icon: '🦁', title: 'Wildlife & Safari', description: 'Game drives, gorilla trekking, whale watching, and bird watching.', destinations: ['South Africa', 'Kenya', 'Tanzania', 'Botswana', 'Costa Rica'] },
              { icon: '👨‍👩‍👧‍👦', title: 'Family Friendly', description: 'Kid-approved activities, safe destinations, and family resorts.', destinations: ['Thailand', 'Japan', 'Australia', 'Canada', 'Portugal'] },
            ].map((style, index) => (
              <Card key={style.title} variant="hover" className="p-6 lg:p-8 h-full">
                <span className="text-4xl mb-4 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }} aria-hidden="true">
                  {style.icon}
                </span>
                <h3 className="heading-md mb-3">{style.title}</h3>
                <p className="body text-surface-600 mb-4">{style.description}</p>
                <div className="flex flex-wrap gap-2">
                  {style.destinations.map((dest) => (
                    <Badge key={dest} variant="neutral" className="group-hover:bg-brand-100 group-hover:text-brand-700 transition-colors">
                      {dest}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section className="section bg-white" aria-labelledby="why-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="primary" className="mb-4">Why Qubic?</Badge>
            <h2 id="why-heading" className="section-title">Travel with Confidence</h2>
            <p className="section-subtitle">Every detail handled by experts who know destinations inside and out.</p>
          </div>

          <div className="grid-auto-fit-md">
            {[
              { icon: '🤝', title: 'Local Expertise', description: 'On-the-ground partners in every destination for authentic experiences.' },
              { icon: '📋', title: 'Handled End-to-End', description: 'From visas to transfers, we handle every detail so you don\'t have to.' },
              { icon: '💰', title: 'Best Value Guarantee', description: 'Competitive pricing with no hidden fees or surprise charges.' },
              { icon: '🛡️', title: '24/7 Support', description: 'Round-the-clock assistance before, during, and after your trip.' },
            ].map((item, index) => (
              <Card key={item.title} variant="padded" className="text-center">
                <div className="text-4xl mb-4 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }} aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="heading-md mb-3">{item.title}</h3>
                <p className="body text-surface-600">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800" aria-labelledby="cta-heading">
        <div className="container text-center">
          <Badge variant="accent" className="mb-4 mx-auto">Start Planning</Badge>
          <h2 id="cta-heading" className="display-md font-bold text-white mb-6">
            Your Dream Destination Awaits
          </h2>
          <p className="display-sm text-brand-100 mb-10 max-w-2xl mx-auto">
            Let us craft the perfect itinerary for your next adventure. Free consultation available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Start Planning
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}