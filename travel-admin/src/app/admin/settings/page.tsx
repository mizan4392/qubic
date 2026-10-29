import { Metadata } from "next"
import { SystemSettings } from "@/components/admin/SystemSettings"

export const metadata: Metadata = {
  title: "Settings | Admin",
}

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-brand-700">Settings</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-surface-950 sm:text-3xl">
          Site configuration
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-surface-600">
          Update website identity, contact links, homepage content, and default metadata.
        </p>
      </div>

      <SystemSettings />
    </div>
  )
}