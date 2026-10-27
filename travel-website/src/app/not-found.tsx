import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="section">
      <div className="container text-center">
        <h1 className="display-xl text-surface-950 mb-4">404</h1>
        <p className="body-lg text-surface-600 mb-8">The page you're looking for doesn't exist.</p>
        <Link href="/"><Button>Go Home</Button></Link>
      </div>
    </div>
  )
}
