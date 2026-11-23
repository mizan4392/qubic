'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Label } from '@/components/forms/Input'
import { PUBLIC_API } from '@/lib/api/public'

interface InquiryFormProps {
  onSuccess?: () => void
  onError?: (error: string) => void
}

export function InquiryForm({ onSuccess, onError }: InquiryFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [service, setService] = useState<'contact' | 'visa-assistance' | 'flight-ticket'>('contact')
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = () => {
    setStatus('submitting')
    setFormErrors({})

    const nameRef = formRef?.current?.elements.namedItem('name') as HTMLInputElement
    const emailRef = formRef?.current?.elements.namedItem('email') as HTMLInputElement
    const phoneRef = formRef?.current?.elements.namedItem('phone') as HTMLInputElement
    const serviceSelect = formRef?.current?.elements.namedItem('service') as HTMLSelectElement
    const messageTextarea = formRef?.current?.elements.namedItem('message') as HTMLTextAreaElement
    const originInput = formRef?.current?.elements.namedItem('origin') as HTMLInputElement
    const destinationInput = formRef?.current?.elements.namedItem('destination') as HTMLInputElement
    const departureInput = formRef?.current?.elements.namedItem('departureDate') as HTMLInputElement
    const returnInput = formRef?.current?.elements.namedItem('returnDate') as HTMLInputElement

    if (!nameRef?.value?.trim() || !emailRef?.value?.trim()) {
      setFormErrors({ name: 'Name and email are required' })
      setStatus('error')
      return
    }

    const values = {
      name: nameRef.value.trim(),
      email: emailRef.value.trim().toLowerCase(),
      phone: phoneRef?.value?.trim() || undefined,
      service: serviceSelect?.value || 'contact',
      message: messageTextarea?.value?.trim() || undefined,
      origin: originInput?.value?.trim() || undefined,
      destination: destinationInput?.value?.trim() || undefined,
      departureDate: departureInput?.value?.trim() || undefined,
      returnDate: returnInput?.value?.trim() || undefined,
    }

    PUBLIC_API.submitInquiry(values).then(
      () => {
        setStatus('success')
        setService('contact')
        onSuccess?.()
      },
      (err) => {
        setFormErrors({ name: 'Failed to submit inquiry' })
        setStatus('error')
        onError?.(err instanceof Error ? err.message : 'Failed to submit inquiry')
      },
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={e => {
        e.preventDefault()
        handleSubmit()
      }}
      noValidate
      className="space-y-6 max-w-md mx-auto"
    >
      <Label htmlFor="name" required>
        Name
      </Label>
      <Input
        id="name"
        name="name"
        placeholder="John Doe"
        autoComplete="name"
        required
        value={formErrors.name || ''}
        onChange={(e) => setFormErrors(prev => ({ ...prev, name: e.target.value }))}
      />

      <Label htmlFor="email" required>
        Email
      </Label>
      <Input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="john.doe@example.com"
        required
        value={formErrors.email || ''}
        onChange={(e) => setFormErrors(prev => ({ ...prev, email: e.target.value }))}
      />

      <Label htmlFor="phone">
        Phone (optional)
      </Label>
      <Input
        id="phone"
        name="phone"
        type="tel"
        autoComplete="tel"
        placeholder="+1 (555) 123-4567"
        value={formErrors.phone || ''}
        onChange={(e) => setFormErrors(prev => ({ ...prev, phone: e.target.value }))}
      />

      <Label htmlFor="service">Service Type</Label>
      <select
        id="service"
        name="service"
        value={service}
        onChange={(e) => setService(e.target.value as 'contact' | 'visa-assistance' | 'flight-ticket')}
        className="w-full rounded-lg border bg-white px-4 py-3 text-sm text-surface-900 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors transition-borders duration-fast ease-out"
      >
        <option value="contact">General Contact</option>
        <option value="visa-assistance">Visa Assistance Request</option>
        <option value="flight-ticket">Flight Ticket Request</option>
      </select>

      <Label htmlFor="message" required>
        Message
      </Label>
      <Textarea
        id="message"
        name="message"
        rows={4}
        autoComplete="off"
        placeholder="Describe your inquiry..."
        value={formErrors.message || ''}
        onChange={(e) => setFormErrors(prev => ({ ...prev, message: e.target.value }))}
        disabled={status === 'submitting'}
      />

      <div className="grid grid-cols-2 gap-4 mb-4" id="flight-fields">
        <div>
          <Label htmlFor="origin">Departure Airport (3-letter code)</Label>
          <Input
            id="origin"
            name="origin"
            placeholder="JFK"
            value={formErrors.origin || ''}
            onChange={(e) => setFormErrors(prev => ({ ...prev, origin: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="destination">Destination Airport (3-letter code)</Label>
          <Input
            id="destination"
            name="destination"
            placeholder="LHR"
            value={formErrors.destination || ''}
            onChange={(e) => setFormErrors(prev => ({ ...prev, destination: e.target.value }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6" id="date-fields">
        <div>
          <Label htmlFor="departureDate">Departure Date</Label>
          <Input
            id="departureDate"
            name="departureDate"
            type="date"
            value={formErrors.departureDate || ''}
            onChange={(e) => setFormErrors(prev => ({ ...prev, departureDate: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="returnDate">Return Date (optional)</Label>
          <Input
            id="returnDate"
            name="returnDate"
            type="date"
            value={formErrors.returnDate || ''}
            onChange={(e) => setFormErrors(prev => ({ ...prev, returnDate: e.target.value }))}
          />
        </div>
      </div>

      <p className="text-xs text-surface-500">
        By submitting, you agree to our{' '}
        <a href="/privacy" className="text-brand-600 hover:text-brand-700 underline" target="_blank" rel="noopener">
          Privacy Notice
        </a>.
        We do not share your data with third parties without consent.
      </p>

      <Button type="submit" disabled={status === 'submitting'} className="w-full">
        {status === 'submitting' ? 'Sending inquiry...' : 'Send Inquiry'}
      </Button>

      {status === 'success' && (
        <p className="text-green-600 text-center mt-4">
          Your inquiry has been submitted successfully. We'll respond within 3-5 business days.{' '}
          <a href="/contact" className="underline">Return to contact page</a>
        </p>
      )}
      {status === 'error' && (
        <p className="text-red-600 text-center mt-4">
          Failed to submit inquiry. Please check the errors above and try again.
        </p>
      )}
    </form>
  )
}
