import { ReactNode } from "react"
import { Button } from "../ui/Button"

interface FormActionsProps {
  children: ReactNode
}

export function FormActions({ children }: FormActionsProps) {
  return (
    <div className="flex flex-col gap-3">
      {children}
    </div>
  )
}