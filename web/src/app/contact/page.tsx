'use client'

import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowRight,
} from 'lucide-react'
import { brandConfig } from '@/lib/brand'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Label } from '@/components/forms/Input'
import { cn } from '@/lib/utils'
import { Badge } from '../../components/ui/Badge'
import Link from 'next/link'
import { Card } from '../../components/ui/Card'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  )

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Invalid email format'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 10)
      newErrors.message = 'Message must be at least 10 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setSubmitStatus('submitting')

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // In production, this would be an actual API call
    setSubmitStatus('success')
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })

    // Reset status after 5 seconds
    setTimeout(() => setSubmitStatus('idle'), 5000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  return (
    <>
      {/* Hero */}
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="contact-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="primary" className="mb-4 inline-block">
              Get in Touch
            </Badge>
            <h1
              id="contact-hero-heading"
              className="display-xl font-bold text-surface-950 tracking-tight mb-6"
            >
              Let&rsquo;s Start Planning
            </h1>
            <p className="display-sm text-surface-600 max-w-2xl mx-auto">
              Have questions? Need a custom quote? Our team is ready to help make your travel dreams
              a reality.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section bg-white" aria-labelledby="contact-heading">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <h2 id="contact-heading" className="heading-lg mb-4">
                Get in Touch
              </h2>
              <p className="body text-surface-600">
                We&rsquo;d love to hear from you. Whether you have questions about our services,
                need help with a visa application, or want to plan a custom trip.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-50 hover:bg-surface-100 transition-colors duration-fast">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                    <Mail className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-surface-900 mb-1">Email Us</h4>
                    <p className="body text-surface-600">{brandConfig.contact.email}</p>
                    <Link
                      href={`mailto:${brandConfig.contact.email}`}
                      className="link text-sm mt-1 inline-block"
                    >
                      Send Email{' '}
                      <ArrowRight className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-50 hover:bg-surface-100 transition-colors duration-fast">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                    <Phone className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-surface-900 mb-1">Call Us</h4>
                    <p className="body text-surface-600">{brandConfig.contact.phone}</p>
                    <p className="body-sm text-surface-500 mt-1">{brandConfig.contact.hours}</p>
                    <Link
                      href={`tel:${brandConfig.contact.phone}`}
                      className="link text-sm mt-1 inline-block"
                    >
                      Call Now{' '}
                      <ArrowRight className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-50 hover:bg-surface-100 transition-colors duration-fast">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                    <MessageCircle className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-surface-900 mb-1">WhatsApp</h4>
                    <p className="body text-surface-600">{brandConfig.contact.whatsapp}</p>
                    <a
                      href={`https://wa.me/${brandConfig.contact.whatsapp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link text-sm mt-1 inline-block"
                    >
                      Chat on WhatsApp{' '}
                      <ArrowRight className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-50 hover:bg-surface-100 transition-colors duration-fast">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                    <MapPin className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-surface-900 mb-1">Visit Us</h4>
                    <address className="body text-surface-600 not-italic">
                      {brandConfig.contact.address}
                    </address>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="pt-6 border-t border-surface-200">
                <h4 className="font-semibold mb-3">Office Hours</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-surface-600">Monday - Friday</span>
                    <span className="font-medium text-surface-900">9:00 AM - 6:00 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-surface-600">Saturday</span>
                    <span className="font-medium text-surface-900">10:00 AM - 2:00 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-surface-600">Sunday</span>
                    <span className="font-medium text-surface-500">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <Card variant="padded" className="h-full">
                <h2 className="heading-lg mb-6">Send Us a Message</h2>
                <p className="body text-surface-600 mb-8">
                  Fill out the form below and we&rsquo;ll get back to you within 24 hours.
                </p>

                {submitStatus === 'success' && (
                  <div
                    className="mb-8 p-4 rounded-xl bg-green-50 border border-green-200 animate-slide-up"
                    role="alert"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
                        <CheckCircle className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-green-800 mb-1">
                          Message Sent Successfully!
                        </h3>
                        <p className="text-green-700">
                          Thank you for reaching out. We&rsquo;ll get back to you within 24 hours.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="form-group">
                      <Label htmlFor="name" required>
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        error={errors.name}
                        required
                        disabled={submitStatus === 'submitting'}
                      />
                    </div>
                    <div className="form-group">
                      <Label htmlFor="email" required>
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        error={errors.email}
                        required
                        disabled={submitStatus === 'submitting'}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <Label htmlFor="phone">Phone Number (Optional)</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                      disabled={submitStatus === 'submitting'}
                    />
                  </div>

                  <div className="form-group">
                    <Label htmlFor="service">Interested Service (Optional)</Label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="input"
                      disabled={submitStatus === 'submitting'}
                    >
                      <option value="">Select a service</option>
                      <option value="tourist-visa-assistance">Tourist Visa Assistance</option>
                      <option value="business-visa-services">Business Visa Services</option>
                      <option value="student-visa-guidance">Student Visa Guidance</option>
                      <option value="work-permit-processing">Work Permit Processing</option>
                      <option value="destination-planning">Destination Planning</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <Label htmlFor="message" required>
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your travel plans, visa needs, or any questions you have..."
                      rows={5}
                      error={errors.message}
                      required
                      disabled={submitStatus === 'submitting'}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      isLoading={submitStatus === 'submitting'}
                      rightIcon={<ArrowRight className="w-5 h-5" />}
                    >
                      {submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() =>
                        setFormData({ name: '', email: '', phone: '', service: '', message: '' })
                      }
                      disabled={submitStatus === 'submitting'}
                    >
                      Clear Form
                    </Button>
                  </div>

                  <p className="body-sm text-surface-500 text-center">
                    By submitting this form, you agree to our{' '}
                    <Link href="/privacy" className="link">
                      Privacy Policy
                    </Link>{' '}
                    and{' '}
                    <Link href="/terms" className="link">
                      Terms of Service
                    </Link>
                    .
                  </p>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-surface-50" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="success" className="mb-4">
              Quick Answers
            </Badge>
            <h2 id="faq-heading" className="section-title">
              Frequently Asked Questions
            </h2>
            <p className="section-subtitle">
              Quick answers to common questions about contacting us.
            </p>
          </div>

          <div className="grid-auto-fit-md max-w-4xl mx-auto">
            {[
              {
                q: 'How quickly will you respond?',
                a: 'We typically respond within 24 hours during business days. Urgent inquiries are prioritized.',
              },
              {
                q: 'Can I call instead of using the form?',
                a: 'Absolutely! Call us at +1 (555) 123-4567 during business hours (Mon-Fri 9am-6pm EST).',
              },
              {
                q: 'Do you offer free consultations?',
                a: 'Yes! We offer free 15-minute consultations to discuss your travel needs and visa requirements.',
              },
              {
                q: 'What information should I include in my message?',
                a: 'Include your travel dates, destination, visa type needed, and any specific questions you have.',
              },
            ].map((faq, i) => (
              <Card key={i} variant="padded" className="group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-fast">
                    <span className="text-xl font-bold">{i + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="heading-sm mb-2">{faq.q}</h3>
                    <p className="body text-surface-600">{faq.a}</p>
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
            Prefer to Call?
          </Badge>
          <h2 className="display-md font-bold text-white mb-6">Prefer to Speak Directly?</h2>
          <p className="display-sm text-brand-100 mb-10 max-w-2xl mx-auto">
            Our travel experts are available during business hours. Call us for immediate
            assistance.
          </p>
          <a
            href={`tel:${brandConfig.contact.phone}`}
            className="btn btn-secondary btn-lg text-lg px-10 py-4"
          >
            <Phone className="w-6 h-6 inline-block mr-2" aria-hidden="true" />
            Call Now: {brandConfig.contact.phone}
          </a>
        </div>
      </section>
    </>
  )
}
