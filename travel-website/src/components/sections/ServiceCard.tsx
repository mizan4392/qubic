// 'use client'

// import { ArrowRight } from 'lucide-react'
// import { cn } from '@/lib/utils'
// import { Button } from '@/components/ui/Button'
// import { Badge } from '@/components/ui/Badge'

// interface ServiceCardProps {
//   title: string
//   slug: string
//   description: string
//   icon: React.ReactNode
//   featured?: boolean
//   content?: Record<string, unknown>
//   seoTitle?: string
//   seoDescription?: string
// }

// export function ServiceCard({ title, slug, description, icon, featured, content, seoTitle, seoDescription }: ServiceCardProps) {
//   return (
//     <Card variant="hover" className="p-6 lg:p-8 h-full flex flex-col">
//       <div className="flex items-center gap-3 mb-6">
//         <div className="w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
//           {icon}
//         </div>
//         <div>
//           <h3 className="heading-md mb-1">{title}</h3>
//           {featured && <Badge variant="primary" size="sm">Most Popular</Badge>}
//         </div>
//       </div>
//       <p className="body text-surface-600 mb-6 flex-1">{description}</p>

//       <div className="border-t border-surface-200 pt-6">
//         <h4 className="heading-sm font-semibold mb-4">Key Features</h4>
//         <ul className="space-y-3">
//           {({ features } = { features: [] } = {}) => features?.map?.((feature: string, i: number) => (
//             <li key={i} className="flex items-start gap-4 p-4 rounded-xl bg-surface-50 hover:bg-surface-100 transition-colors duration-fast group">
//               <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-fast">
//                 <span className="text-xl font-bold">{i + 1}</span>
//               </div>
//               <div>
//                 <h4 className="font-semibold text-surface-900 mb-1">{feature}</h4>
//                 <p className="body-sm text-surface-500">Expertly handled by our team</p>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>

//       <div className="flex items-center justify-between">
//         <Link href={`/services/${slug}`} className="link font-semibold">
//           View Details <ArrowRight className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
//         </Link>
//         <div className="flex items-center gap-4 text-sm text-surface-500">
//           <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" /> 98% Approval Rate</span>
//           <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" aria-hidden="true" /> {15}+ Countries</span>
//         </div>
//       </div>
//     </Card>
//   )
// }

// ServiceCard.displayName = 'ServiceCard'

'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

interface ServiceCardProps {
  title: string
  slug: string
  description: string
  icon: React.ReactNode
  featured?: boolean
  content?: Record<string, unknown>
  seoTitle?: string
  seoDescription?: string
}

export function ServiceCard({
  title,
  slug,
  description,
  icon,
  featured,
  content,
  seoTitle,
  seoDescription,
}: ServiceCardProps) {
  const features: string[] = Array.isArray(content?.features) ? (content.features as string[]) : []

  return (
    <Card variant="hover" className="p-6 lg:p-8 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
          {icon}
        </div>
        <div>
          <h3 className="heading-md mb-1">{title}</h3>
          {featured && (
            <Badge variant="primary" size="sm">
              Most Popular
            </Badge>
          )}
        </div>
      </div>
      <p className="body text-surface-600 mb-6 flex-1">{description}</p>

      <div className="border-t border-surface-200 pt-6">
        <h4 className="heading-sm font-semibold mb-4">Key Features</h4>
        <ul className="space-y-3">
          {features.map((feature: string, i: number) => (
            <li
              key={i}
              className="flex items-start gap-4 p-4 rounded-xl bg-surface-50 hover:bg-surface-100 transition-colors duration-fast group"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-fast">
                <span className="text-xl font-bold">{i + 1}</span>
              </div>
              <div>
                <h4 className="font-semibold text-surface-900 mb-1">{feature}</h4>
                <p className="body-sm text-surface-500">Expertly handled by our team</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between">
        <Link href={`/services/${slug}`} className="link font-semibold">
          View Details <ArrowRight className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
        </Link>
        <div className="flex items-center gap-4 text-sm text-surface-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" /> 98% Approval
            Rate
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-500" aria-hidden="true" /> {15}+ Countries
          </span>
        </div>
      </div>
    </Card>
  )
}

ServiceCard.displayName = 'ServiceCard'
