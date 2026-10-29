import { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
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
    <div className="section">
      <div className="container">
        <div className="section-header">
          <Badge variant="primary" className="mb-4">
            Contact Us
          </Badge>
          <h1 className="section-title">Get in Touch</h1>
          <p className="section-subtitle">We'd love to hear from you. Send us a message.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <ContactForm />
          </div>

          <div className="space-y-6">
            {(email || phone || address || hours || whatsapp) && (
              <Card variant="padded">
                <h3 className="heading-md mb-4">Contact Information</h3>
                <div className="space-y-4">
                  {email && (
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-brand-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-surface-900">Email</p>
                        <p className="body-sm text-surface-600">{email}</p>
                      </div>
                    </div>
                  )}
                  {phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-brand-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-surface-900">Phone</p>
                        <p className="body-sm text-surface-600">{phone}</p>
                      </div>
                    </div>
                  )}
                  {address && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-brand-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-surface-900">Address</p>
                        <p className="body-sm text-surface-600">{address}</p>
                      </div>
                    </div>
                  )}
                  {hours && (
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-brand-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-surface-900">Hours</p>
                        <p className="body-sm text-surface-600">{hours}</p>
                      </div>
                    </div>
                  )}
                  {whatsapp && (
                    <div className="flex items-start gap-3">
                      <MessageCircle className="w-5 h-5 text-brand-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-surface-900">WhatsApp</p>
                        <p className="body-sm text-surface-600">{whatsapp}</p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
