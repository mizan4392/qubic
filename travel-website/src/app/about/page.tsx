import { Metadata } from 'next'
import Link from 'next/link'
import { Users, Globe, Shield, Star, Award, Heart, ArrowRight } from 'lucide-react'
import { brandConfig } from '@/lib/brand'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '../../components/ui/Badge'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Qubic International Travel - our mission, values, and the team behind your seamless travel experiences.',
}

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Every decision starts with your needs and peace of mind.',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Honest advice, transparent pricing, and ethical practices always.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: '98% approval rate through expertise and attention to detail.',
    },
    {
      icon: Star,
      title: 'Innovation',
      description: 'Modern technology combined with personal service for the best experience.',
    },
  ]

  const team = [
    {
      name: 'Sarah Chen',
      role: 'Founder & CEO',
      bio: 'Former immigration attorney with 15+ years experience. Passionate about making global travel accessible.',
      image: '/team/sarah.jpg',
    },
    {
      name: 'Marcus Johnson',
      role: 'COO',
      bio: 'Operations expert who scaled travel startups globally. Ensures every detail runs smoothly.',
      image: '/team/marcus.jpg',
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Visa Services',
      bio: 'Former consular officer with deep knowledge of global visa processes and regulations.',
      image: '/team/priya.jpg',
    },
    {
      name: 'David Park',
      role: 'Head of Destinations',
      bio: 'Travel industry veteran who has visited 80+ countries. Curates authentic experiences.',
      image: '/team/david.jpg',
    },
  ]

  const milestones = [
    {
      year: '2018',
      title: 'Founded',
      description: 'Started with a mission to simplify global travel',
    },
    { year: '2019', title: 'First 1,000 Clients', description: 'Achieved 95% visa approval rate' },
    {
      year: '2020',
      title: 'Digital Platform Launch',
      description: 'Built proprietary visa processing platform',
    },
    {
      year: '2021',
      title: 'Global Expansion',
      description: 'Expanded to 50+ destination countries',
    },
    {
      year: '2022',
      title: '10,000+ Travelers',
      description: 'Reached 98% visa approval rate milestone',
    },
    {
      year: '2023',
      title: 'AI-Powered Platform',
      description: 'Launched smart document checker and visa predictor',
    },
    { year: '2024', title: 'Global Team', description: 'Team of 50+ experts across 12 countries' },
  ]

  return (
    <>
      {/* Hero */}
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="about-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="primary" className="mb-4 inline-block">
              About Qubic
            </Badge>
            <h1
              id="about-hero-heading"
              className="display-xl font-bold text-surface-950 tracking-tight mb-6"
            >
              Making Global Travel{' '}
              <span className="text-gradient-brand">Accessible to Everyone</span>
            </h1>
            <p className="display-sm text-surface-600 max-w-2xl mx-auto">
              We believe that exploring the world should be exciting, not stressful. Our mission is
              to remove the complexity from international travel so you can focus on the journey.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-white" aria-labelledby="mission-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="primary" className="mb-4">
              Our Purpose
            </Badge>
            <h2 id="mission-heading" className="section-title">
              Why We Exist
            </h2>
            <p className="section-subtitle">
              Travel should be about discovery, not bureaucracy. We&rsquo;re here to change that.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="heading-lg mb-4">Our Mission</h2>
              <p className="body-lg text-surface-600 mb-6">
                To empower every traveler with the confidence to explore the world freely. We
                believe that borders should connect people, not divide them.
              </p>
              <p className="body text-surface-600 mb-6">
                We combine deep immigration expertise with modern technology to make visa processes
                transparent, predictable, and stress-free. Our 98% approval rate isn't just a
                number— it's thousands of dreams realized.
              </p>
              <Link href="/services">
                <Button rightIcon={<ArrowRight className="w-5 h-5" />}>See How We Help</Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-brand-500 to-brand-700">
                <div className="absolute inset-0 flex items-center justify-center text-white/10 text-8xl font-bold">
                  98%
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-surface-50" aria-labelledby="values-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="success" className="mb-4">
              Our Values
            </Badge>
            <h2 id="values-heading" className="section-title">
              What We Stand For
            </h2>
            <p className="section-subtitle">These principles guide every decision we make.</p>
          </div>

          <div className="grid-auto-fit">
            {values.map((value, index) => (
              <Card key={value.title} variant="padded" className="text-center h-full">
                <div
                  className="w-16 h-16 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto mb-6 text-brand-600 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <value.icon className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="heading-md mb-3">{value.title}</h3>
                <p className="body text-surface-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section bg-white" aria-labelledby="milestones-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="accent" className="mb-4">
              Our Journey
            </Badge>
            <h2 id="milestones-heading" className="section-title">
              Milestones
            </h2>
            <p className="section-subtitle">From a simple idea to a global travel platform.</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-brand-200" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="relative flex items-center gap-8">
                  <div className={`w-1/2 pr-8 ${index % 2 === 0 ? 'text-right' : ''}`}>
                    <div className={`text-right lg:pr-8 ${index % 2 === 0 ? '' : 'lg:text-left'}`}>
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold">
                        {milestone.year}
                      </span>
                    </div>
                    <h3 className="heading-md mt-2 mb-1">{milestone.title}</h3>
                    <p className="body text-surface-600">{milestone.description}</p>
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-brand-600 border-4 border-white shadow-lg z-10 flex-shrink-0" />

                  <div className="w-1/2 pl-8">
                    {/* Empty for alignment - content on alternating sides */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-surface-50" aria-labelledby="team-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="success" className="mb-4">
              Leadership
            </Badge>
            <h2 id="team-heading" className="section-title">
              Meet Our Leadership
            </h2>
            <p className="section-subtitle">
              Experts who have lived and breathed global travel for decades.
            </p>
          </div>

          <div className="grid-auto-fit">
            {team.map((member, index) => (
              <Card key={member.name} variant="padded" className="h-full">
                <div className="aspect-square w-32 h-32 rounded-2xl bg-brand-100 mx-auto mb-6 flex items-center justify-center text-brand-600 text-3xl font-bold">
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <h3 className="heading-md text-center mb-1">{member.name}</h3>
                <p className="text-brand-600 text-sm font-medium text-center mb-4">{member.role}</p>
                <p className="body-sm text-surface-600 text-center">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800"
        aria-labelledby="stats-heading"
      >
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '98%', label: 'Visa Approval Rate' },
              { value: '50+', label: 'Countries Served' },
              { value: '10K+', label: 'Happy Travelers' },
              { value: '50+', label: 'Team Members' },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <p className="text-brand-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-surface-950" aria-labelledby="cta-heading">
        <div className="container text-center">
          <Badge variant="accent" className="mb-4 mx-auto">
            Join Our Journey
          </Badge>
          <h2 id="cta-heading" className="display-md font-bold text-white mb-6">
            Ready to Explore the World?
          </h2>
          <p className="display-sm text-surface-300 mb-10 max-w-2xl mx-auto">
            Whether you're planning your next adventure or need expert visa guidance, our team is
            here to make it seamless.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Start Your Journey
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
