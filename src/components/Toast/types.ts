import type { ReactNode } from 'react'

export type ToastVariant = 'success' | 'error' | 'info'

export interface ToastMessage {
  id: number
  message: string
  variant: ToastVariant
}

export interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void
}

export interface ToastItemProps {
  toast: ToastMessage
  onDismiss: (id: number) => void
}

export interface ToastVariantStyle {
  bg: string
  icon: ReactNode
}
