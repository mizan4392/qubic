import { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock, MessageCircle, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { ContactForm } from '@/components/forms/ContactForm'
import { PUBLIC_API } from '@/lib/api/public'
import type { SiteSettings } from '@/lib/types/api'
import { buildStaticMetadata } from '@/lib/seo'

export const revalidate = 60
export const metadata: Metadata = buildStaticMetadata(
  'Contact',
  'Contact this website using the details and inquiry form provided.',
  '/contact',
)

async function loadSettings(): Promise<SiteSettings | null> {
  try {
    return await PUBLIC_API.siteSettings()
  } catch {
    return null
  }
}

export default async function ContactPage() {
  const settings = await loadSettings()

  const email = settings?.email?.trim()
  const phone = settings?.phone?.trim()
  const whatsapp = settings?.whatsapp?.trim()
  const address = settings?.address?.trim()
  const hours = settings?.hours?.trim()

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface-50 via-white to-surface-50">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-surface-950 py-20 lg:py-28 text-white isolate">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-900/40 via-surface-950 to-surface-950" />
        <div className="container relative z-10 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> We Are Here For You
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Let's Plan Your Next Adventure
          </h1>
          <p className="text-lg sm:text-xl text-surface-300 leading-relaxed max-w-2xl mx-auto">
            Have questions about visas, travel packages, or destinations? Reach out to our expert team for a prompt response.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section -mt-12 relative z-20">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-surface-200 bg-white p-8 shadow-xl shadow-surface-950/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-full blur-2xl -z-10" />

                <h3 className="text-2xl font-bold text-surface-950 mb-2">Get in Touch</h3>
                <p className="text-surface-600 text-sm mb-8 leading-relaxed">
                  Fill out the form or reach us directly through any of the channels below.
                </p>

                <div className="space-y-6">
                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-surface-50 border border-surface-200/60 transition-colors transition-background duration-150 ease-out hover:bg-brand-50/50 hover:border-brand-200 group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 transition group-hover:scale-105 group-hover:bg-brand-600 group-hover:text-white">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-surface-500 mb-1">Email Us</p>
                        <p className="text-base font-semibold text-surface-900 group-hover:text-brand-600 transition-colors">{email}</p>
                      </div>
                    </a>
                  )}

                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-surface-50 border border-surface-200/60 transition-colors transition-background duration-150 ease-out hover:bg-brand-50/50 hover:border-brand-200 group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 transition group-hover:scale-105 group-hover:bg-brand-600 group-hover:text-white">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-surface-500 mb-1">Call Us</p>
                        <p className="text-base font-semibold text-surface-900 group-hover:text-brand-600 transition-colors">{phone}</p>
                      </div>
                    </a>
                  )}

                  {whatsapp && (
                    <a
                      href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-4 rounded-2xl bg-surface-50 border border-surface-200/60 transition-colors transition-background duration-150 ease-out hover:bg-green-50/50 hover:border-green-200 group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-green-100 text-green-700 flex items-center justify-center shrink-0 transition group-hover:scale-105 group-hover:bg-green-600 group-hover:text-white">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-surface-500 mb-1">WhatsApp</p>
                        <p className="text-base font-semibold text-surface-900 group-hover:text-green-600 transition-colors">{whatsapp}</p>
                      </div>
                    </a>
                  )}

                  {address && (
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-surface-50 border border-surface-200/60">
                      <div className="w-12 h-12 rounded-xl bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-surface-500 mb-1">Our Office</p>
                        <p className="text-base font-medium text-surface-900 leading-snug">{address}</p>
                      </div>
                    </div>
                  )}

                  {hours && (
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-surface-50 border border-surface-200/60">
                      <div className="w-12 h-12 rounded-xl bg-surface-200 text-surface-700 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-surface-500 mb-1">Working Hours</p>
                        <p className="text-base font-medium text-surface-900">{hours}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-surface-200 bg-white p-8 sm:p-10 shadow-xl shadow-surface-950/5">
                <div className="mb-8">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600 mb-1 block">Send a Message</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-surface-950">Drop Us a Line</h2>
                  <p className="text-surface-600 text-sm mt-1">We typically reply within 24 business hours.</p>
                </div>
                <ContactForm />
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}