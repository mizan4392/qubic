import Link from 'next/link'
import {
  ArrowRight,
  Globe,
  Shield,
  Clock,
  MapPin,
  Star,
  Sparkles,
  ArrowRight as ArrowRightIcon,
} from 'lucide-react'
import { brandConfig } from '@/lib/brand'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export default function HomePage() {
  const features = [
    {
      icon: Shield,
      title: 'Visa Expertise',
      description: '98% approval rate with expert guidance for 150+ countries.',
    },
    {
      icon: Globe,
      title: 'Global Destinations',
      description: 'Curated destinations across 50+ countries with local insights.',
    },
    {
      icon: Clock,
      title: 'Fast Processing',
      description: 'Express visa processing available for urgent travel needs.',
    },
    {
      icon: MapPin,
      title: 'Personalized Itineraries',
      description: 'Custom travel plans tailored to your preferences and budget.',
    },
  ]

  const stats = [
    { value: '50+', label: 'Countries Served' },
    { value: '98%', label: 'Visa Approval Rate' },
    { value: '10K+', label: 'Happy Travelers' },
    { value: '24/7', label: 'Support Available' },
  ]

  const services = [
    {
      title: 'Tourist Visa Assistance',
      slug: 'tourist-visa-assistance',
      description:
        'Complete support for tourist visa applications including document preparation, appointment scheduling, and submission guidance.',
      icon: '🛡️',
      featured: true,
    },
    {
      title: 'Business Visa Services',
      slug: 'business-visa-services',
      description:
        'Specialized business visa processing for corporate travelers, including invitation letters and expedited options.',
      icon: '💼',
    },
    {
      title: 'Student Visa Guidance',
      slug: 'student-visa-guidance',
      description:
        'Comprehensive student visa support for study abroad programs, including university admission coordination.',
      icon: '🎓',
    },
    {
      title: 'Work Permit Processing',
      slug: 'work-permit-processing',
      description:
        'End-to-end work permit and employment visa services for professionals relocating internationally.',
      icon: '💻',
    },
  ]

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Frequent Business Traveler',
      text: 'Qubic made my business visa process seamless. Their team handled everything professionally and kept me informed at every step.',
      rating: 5,
    },
    {
      name: 'James Chen',
      role: 'Study Abroad Student',
      text: 'The student visa guidance was invaluable. They coordinated with my university and ensured all documents were perfect.',
      rating: 5,
    },
    {
      name: 'Maria Rodriguez',
      role: 'Family Vacation Planner',
      text: 'Our family tourist visas were processed quickly. Excellent communication and support throughout the entire process.',
      rating: 5,
    },
  ]

  const destinations = [
    { name: 'Bali, Indonesia', image: '/destinations/bali.jpg', price: 'From $899' },
    { name: 'Kyoto, Japan', image: '/destinations/kyoto.jpg', price: 'From $1,299' },
    { name: 'Santorini, Greece', image: '/destinations/santorini.jpg', price: 'From $1,599' },
    { name: 'Cape Town, South Africa', image: '/destinations/cape-town.jpg', price: 'From $1,899' },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-brand-50 via-white to-surface-50">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-200/50 rounded-full blur-3xl animate-pulse-slow" />
          <div
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-200/50 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: '1s' }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-brand-300/20 to-accent-300/20 rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10 pt-10 lg:pt-20 pb-5xl lg:pt-24 lg:pb-6xl">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 text-brand-700 border border-brand-100 text-sm font-medium mb-8 animate-slide-up stagger-1">
              <span
                className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"
                aria-hidden="true"
              />
              <span>Trusted by 10,000+ travelers worldwide</span>
            </div>

            {/* Headline */}
            <h1 className="display-xl font-bold text-surface-950 tracking-tight mb-6 animate-slide-up stagger-2">
              Your World, <span className="text-gradient-brand">Simplified.</span>
            </h1>

            <p className="display-sm text-surface-600 mb-10 max-w-2xl mx-auto animate-slide-up stagger-3">
              Premium travel services including visa assistance, curated destinations, and expert
              guides. We handle the complexity so you can focus on the journey.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up stagger-4">
              <Link href="/contact">
                <Button size="lg" rightIcon={<ArrowRightIcon className="w-5 h-5" />}>
                  Start Planning Your Trip
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg">
                  Explore Services
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-surface-500 animate-slide-up stagger-5">
              {stats.map((stat, index) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <span className="font-bold text-2xl lg:text-3xl text-brand-600">
                    {stat.value}
                  </span>
                  <span className="text-surface-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <svg
            className="w-6 h-6 text-surface-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V4"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="section bg-white" aria-labelledby="features-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="features-heading" className="section-title">
              Why Choose Qubic?
            </h2>
            <p className="section-subtitle">
              We combine expertise, technology, and personal service to make your travel seamless.
            </p>
          </div>

          <div className="grid-auto-fit-md">
            {features.map((feature, index) => (
              <Card key={feature.title} variant="hover" className="p-6 lg:p-8 h-full">
                <div
                  className="w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 mb-6 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <feature.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="heading-md mb-3">{feature.title}</h3>
                <p className="body text-surface-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-surface-50" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="primary" className="mb-4">
              Our Services
            </Badge>
            <h2 id="services-heading" className="section-title">
              Travel Services Tailored for You
            </h2>
            <p className="section-subtitle">
              From visa assistance to curated itineraries, we cover every aspect of your journey.
            </p>
          </div>

          <div className="grid-auto-fit-md">
            {services.map((service, index) => (
              <Card key={service.slug} variant="hover" className="p-6 lg:p-8 h-full flex flex-col">
                <div
                  className="text-4xl mb-4 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                  aria-hidden="true"
                >
                  {service.icon}
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="published">Available</Badge>
                </div>
                <h3 className="heading-md mb-3">{service.title}</h3>
                <p className="body text-surface-600 mb-6 flex-1">{service.description}</p>
                <Link href={`/services/${service.slug}`} className="link font-semibold">
                  Learn more{' '}
                  <ArrowRightIcon className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services">
              <Button
                variant="outline"
                size="lg"
                rightIcon={<ArrowRightIcon className="w-5 h-5" />}
              >
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="section bg-white" aria-labelledby="destinations-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="accent" className="mb-4">
              Popular Destinations
            </Badge>
            <h2 id="destinations-heading" className="section-title">
              Discover Your Next Adventure
            </h2>
            <p className="section-subtitle">
              Hand-picked destinations with expert local knowledge.
            </p>
          </div>

          <div className="grid-auto-fit-md">
            {destinations.map((dest, index) => (
              <Card key={dest.name} variant="hover" className="overflow-hidden p-0">
                <div className="aspect-video bg-surface-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-surface-900/20 to-transparent z-10" />
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <h3 className="heading-md text-white mb-1">{dest.name}</h3>
                    <p className="text-brand-300 font-medium">{dest.price}</p>
                  </div>
                  <div className="absolute inset-0 bg-surface-200" aria-hidden="true" />
                </div>
                <div className="p-6">
                  <Link
                    href={`/destinations/${dest.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className="link font-semibold"
                  >
                    Explore {dest.name.split(',')[0]}{' '}
                    <ArrowRightIcon className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/destinations">
              <Button
                variant="outline"
                size="lg"
                rightIcon={<ArrowRightIcon className="w-5 h-5" />}
              >
                View All Destinations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section bg-surface-50" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="success" className="mb-4">
              Traveler Reviews
            </Badge>
            <h2 id="testimonials-heading" className="section-title">
              Trusted by Travelers Worldwide
            </h2>
            <p className="section-subtitle">
              See what our travelers have to say about their experiences.
            </p>
          </div>

          <div className="grid-auto-fit-md">
            {testimonials.map((testimonial, index) => (
              <Card key={testimonial.name} variant="padded" className="h-full">
                <div
                  className="flex gap-1 mb-4"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="body-lg text-surface-700 mb-6">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-semibold">
                    {testimonial.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-surface-900">{testimonial.name}</p>
                    <p className="body-sm text-surface-500">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800"
        aria-labelledby="cta-heading"
      >
        <div className="container text-center">
          <Badge variant="accent" className="mb-4 mx-auto">
            Ready to Travel?
          </Badge>
          <h2 id="cta-heading" className="display-md font-bold text-white mb-6">
            Let&rsquo;s Plan Your Perfect Trip
          </h2>
          <p className="display-sm text-brand-100 mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied travelers. Get expert guidance and personalized service for
            your next adventure.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                rightIcon={<ArrowRightIcon className="w-5 h-5" />}
              >
                Get Started Free
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
